"""Synthetic schema fixture only; native compiled data is tested by dedicated CI."""
import json
import unittest

from graph_search import load_export, search, benchmark, exact_key, record_failure


HEAD = "1" * 40
REPO = "Fixture/Graph"


def decl(name, body=(), type_uses=(), axioms=(), kind="theorem"):
    return {"name": name, "kind": kind, "type": [[], ["sort", "zero"]],
            "typeUses": list(type_uses),
            "bodyUses": list(body) if body is not None else None,
            "bodyHint": "synthetic" if body is not None else None,
            "axioms": list(axioms)}


def fixture():
    # Known forward chain, self/cyclic edges, an unexported library dependency,
    # a nonstandard axiom report, and a held-out proof body.
    data = [
        decl("alphaTargetSeed", ["B", "Missing.external"], ["B"]),
        decl("alphaDistractor"),
        decl("AA.Unrelated"),
        decl("B", ["C", "alphaTargetSeed"]),
        decl("C", ["C"], axioms=["sorryAx"]),
        decl("D", body=None, kind="opaque"),
        decl("heldTarget", ["C"]),
        decl("heldOther", ["B"]),
    ]
    row = {"module": "Fixture", "lean": "4.36.0", "path": "Fixture.olean",
           "imports": [["Mathlib", True]], "decls": data}
    return json.dumps(row)


class GraphSearchTests(unittest.TestCase):
    def setUp(self):
        self.graph = load_export(fixture())

    def query(self, **kw):
        options = {"k": 2, "seed_count": 1, "hops": 2, "node_budget": 4,
                   "edge_budget": 8, "exclude": ("heldTarget",)}
        options.update(kw)
        return search(self.graph, REPO, HEAD, "alpha target", **options)

    def test_forward_path_cycles_and_unknown(self):
        out = self.query(k=4, node_budget=5)
        self.assertEqual(out["seeds"], ["alphaTargetSeed"])
        self.assertLessEqual(out["work"]["edgeScans"], 8)
        self.assertEqual(out["work"]["missingExternalDependencies"], ["Missing.external"])
        c = next(d for d in out["graph"] if d["name"] == "C")
        self.assertEqual(c["path"], [{"name": "alphaTargetSeed", "via": None},
                                      {"name": "B", "via": "type+body"},
                                      {"name": "C", "via": "body"}])
        self.assertEqual(c["axiomStatus"], "reported_nonstandard")
        self.assertEqual(c["proofStatus"], "retrieval_only")
        self.assertNotIn("Missing.external", [d["name"] for d in out["graph"]])
        self.assertEqual(out, self.query(k=4, node_budget=5))

    def test_caps(self):
        out = self.query(edge_budget=1)
        self.assertEqual(out["work"]["edgeScans"], 1)
        self.assertTrue(out["work"]["edgeBudgetTruncated"])
        out = self.query(node_budget=2)
        self.assertEqual(out["work"]["graphPool"], 2)
        self.assertGreater(out["work"]["nodeBudgetSkips"], 0)
        out = self.query(hops=0)
        self.assertEqual([d["name"] for d in out["baseline"]],
                         [d["name"] for d in out["graph"]])

    def test_failure_identity(self):
        key = exact_key(self.graph, REPO, HEAD, "alpha target", "")
        rec = record_failure(self.graph, key, "alphaTargetSeed", "type mismatch")
        out = self.query(memory=[rec])
        self.assertNotEqual(out["seeds"], ["alphaTargetSeed"])
        out2 = self.query(memory=[rec], context="different context")
        self.assertEqual(out2["seeds"], ["alphaTargetSeed"])
        out3 = search(self.graph, REPO, "2" * 40, "alpha target",
                      k=2, seed_count=1, memory=[rec], exclude=("heldTarget",))
        self.assertEqual(out3["seeds"], ["alphaTargetSeed"])
        # Missing/mismatched records cannot promote anything to proof status.
        forged = dict(rec, status="verified")
        out4 = self.query(memory=[forged])
        self.assertEqual(out4["proofStatus"], "retrieval_only")

    def test_benchmark_holdout_and_truth(self):
        out = benchmark(self.graph, REPO, HEAD, [{"target": "heldTarget",
                                                  "goal": "alpha target"}],
                        k=4, seed_count=1, hops=2, node_budget=5, edge_budget=8)
        self.assertEqual(out["proofStatus"], "not_evaluated")
        self.assertEqual(out["cases"][0]["truth"], ["C"])
        for lane in ("baseline", "graph"):
            self.assertNotIn("heldTarget", out["cases"][0][lane]["retrieved"])

    def test_graph_expansion_can_recover_hidden_dependency(self):
        out = benchmark(self.graph, REPO, HEAD, [{"target": "heldOther",
                                                  "goal": "alpha target"}],
                        k=3, seed_count=1, hops=2, node_budget=7, edge_budget=8)
        self.assertEqual(out["totals"]["baseline"]["hits"], 0)
        self.assertEqual(out["totals"]["graph"]["hits"], 1)

    def test_holdout_excludes_transitive_callers_across_type_and_body_edges(self):
        row = json.loads(fixture())
        row["decls"].extend([
            decl("alphaTargetDirectLeak", ["heldTarget"]),
            decl("alphaTargetIndirectLeak", type_uses=["alphaTargetDirectLeak"]),
            decl("alphaTargetCycleLeak", ["alphaTargetIndirectLeak", "alphaTargetCycleLeak"]),
        ])
        g = load_export(json.dumps(row))
        out = benchmark(g, REPO, HEAD, [{"target": "heldTarget", "goal": "alpha target"}],
                        k=4, seed_count=1, hops=2, node_budget=8, edge_budget=20)
        leaks = {"alphaTargetDirectLeak", "alphaTargetIndirectLeak", "alphaTargetCycleLeak"}
        self.assertEqual(set(out["excludedCallers"]), leaks)
        self.assertEqual(out["cases"][0]["truth"], ["C"])
        for lane in ("baseline", "graph"):
            self.assertFalse(leaks & set(out["cases"][0][lane]["retrieved"]))

    def test_malformed_and_opaque(self):
        row = json.loads(fixture())
        row["decls"][0].pop("bodyUses")
        with self.assertRaises(ValueError):
            load_export(json.dumps(row))
        with self.assertRaises(ValueError):
            load_export(fixture() + "\n" + fixture())
        with self.assertRaises(ValueError):
            self.query(k=1, seed_count=2)
        with self.assertRaises(ValueError):
            self.query(memory={})
        out = self.query(k=6, node_budget=7)
        d = next(d for d in out["baseline"] if d["name"] == "D")
        self.assertIsNone(d["bodyUses"])
        self.assertEqual(d["proofStatus"], "retrieval_only")


if __name__ == "__main__":
    unittest.main()
