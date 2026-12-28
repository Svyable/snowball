#!/usr/bin/env python3
"""Bounded forward dependency retrieval over MEL ReviewEvidence NDJSON.

Independent lightweight lexical experiment, inspired by LeanGraphSearch
(arXiv:2610.22339v1), not a reproduction of its learned retriever/reranker.
All candidates are retrieval-only; no output establishes proof correctness.
"""
from __future__ import annotations

import argparse
from collections import deque
import hashlib
import json
from pathlib import Path
import re
from typing import Any


STANDARD_AXIOMS = {"propext", "Classical.choice", "Quot.sound"}
HEAD_RE = re.compile(r"[0-9a-f]{40}")


def digest(value: Any) -> str:
    return hashlib.sha256(
        json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode()
    ).hexdigest()


def tokens(text: str) -> set[str]:
    text = re.sub(r"([a-z0-9])([A-Z])", r"\1 \2", text)
    return set(re.findall(r"[^\W_]+", text.casefold()))


def string_array(value: Any, label: str) -> tuple[str, ...]:
    if not isinstance(value, list) or any(not isinstance(v, str) for v in value):
        raise ValueError(f"{label} must be a string array")
    return tuple(sorted(set(value)))


def load_export(text: str) -> dict:
    """Validate native module/decl records and retain only exported nodes."""
    nodes = {}
    modules = {}
    for lineno, line in enumerate(text.splitlines(), 1):
        if not line.strip():
            continue
        row = json.loads(line)
        if not isinstance(row, dict) or not isinstance(row.get("module"), str):
            raise ValueError(f"line {lineno}: invalid module")
        mod = row["module"]
        if mod in modules:
            raise ValueError(f"duplicate module {mod}")
        if not isinstance(row.get("lean"), str) or not isinstance(row.get("decls"), list):
            raise ValueError(f"line {lineno}: missing lean or decls")
        if not isinstance(row.get("imports"), list) or not isinstance(row.get("path"), str):
            raise ValueError(f"line {lineno}: missing imports or path")
        modules[mod] = row["lean"]
        for d in row["decls"]:
            if not isinstance(d, dict) or not isinstance(d.get("name"), str):
                raise ValueError(f"line {lineno}: malformed declaration")
            n = d["name"]
            if n in nodes:
                raise ValueError(f"duplicate declaration {n}")
            if not isinstance(d.get("kind"), str) or "type" not in d:
                raise ValueError(f"{n}: missing kind or type")
            if "bodyUses" not in d or "bodyHint" not in d:
                raise ValueError(f"{n}: missing body-use metadata")
            tu = string_array(d.get("typeUses"), f"{n}.typeUses")
            bu = None if d["bodyUses"] is None else string_array(d["bodyUses"], f"{n}.bodyUses")
            ax = string_array(d.get("axioms"), f"{n}.axioms")
            edges = {dep: "type" for dep in tu}
            for dep in bu or ():
                edges[dep] = "type+body" if dep in edges else "body"
            nodes[n] = {
                "name": n, "module": mod, "kind": d["kind"], "type": d["type"],
                "typeUses": tu, "bodyUses": bu, "bodyHint": d["bodyHint"],
                "axioms": ax, "edges": tuple(sorted(edges.items())),
                "nameTokens": tokens(n), "typeTokens": tokens(" ".join(tu)),
            }
    if not modules or len(set(modules.values())) != 1:
        raise ValueError("export must have one consistent Lean version")
    return {
        "nodes": nodes, "modules": modules, "lean": next(iter(modules.values())),
        "exportSHA256": hashlib.sha256(text.encode()).hexdigest(),
    }


def exact_key(graph: dict, repo: str, head: str, goal: str, context: str) -> dict:
    if not repo.strip() or not HEAD_RE.fullmatch(head):
        raise ValueError("repository and lowercase exact 40-digit Git SHA required")
    return {"repository": repo, "head": head, "lean": graph["lean"],
            "exportSHA256": graph["exportSHA256"], "goalSHA256": digest(goal),
            "contextSHA256": digest(context)}


def matching_failures(memory: list, key: dict) -> dict:
    """Only exact revision, toolchain, export, goal, context match. Never proof evidence."""
    if not isinstance(memory, list):
        raise ValueError("failure memory must be an array")
    out = {}
    for item in memory:
        if not isinstance(item, dict):
            raise ValueError("invalid failure-memory record")
        if item.get("key") == key and item.get("status") == "failed_attempt":
            name, reason = item.get("candidate"), item.get("reason")
            if not isinstance(name, str) or not isinstance(reason, str) or not reason.strip():
                raise ValueError("matching failure must contain candidate and reason")
            out.setdefault(name, set()).add(reason)
    return {n: sorted(reasons) for n, reasons in out.items()}


