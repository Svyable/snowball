// Snapshot-only coordination audit. It performs no remote actions.
const SHA=/^[0-9a-f]{40}$/;
const REPO=/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
const kinds=new Set(["task","declaration","module","audit","docs"]);
const states=new Set(["active","checkpointed","released","completed"]);
const roles=new Set(["writer","reviewer"]);
const gateStates=new Set(["planned","running","passed","failed"]);
const nonempty=s=>typeof s==="string"&&s.trim()===s&&s.length>0;
function demand(condition,message){if(!condition)throw Error(message);}
const repoKey=repo=>repo.toLowerCase(); // GitHub owner/repository names are case-insensitive.
function endpoint(e,label){
 demand(e&&nonempty(e.repo)&&REPO.test(e.repo)&&kinds.has(e.kind)&&nonempty(e.target)&&nonempty(e.scope),label+": expected repo, kind, target and exact scope");
 return JSON.stringify([repoKey(e.repo),e.kind,e.target,e.scope]);
}
function branchKey(b){return JSON.stringify([repoKey(b.repo),b.ref]);}
function assertBranch(b,label){
 demand(b&&nonempty(b.repo)&&REPO.test(b.repo)&&nonempty(b.ref)&&b.ref.startsWith("refs/heads/")&&nonempty(b.base)&&SHA.test(b.base)&&nonempty(b.head)&&SHA.test(b.head),label+": branch repo/ref and exact base/head required");
}
function assertPath(p,id){
 demand(nonempty(p)&&!p.startsWith("/")&&!p.includes("\\")&&!p.split("/").some(s=>s===".."||s==="."||s===""),id+": use repository-relative paths");
 demand(!p.includes("*")||p.endsWith("/**")&&!p.slice(0,-3).includes("*"),id+": paths may be exact or end in /**");
}
function overlap(a,b){
 const ap=a.endsWith("/**"),bp=b.endsWith("/**"),x=ap?a.slice(0,-3):a,y=bp?b.slice(0,-3):b;
 return x===y||(ap&&y.startsWith(x+"/"))||(bp&&x.startsWith(y+"/"));
}
export function auditSnapshot(snapshot){
 demand(snapshot?.schemaVersion===1&&nonempty(snapshot.observedAt)&&/Z$/.test(snapshot.observedAt)&&Number.isFinite(Date.parse(snapshot.observedAt))&&Array.isArray(snapshot.aliases)&&Array.isArray(snapshot.claims),"expected schemaVersion 1, observedAt, aliases, claims");
 const aliases=new Map(),ids=new Map();
 for(const a of snapshot.aliases){
  const from=endpoint(a.from,"alias.from"),to=endpoint(a.to,"alias.to");
  demand(from!==to&&!aliases.has(from),"self or duplicate alias: "+from);
  demand(nonempty(a.evidence),"aliases require explicit evidence");
  aliases.set(from,to);
 }
 const canonicalKey=k=>{
  const seen=new Set();
  while(aliases.has(k)){demand(!seen.has(k),"alias cycle");seen.add(k);k=aliases.get(k);}
  return k;
 };
 for(const k of aliases.keys())canonicalKey(k);
 const rows=snapshot.claims.map(c=>{
  const id=c?.id;
  demand(nonempty(id)&&!ids.has(id),"missing/duplicate claim ID: "+id);
  demand(nonempty(c.owner)&&roles.has(c.role)&&states.has(c.status),id+": owner, role and status required");
  const key=canonicalKey(endpoint(c.endpoint,id));
  assertBranch(c.branch,id);
  demand(Array.isArray(c.paths)&&new Set(c.paths).size===c.paths.length,id+": expected distinct touched paths");
  for(const p of c.paths)assertPath(p,id);
  demand(c.role!=="writer"||c.paths.length>0,id+": writer must declare paths");
  demand(c.role!=="reviewer"||c.paths.length===0,id+": reviewer is read-only; paths must be empty");
  demand(c.gate&&nonempty(c.gate.key)&&gateStates.has(c.gate.status)&&c.gate.head===c.branch.head,id+": gate must bind exact branch head");
  demand(c.cache&&["none","read","mutate"].includes(c.cache.mode),id+": explicit cache mode required");
  if(c.cache.mode!=="none")demand(nonempty(c.cache.toolchain)&&nonempty(c.cache.mathlib)&&SHA.test(c.cache.mathlib),id+": exact toolchain and Mathlib pin required");
  if(c.parent)demand(nonempty(c.parent.claimId)&&nonempty(c.parent.head)&&SHA.test(c.parent.head)&&[undefined,"stack","import"].includes(c.parent.relation),id+": child requires exact parent claim/head and valid relation");
  demand(!(c.parent&&c.supersedes),id+": parent and handoff must be separate recorded edges");
  if(c.supersedes)demand(nonempty(c.supersedes),id+": invalid handoff predecessor");
  const row={...c,key};ids.set(id,row);return row;
 });
 for(const c of rows){
  if(c.parent){
   const p=ids.get(c.parent.claimId);
   demand(p&&p.id!==c.id&&p.branch.head===c.parent.head,c.id+": child must name existing exact parent head");
   if(c.parent.relation==="import"){
    const d=c.parent.dependency;
    demand(repoKey(p.branch.repo)!==repoKey(c.branch.repo)&&d&&nonempty(d.repo)&&REPO.test(d.repo)&&repoKey(d.repo)===repoKey(p.branch.repo)&&d.revision===c.parent.head,c.id+": cross-repo import must declare actual exact parent repository/dependency pin");
   }else demand(repoKey(p.branch.repo)===repoKey(c.branch.repo)&&c.branch.base===c.parent.head,c.id+": stacked child requires same-repo exact parent head as base");
   demand(p.key!==c.key,c.id+": derivative needs a distinct declared endpoint/scope");
  }
  if(c.supersedes){
   const p=ids.get(c.supersedes);
   demand(p&&p.id!==c.id&&["released","checkpointed","completed"].includes(p.status)&&p.key===c.key,c.id+": handoff predecessor must be inactive and same canonical endpoint");
   demand(repoKey(p.branch.repo)===repoKey(c.branch.repo)&&p.branch.head===c.branch.base,c.id+": handoff must use checkpoint head as new base");
  }
 }
 // Detect cycles across either relationship, including inactive claims.
 for(const c of rows){
  const seen=new Set([c.id]);let q=c;
  while(q.parent||q.supersedes){q=ids.get(q.parent?.claimId??q.supersedes);demand(!seen.has(q.id),"cyclic parent/handoff chain");seen.add(q.id);}
 }
 const active=rows.filter(c=>c.status==="active");
 const findings=[];
 const add=(code,severity,a,b,details,next)=>findings.push({code,severity,claims:[a.id,b.id].sort(),details,next});
 const derived=(a,b)=>a.parent?.claimId===b.id&&a.parent.head===b.branch.head;
 for(let i=0;i<active.length;i++)for(let j=i+1;j<active.length;j++){
  const a=active[i],b=active[j],writers=a.role==="writer"&&b.role==="writer";
  if(writers&&a.key===b.key)add("duplicate-endpoint","conflict",a,b,a.key,"Stop later proof writing; compare exact source/receipts and agree one owner or an explicit disjoint scope.");
  if(writers&&branchKey(a.branch)===branchKey(b.branch))add("branch-writers","conflict",a,b,branchKey(a.branch),"Freeze pushes; compare observed head and coordinate one branch writer or separate branches with explicit leases.");
  // A review is not a competing write. An explicit child on the parent's
  // current pinned head may touch the same files without a parallel-path warning.
  if(writers&&repoKey(a.branch.repo)===repoKey(b.branch.repo)&&branchKey(a.branch)!==branchKey(b.branch)&&!derived(a,b)&&!derived(b,a)){
   const collisions=[];for(const p of a.paths)for(const q of b.paths)if(overlap(p,q))collisions.push([p,q]);
   if(collisions.length)add("parallel-path-overlap","review",a,b,{paths:collisions,bases:[{claim:a.id,revision:a.branch.base},{claim:b.id,revision:b.branch.base}],baseRelation:a.branch.base===b.branch.base?"same":"different"},"Inspect actual diffs and split/sequence the shared files. Overlap alone does not prove duplicate mathematics.");
  }
  if(repoKey(a.branch.repo)===repoKey(b.branch.repo)&&a.branch.head===b.branch.head&&a.gate.key===b.gate.key&&a.gate.status==="running"&&b.gate.status==="running")add("same-head-gate","conflict",a,b,{head:a.branch.head,gate:a.gate.key},"Keep one running check of this exact gate/head; reuse its receipt. Name a genuinely independent required gate separately.");
  if(a.cache.mode==="mutate"&&b.cache.mode==="mutate"&&a.cache.toolchain===b.cache.toolchain)add("cache-mutators","conflict",a,b,{toolchain:a.cache.toolchain,mathlib:[a.cache.mathlib,b.cache.mathlib]},"Stop one mutator; coordinate a single cache owner for this exact toolchain. Other consumers use pinned artifacts read-only.");
 }
 const conflicts=findings.filter(f=>f.severity==="conflict").length;
 return {schemaVersion:1,observedAt:snapshot.observedAt,activeClaims:active.length,conflicts,reviewFlags:findings.length-conflicts,findings,decision:conflicts?"resolve before parallel work":findings.length?"review path overlap before parallel work":"no declared conflict in this snapshot; refresh live claims before acting"};
}
if(typeof process!=="undefined"&&process.argv?.[1]){
 const {pathToFileURL}=await import("node:url");
 if(import.meta.url===pathToFileURL(process.argv[1]).href){
  try{
   const {readFileSync}=await import("node:fs");
   if(process.argv.length!==3)throw Error("usage: node claim-guard.mjs claims.json (read only)");
   const result=auditSnapshot(JSON.parse(readFileSync(process.argv[2],"utf8")));
   console.log(JSON.stringify(result,null,2));process.exitCode=result.conflicts?1:0;
  }catch(error){console.error("Invalid claim snapshot: "+error.message);process.exitCode=2;}
 }
}
