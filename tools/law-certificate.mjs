// SPDX-License-Identifier: 0BSD
// Structure and small exact arithmetic only. This does not run Lean or verify remote claims.
const SHA=/^[a-f0-9]{40}$/,DIGEST=/^[a-f0-9]{64}$/,REPO=/^[\w.-]+\/[\w.-]+$/;
const ok=(v,m)=>{if(!v)throw Error(m)};
const text=s=>typeof s==='string'&&s.trim().length>0;
const url=s=>typeof s==='string'&&/^https:\/\/[^/\s]+(?:\/[^\s]*)?$/.test(s);
const path=s=>text(s)&&!s.startsWith('/')&&!s.includes('\\')&&!s.split('/').some(p=>p===''||p==='.'||p==='..');
function list(a,label){ok(Array.isArray(a)&&a.length>0&&a.every(text),label+' must be explicit')}
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
function rational(s){ok(typeof s==='string'&&s.length<=80&&/^-?\d+(\/[1-9]\d*)?$/.test(s),'Expected exact rational string');const [p,q='1']=s.split('/');const a=BigInt(p),b=BigInt(q),g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]],mul=(a,b)=>[a[0]*b[0],a[1]*b[1]],eq=(a,b)=>a[0]*b[1]===b[0]*a[1];
function verifySmall(c){
 ok(text(c?.label),'Check must have a label');
 if(c.kind==='sum-products'){
  ok(Array.isArray(c.terms)&&c.terms.length>0&&c.terms.length<=64,'Need finite bounded product terms');
  let value=[0n,1n];for(const t of c.terms){ok(Array.isArray(t)&&t.length===2,'Pair expected');value=add(value,mul(rational(t[0]),rational(t[1])))}
  ok(eq(value,rational(c.expected)),'Exact arithmetic check failed: '+c.label);
 }else if(c.kind==='digest-equal'||c.kind==='digest-different'){
  ok(DIGEST.test(c.left)&&DIGEST.test(c.right),'Expected SHA256 digests');
  ok((c.left===c.right)===(c.kind==='digest-equal'),'Digest comparison failed: '+c.label);
 }else throw Error('Unknown small check kind');
}
function gate(g,src,empirical){
 ok(g&&['passed','pending','unknown','failed','not-applicable'].includes(g.status)&&text(g.scope),'Explicit gate status and scope required');
 if(g.status==='passed'){
  ok(!empirical,'Empirical extraction cannot be promoted to a formal gate');
  ok(g.head===src.head&&url(g.url)&&g.url.startsWith('https://github.com/'+src.repo+'/actions/runs/')&&/\/job\/\d+$/.test(g.url)&&text(g.command),'Passed gate must name same source head, job and command');
 }else if(g.status==='pending'||g.status==='unknown'||g.status==='not-applicable'){
  ok(g.head===null&&g.url===null&&g.command===null,'Missing or inapplicable gate must not carry a positive receipt');
 }else ok(g.head===src.head&&url(g.url)&&text(g.command),'Failed gate requires observed evidence');
}
export function validateManifest(m){
 ok(m?.schemaVersion===1&&m.standard==='law-certificate'&&text(m.scope)&&text(m.origin?.author)&&REPO.test(m.origin.repo)&&SHA.test(m.origin.revision)&&text(m.origin.doi),'Manifest and source attribution required');
 ok(Array.isArray(m.examples)&&m.examples.length>0&&m.examples.length<=100,'Bounded example list required');
 const ids=new Set();let formal=0,replayed=0,material=0,checks=0;
 for(const e of m.examples){
  ok(text(e.id)&&!ids.has(e.id)&&text(e.domain)&&['core','application','material'].includes(e.layer)&&['synthetic','published-extraction'].includes(e.inputType),'Invalid or duplicate example');ids.add(e.id);
  const src=e.source;
  ok(src&&REPO.test(src.repo)&&SHA.test(src.head)&&SHA.test(src.base)&&Array.isArray(src.files)&&src.files.length>0,'Exact source and base pins required');
  const files=new Set();for(const f of src.files){ok(path(f.path)&&SHA.test(f.blob)&&!files.has(f.path),'Bad or duplicate source blob');files.add(f.path)}
  list(e.assumptions,'Assumptions');list(e.excluded,'Excluded claims');ok(text(e.claim)&&text(e.units)&&text(e.tolerance),'State claim, units and tolerance');
  ok(e.certificate&&['attaining-witness','exact-iff-and-witness','impossibility-certificate','observed-extraction','one-sided-bound'].includes(e.certificate.kind)&&text(e.certificate.description)&&text(e.certificate.target),'Name exact certificate or witness');
  ok(e.control&&text(e.control.kind)&&text(e.control.description)&&url(e.control.evidence),'Explicit boundary/falsifier and evidence required');
  const empirical=e.inputType==='published-extraction';
  if(empirical){
   material++;const a=e.externalData;
   ok(e.layer==='material'&&a&&url(a.source)&&text(a.version)&&DIGEST.test(a.sha256)&&text(a.extraction)&&['source-receipt-read','reproduced'].includes(a.status)&&typeof a.independentReproduction==='boolean'&&text(a.license),'Material must name source version, extraction and rights');
   ok(!a.independentReproduction||a.status==='reproduced'&&url(a.reproductionEvidence),'Independent reproduction requires actual evidence');
   ok(e.certificate.kind==='observed-extraction'&&Array.isArray(e.declarations)&&!e.declarations.length&&e.toolchain===null&&e.dependency?.mode==='not-applicable','Extraction is not a kernel theorem');
  }else{
   formal++;ok(e.layer!=='material'&&e.externalData===null,'No empirical material in a synthetic core/application record');
   list(e.declarations,'Named declarations');ok(text(e.toolchain)&&e.toolchain.startsWith('leanprover/lean4:'),'Exact toolchain required');
   ok(e.dependency&&['stdlib','pinned-direct'].includes(e.dependency.mode)&&Array.isArray(e.dependency.pins),'Explicit dependency scope required');
   ok(e.dependency.mode==='stdlib'?e.dependency.pins.length===0:e.dependency.pins.length>0,'Direct pins cannot be blank');
   for(const p of e.dependency.pins)ok(REPO.test(p.repo)&&SHA.test(p.revision),'Dependency revision must be immutable');
   ok(e.certificate.kind!=='observed-extraction','Synthetic proof record is not extraction');
  }
  ok(e.verification&&typeof e.verification==='object','Separate gates required');
  for(const k of ['build','audit','replay'])gate(e.verification[k],src,empirical);
  if(empirical)ok(Object.values(e.verification).every(g=>g.status==='not-applicable'),'No Lean status on extraction');
  else if(e.verification.replay.status==='passed'){ok(e.verification.build.status==='passed'&&e.verification.audit.status==='passed','Replay teaching example needs explicit build and audit receipts');replayed++}
  ok(Array.isArray(e.checks)&&e.checks.length<=64,'Bounded checks array required');for(const c of e.checks){verifySmall(c);checks++}
 }
 return {examples:m.examples.length,formalRecords:formal,recordedPassedReplays:replayed,materialRecords:material,smallChecksPassed:checks,scope:'Structural and arithmetic validation; no remote verification or empirical inference.'};
}