def record_failure(graph: dict, key: dict, candidate: str, reason: str) -> dict:
    if candidate not in graph["nodes"] or not reason.strip():
        raise ValueError("failure requires an exported candidate and a nonempty reason")
    return {"key": key, "status": "failed_attempt", "candidate": candidate, "reason": reason}


def holdout_closure(nodes: dict, targets: set[str]) -> set[str]:
    """Exclude targets and all represented direct/transitive callers, including type uses.

    This is a conservative in-export leakage control, not proof of temporal or
    semantic independence outside the selected compiled snapshot.
    """
    reverse = {}
    for name, decl in nodes.items():
        for dep, _ in decl["edges"]:
            reverse.setdefault(dep, set()).add(name)
    excluded = set(targets)
    pending = deque(sorted(targets))
    while pending:
        for caller in sorted(reverse.get(pending.popleft(), ())):
            if caller not in excluded:
                excluded.add(caller)
                pending.append(caller)
    return excluded


def search(graph: dict, repo: str, head: str, goal: str, context: str = "",
           *, k: int = 12, seed_count: int = 4, hops: int = 2,
           node_budget: int = 100, edge_budget: int = 500,
           exclude: tuple = (), memory: list | None = None) -> dict:
    """Same top-k output budget, one shared lexical scorer; graph expansion is extra work."""
    if not (1 <= seed_count <= k <= node_budget and hops >= 0 and edge_budget >= 0):
        raise ValueError("require 1 <= seeds <= k <= node budget, nonnegative hops/edges")
    key = exact_key(graph, repo, head, goal, context)
    failures = matching_failures([] if memory is None else memory, key)
    nodes = graph["nodes"]
    explicit_exclusions = set(exclude)
    unknown_exclusions = sorted(explicit_exclusions - nodes.keys())
    excluded = holdout_closure(nodes, explicit_exclusions)
    query = tokens(goal + " " + context)

    def lexical(n: str) -> int:
        d = nodes[n]
        return 3 * len(query & d["nameTokens"]) + len(query & d["typeTokens"])

    scores = {n: lexical(n) for n in nodes if n not in excluded}
    # Prior failures are downranked identically in both lanes and remain inspectable.
    baseline = sorted(scores, key=lambda n: (n in failures, -scores[n], n))[:k]
    seeds = baseline[:seed_count]
    pool = set(baseline)
    paths = {n: [(n, None)] for n in seeds}
    pending = deque(seeds)
    scanned, node_skips, excluded_edges = 0, 0, 0
    missing = set()
    truncated_edges = False
    while pending:
        n = pending.popleft()
        path = paths[n]
        if len(path) - 1 >= hops:
            continue
        for dep, kind in nodes[n]["edges"]:
            if scanned >= edge_budget:
                truncated_edges = True
                break
            scanned += 1
            if dep in excluded:
                excluded_edges += 1
                continue
            if dep not in nodes:
                missing.add(dep)
                continue
            if dep in paths:
                continue
            if dep not in pool and len(pool) >= node_budget:
                node_skips += 1
                continue
            pool.add(dep)
            paths[dep] = path + [(dep, kind)]
            pending.append(dep)
        if truncated_edges:
            break

    def propagated(n: str) -> int:
        path = paths.get(n)
        if path is None or len(path) == 1:
            return 0
        return 100 * scores[path[0][0]] // len(path)

    ranked = sorted(pool, key=lambda n: (
        n in failures, -(100 * scores[n] + propagated(n)), n))[:k]

    def audit(n: str, *, graph_lane: bool) -> dict:
        d = nodes[n]
        ax = list(d["axioms"])
        return {
            "name": n, "module": d["module"], "kind": d["kind"],
            "lexicalScore": scores[n],
            "graphBoost": propagated(n) if graph_lane else 0,
            "path": [{"name": x, "via": kind} for x, kind in paths.get(n, [])]
                    if graph_lane else [],
            "typeUses": list(d["typeUses"]),
            "bodyUses": None if d["bodyUses"] is None else list(d["bodyUses"]),
            "bodyHint": d["bodyHint"], "reportedAxioms": ax,
            "axiomStatus": "reported_standard_only" if set(ax) <= STANDARD_AXIOMS
                           else "reported_nonstandard",
            "priorFailures": failures.get(n, []), "proofStatus": "retrieval_only",
            "verificationRequired": ["exact-head elaboration", "transitive axiom audit",
                                     "fresh kernel replay", "scope and assumption review"],
        }

    return {
        "key": key, "goal": goal, "context": context, "proofStatus": "retrieval_only",
        "budget": {"k": k, "seeds": seed_count, "hops": hops,
                   "nodes": node_budget, "edges": edge_budget},
        "work": {"lexicalScored": len(scores), "graphPool": len(pool),
                 "graphReached": len(paths), "edgeScans": scanned,
                 "edgeBudgetTruncated": truncated_edges, "nodeBudgetSkips": node_skips,
                 "missingExternalDependencies": sorted(missing),
                 "excludedEdges": excluded_edges, "unknownExclusions": unknown_exclusions,
                 "excludedCallers": sorted(excluded - explicit_exclusions)},
        "seeds": seeds,
        "baseline": [audit(n, graph_lane=False) for n in baseline],
        "graph": [audit(n, graph_lane=True) for n in ranked],
    }


