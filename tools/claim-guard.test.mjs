import test from "node:test";
import assert from "node:assert/strict";
import {auditSnapshot} from "./claim-guard.mjs";
const sha=c=>c.repeat(40),repo="example/math";
const target=(scope="exact-main",kind="task",name="T-01")=>({repo,kind,target:name,scope});
const branch=(ref="one",base=sha("a"),head=sha("b"))=>({repo,ref:"refs/heads/"+ref,base,head});
const claim=(id="c1",options={})=>({id,owner:"worker-"+id,role:"writer",status:"active",endpoint:target(),branch:branch(),paths:["Math/Spine.lean"],gate:{key:"compile:Math.Spine",status:"planned",head:sha("b")},cache:{mode:"read",toolchain:"leanprover/lean4:v4.36.0",mathlib:sha("f")},...options});
const snap=(claims,aliases=[])=>({schemaVersion:1,observedAt:"2026-12-28T00:00:00Z",aliases,claims});
const codes=(c,a=[])=>auditSnapshot(snap(c,a)).findings.map(x=>x.code);
test("same canonical endpoint via explicit alias conflicts; titles not guessed",()=>{
 const a=claim(),b=claim("c2",{endpoint:target("exact-main","declaration","Math.spine"),branch:branch("two")});
 assert.ok(!codes([a,b]).includes("duplicate-endpoint"));
 assert.ok(codes([a,b],[{from:b.endpoint,to:a.endpoint,evidence:"Reviewed exact target mapping"}]).includes("duplicate-endpoint"));
});
test("same branch writers conflict even if scopes and paths differ",()=>{
 const b=claim("c2",{endpoint:target("different"),paths:["Math/Other.lean"]});
 assert.ok(codes([claim(),b]).includes("branch-writers"));
});
test("read-only reviewer is not competing writer",()=>{
 const b=claim("review",{role:"reviewer",paths:[],gate:{key:"independent:kernel",status:"running",head:sha("b")}});
 assert.deepEqual(codes([claim(),b]),[]);
});
test("same exact running gate on same head conflicts; separate required replay does not",()=>{
 const a=claim("c1",{gate:{key:"independent:kernel",status:"running",head:sha("b")}});
 const b=claim("c2",{role:"reviewer",paths:[],gate:{...a.gate}});
 assert.ok(codes([a,b]).includes("same-head-gate"));
 assert.deepEqual(codes([a,{...b,gate:{...b.gate,key:"independent:statement-audit"}}]),[]);
 assert.deepEqual(codes([a,{...b,gate:{...b.gate,status:"passed"}}]),[]);
});
test("cache mutator unique per toolchain; read-only and distinct toolchain permitted",()=>{
 const a=claim("c1",{cache:{mode:"mutate",toolchain:"lean:v4.36",mathlib:sha("a")}});
 const b=claim("b",{role:"reviewer",paths:[],cache:{mode:"mutate",toolchain:"lean:v4.36",mathlib:sha("c")}});
 assert.ok(codes([a,b]).includes("cache-mutators"));
 assert.deepEqual(codes([a,{...b,cache:{...b.cache,mode:"read"}}]),[]);
 assert.deepEqual(codes([a,{...b,cache:{...b.cache,toolchain:"lean:v4.37"}}]),[]);
});
test("legitimate exact downstream child on parent head has distinct target",()=>{
 const parent=claim(),child=claim("child",{endpoint:target("new-downstream-consumer"),branch:branch("downstream",sha("b"),sha("c")),gate:{key:"compile:consumer",status:"running",head:sha("c")},parent:{claimId:"c1",head:sha("b")}});
 assert.deepEqual(codes([parent,child]),[]);
 assert.throws(()=>codes([parent,{...child,endpoint:parent.endpoint}]),/distinct declared endpoint/);
 assert.throws(()=>codes([parent,{...child,parent:{...child.parent,head:sha("d")}}]),/exact parent head/);
});
test("explicit inactive checkpoint handoff is valid; active handoff is refused",()=>{
 const parent=claim("c1",{status:"checkpointed"}),child=claim("c2",{branch:branch("two",sha("b"),sha("c")),gate:{key:"compile:Math.Spine",status:"planned",head:sha("c")},supersedes:"c1"});
 assert.deepEqual(codes([parent,child]),[]);
 assert.throws(()=>codes([{...parent,status:"active"},child]),/inactive/);
});
test("same-base file overlap is review flag, not semantic duplicate; subtree boundaries work",()=>{
 const a=claim("a",{paths:["Math/Foo/**"]}),b=claim("b",{endpoint:target("other"),branch:branch("two"),paths:["Math/Foo/Bar.lean"]});
 assert.deepEqual(codes([a,b]),["parallel-path-overlap"]);
 assert.deepEqual(codes([a,{...b,paths:["Math/Foobar.lean"]}]),[]);
 const r=auditSnapshot(snap([a,b]));assert.equal(r.conflicts,0);assert.equal(r.reviewFlags,1);
});
test("invalid snapshots fail closed: stale gate, reviewer writer, traversal, cycles, missing lease",()=>{
 const a=claim(),x=target("x"),y=target("y");
 for(const c of [{...a,gate:{...a.gate,head:sha("e")}},{...a,role:"reviewer"},{...a,paths:["Math/../secret"]},{...a,branch:{...a.branch,head:"main"}},{...a,branch:{...a.branch,ref:"one"}}])assert.throws(()=>codes([c]));
 assert.throws(()=>codes([a],[{from:x,to:y,evidence:"a"},{from:y,to:x,evidence:"b"}]),/alias cycle/);
 assert.throws(()=>codes([a],[{from:x,to:y,evidence:""}]),/explicit evidence/);
});
test("audit is deterministic and does not mutate input or authorize action",()=>{
 const q=snap([claim()]);const before=JSON.stringify(q);assert.deepEqual(auditSnapshot(q),auditSnapshot(q));assert.equal(JSON.stringify(q),before);assert.match(auditSnapshot(q).decision,/refresh live claims/);
});
