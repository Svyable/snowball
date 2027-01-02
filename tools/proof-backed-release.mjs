// SPDX-License-Identifier: 0BSD
// Offline shape/consistency preflight, not a kernel, CI or deployment verifier.
const SHA=/^[a-f0-9]{40}$/, DIGEST=/^[a-f0-9]{64}$/, REPO=/^[\w.-]+\/[\w.-]+$/;
const nonempty=s=>typeof s==='string'&&s.trim().length>0;
const ok=(v,m)=>{if(!v)throw Error(m)};
const https=s=>typeof s==='string'&&/^https:\/\/[^/\s]+(?:\/[^\s]*)?$/.test(s);
const path=s=>nonempty(s)&&!s.startsWith('/')&&!s.includes('\\')&&!s.split('/').some(x=>['','.','..'].includes(x));
const positive=n=>Number.isSafeInteger(n)&&n>0;
const list=(a,label)=>ok(Array.isArray(a)&&a.length&&a.every(nonempty),label+' required');
const date=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\dT/.test(s)&&Number.isFinite(Date.parse(s));
function exact(v,depth=0){
 ok(depth<=12,'Case input is too deeply nested');
 if(v===null||typeof v==='boolean'||typeof v==='string')return;
 if(typeof v==='number'){ok(Number.isSafeInteger(v),'Use rational strings, not floating-point numbers');return}
 ok(v&&typeof v==='object','Case values must be JSON');
 if(Array.isArray(v)){ok(v.length<=10000,'Case array too large');for(const x of v)exact(x,depth+1)}
 else for(const x of Object.values(v))exact(x,depth+1);
}
function receipt(r,s){
 ok(r&&r.head===s.head&&https(r.url)&&r.url.startsWith('https://github.com/'+s.repo+'/actions/runs/')&&/\/job\/\d+$/.test(r.url)&&nonempty(r.command)&&date(r.observedAt)&&nonempty(r.scope),'Receipt must identify same-head CI job, command, observation time and scope');
}
function gate(g,s,label){
 ok(g&&['passed','failed','pending','unknown','not-applicable'].includes(g.status),label+' status required');
 if(['passed','failed'].includes(g.status))receipt(g.receipt,s);else ok(g.receipt===null,label+' nonobserved gate cannot carry a receipt');
}
export function validateRelease(m){
 ok(m?.schemaVersion===1&&m.standard==='proof-backed-release'&&nonempty(m.id),'Unknown release manifest');
 const s=m.source;
 ok(s&&REPO.test(s.repo)&&SHA.test(s.head)&&nonempty(s.toolchain)&&Array.isArray(s.dependencies)&&Array.isArray(s.files)&&s.files.length>0,'Source pins required');
 const pinned=new Set(),deps=new Set();
 for(const f of s.files){ok(path(f.path)&&SHA.test(f.blob)&&!pinned.has(f.path),'Invalid or duplicate pinned file');pinned.add(f.path)}
 for(const d of s.dependencies){ok(REPO.test(d.repo)&&SHA.test(d.revision)&&!deps.has(d.repo.toLowerCase()),'Invalid or duplicate dependency');deps.add(d.repo.toLowerCase())}
 const c=m.claim;
 ok(c&&nonempty(c.statement)&&nonempty(c.units)&&nonempty(c.tolerance),'Explicit statement, units and tolerance required');list(c.assumptions,'Assumptions');list(c.excluded,'Exclusions');
 const o=m.oracle,r=m.runtime;
 ok(o&&['proved-checker','finite-reference'].includes(o.mode)&&pinned.has(o.sourcePath)&&nonempty(o.command),'Pinned oracle source and command required');
 if(o.mode==='proved-checker'){
  ok(nonempty(o.module)&&s.toolchain.startsWith('leanprover/lean4:'),'Pinned Lean module/toolchain required');list(o.declarations,'Named checker correctness declarations');
  ok(new Set(o.declarations).size===o.declarations.length&&pinned.has(o.statementLockPath),'Frozen statement/type lock required');
 }else ok(o.module===null&&Array.isArray(o.declarations)&&!o.declarations.length&&o.statementLockPath===null,'Finite reference must not claim a Lean declaration');
 ok(r&&typeof r.browser==='boolean'&&nonempty(r.command)&&Array.isArray(r.paths)&&r.paths.length&&r.paths.every(p=>pinned.has(p))&&!r.paths.includes(o.sourcePath),'Distinct pinned runtime source required');
 const cov=m.coverage;
 ok(cov&&['enumerated','selected','generated'].includes(cov.kind)&&nonempty(cov.scope)&&positive(cov.caseCount)&&pinned.has(cov.caseFile),'Explicit finite case scope, count and pinned case file required');
 ok(cov.kind==='generated'?nonempty(cov.seed):cov.seed===null,'Generated cases need deterministic seed; otherwise null');
 ok(Array.isArray(m.cases)&&m.cases.length>0&&m.cases.length<=cov.caseCount,'Nonempty case examples within count required');
 const cases=new Set();for(const a of m.cases){ok(nonempty(a.id)&&!cases.has(a.id)&&Object.hasOwn(a,'input')&&Object.hasOwn(a,'expected'),'Unique case id/input/expected required');cases.add(a.id);exact(a.input);exact(a.expected)}
 const names=['build','audit','replay','reference','comparison','nativeCI','browser','deployment'];
 ok(m.gates&&Object.keys(m.gates).length===names.length,'Separate gate statuses required');for(const n of names)gate(m.gates[n],s,n);
 const passed=n=>m.gates[n].status==='passed';
 if(o.mode==='finite-reference')ok(['build','audit','replay'].every(n=>m.gates[n].status==='not-applicable'),'A finite reference cannot claim kernel proof');
 else {
  ok(['build','audit','replay'].every(n=>m.gates[n].status!=='not-applicable'),'Proved-checker claim requires actual proof gates');
  if(passed('replay'))ok(passed('build')&&passed('audit'),'Replay alone is not a build/audit receipt');
  if(passed('reference'))ok(passed('build')&&passed('audit')&&passed('replay'),'Proved checker needs build, audit and replay before verified reference output');
 }
 if(passed('comparison')){
  ok(passed('reference'),'Comparison requires a checked reference');
  const a=m.gates.reference.receipt,b=m.gates.comparison.receipt;
  ok(a.caseCount===cov.caseCount&&b.caseCount===cov.caseCount&&DIGEST.test(a.caseSha256)&&a.caseSha256===b.caseSha256&&b.mismatchCount===0,'Comparison must cover same exact case set with zero mismatches');
 }
 ok(Array.isArray(m.mutations)&&m.mutations.length>0,'Explicit mutation controls required');
 const mutations=new Set();
 for(const a of m.mutations){
  ok(nonempty(a.id)&&!mutations.has(a.id)&&nonempty(a.description)&&r.paths.includes(a.path)&&cases.has(a.caseId)&&['caught','survived','inconclusive','pending'].includes(a.status),'Invalid mutation control');mutations.add(a.id);
  if(a.status==='pending')ok(a.receipt===null,'Pending mutation cannot carry positive evidence');
  else {
   receipt(a.receipt,s);
   ok(a.receipt.caseId===a.caseId&&['wrong-result','accepted','setup-error','timeout'].includes(a.receipt.result),'Mutation receipt must identify case and actual result');
   if(a.status==='caught')ok(passed('comparison')&&a.receipt.result==='wrong-result'&&a.receipt.restored===true&&a.receipt.baseline===true&&SHA.test(a.receipt.mutantBlob)&&a.receipt.mutantBlob!==s.files.find(f=>f.path===a.path).blob&&a.receipt.restoredBlob===s.files.find(f=>f.path===a.path).blob&&nonempty(a.receipt.diagnostic),'A caught mutation requires baseline, specific wrong result, and restored pass');
   if(a.status==='survived')ok(a.receipt.result==='accepted','Survived mutation must preserve negative result');
   if(a.status==='inconclusive')ok(['setup-error','timeout'].includes(a.receipt.result),'Infrastructure failure is inconclusive');
  }
 }
 if(passed('browser')){
  const b=m.gates.browser.receipt;list(b.engines,'Browser engines');ok(new Set(b.engines).size>=2,'At least two observed browser engines required');ok(Array.isArray(b.viewports)&&b.viewports.every(positive)&&[320,390].every(n=>b.viewports.includes(n))&&b.viewports.some(n=>n>=1024)&&b.keyboard===true&&b.reducedMotion===true,'Browser receipt must cover small and desktop widths, keyboard and reduced motion');
 }
 if(passed('deployment')){
  ok(passed('nativeCI')&&passed('comparison')&&m.mutations.every(a=>a.status==='caught')&&(!m.runtime.browser||passed('browser')),'Deployment gate requires corresponding native/comparison/mutation/browser receipts');
  const d=m.release;ok(d&&d.revision===s.head&&DIGEST.test(d.artifactSha256)&&https(d.productionUrl)&&m.gates.deployment.receipt.artifactSha256===d.artifactSha256&&m.gates.deployment.receipt.productionUrl===d.productionUrl,'Production artifact and exact revision must match observation');
 }else ok(m.release===null,'No deployed-release record without passed deployment gate');
 // Reuse evidence is governed by the existing LibLib standard, not this schema.
 ok(m.adoption===null||m.adoption?.level==='L5'&&https(m.adoption.receiptUrl)&&/^https:\/\/github\.com\/Svyable\/LibLib\/blob\/[a-f0-9]{40}\/docs\/adoption\//.test(m.adoption.receiptUrl),'Adoption is separate: link a LibLib L5 observation or null');
 return {caseExamples:m.cases.length,declaredCases:cov.caseCount,recordedPassedGates:names.filter(passed),recordedCaughtMutations:m.mutations.filter(x=>x.status==='caught').length,scope:'Structural consistency only; no proof, network, CI, deployment or adoption verification.'};
}