def benchmark(graph: dict, repo: str, head: str, cases: list, **kwargs) -> dict:
    """Held-out direct local dependency recall, not proof-route completeness or pass rate."""
    if not isinstance(cases, list) or not cases:
        raise ValueError("benchmark cases must be nonempty")
    nodes = graph["nodes"]
    targets = {c["target"] for c in cases}
    if len(targets) != len(cases) or not targets <= nodes.keys():
        raise ValueError("benchmark requires distinct exported held-out targets")
    excluded = holdout_closure(nodes, targets)
    rows = []
    for case in cases:
        target = case["target"]
        # All targets and their represented callers are excluded in both lanes.
        # Truth is direct body dependency on eligible represented theorem nodes.
        truth = {n for n in nodes[target]["bodyUses"] or ()
                 if n in nodes and n not in excluded and nodes[n]["kind"] == "theorem"}
        if not truth:
            raise ValueError(f"benchmark case {target} has no represented direct theorem dependency")
        result = search(graph, repo, head, case["goal"], case.get("context", ""),
                        exclude=tuple(sorted(targets)), **kwargs)
        rec = {"target": target, "goal": case["goal"], "truth": sorted(truth),
               "truthCount": len(truth), "work": result["work"]}
        for lane in ("baseline", "graph"):
            hits = truth & {d["name"] for d in result[lane]}
            rec[lane] = {"hits": sorted(hits), "count": len(hits),
                         "retrieved": [d["name"] for d in result[lane]]}
        rows.append(rec)
    total = sum(row["truthCount"] for row in rows)
    score = {lane: {"hits": sum(r[lane]["count"] for r in rows), "denominator": total}
             for lane in ("baseline", "graph")}
    return {"metric": "micro direct theorem-dependency recall at k",
            "proofStatus": "not_evaluated", "cases": rows, "totals": score,
            "heldOutTargets": sorted(targets), "excludedCallers": sorted(excluded - targets),
            "key": exact_key(graph, repo, head, "", "")}


def main() -> None:
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--export", required=True, type=Path)
    p.add_argument("--repo", required=True)
    p.add_argument("--head", required=True)
    sub = p.add_subparsers(dest="command", required=True)

    def budgets(q):
        q.add_argument("--k", type=int, default=12)
        q.add_argument("--seed-count", type=int, default=4)
        q.add_argument("--hops", type=int, default=2)
        q.add_argument("--node-budget", type=int, default=100)
        q.add_argument("--edge-budget", type=int, default=500)

    q = sub.add_parser("search")
    q.add_argument("--goal", required=True)
    q.add_argument("--context", default="")
    q.add_argument("--exclude", action="append", default=[])
    q.add_argument("--memory", type=Path)
    budgets(q)
    q = sub.add_parser("benchmark")
    q.add_argument("--cases", required=True, type=Path)
    budgets(q)
    q = sub.add_parser("record-failure")
    q.add_argument("--goal", required=True)
    q.add_argument("--context", default="")
    q.add_argument("--candidate", required=True)
    q.add_argument("--reason", required=True)
    a = p.parse_args()
    graph = load_export(a.export.read_text())
    if a.command == "record-failure":
        result = record_failure(graph, exact_key(graph, a.repo, a.head, a.goal, a.context),
                                a.candidate, a.reason)
    else:
        kw = {n: getattr(a, n) for n in ("k", "seed_count", "hops", "node_budget", "edge_budget")}
        if a.command == "benchmark":
            result = benchmark(graph, a.repo, a.head, json.loads(a.cases.read_text()), **kw)
        else:
            memory = json.loads(a.memory.read_text()) if a.memory else []
            result = search(graph, a.repo, a.head, a.goal, a.context,
                            exclude=tuple(a.exclude), memory=memory, **kw)
    print(json.dumps(result, ensure_ascii=False, indent=2, sort_keys=True))


if __name__ == "__main__":
    main()
