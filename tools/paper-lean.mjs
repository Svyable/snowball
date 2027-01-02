// SPDX-License-Identifier: 0BSD
// Offline ledger consistency, not PDF review, Lean, CI or scientific validation.
const good=(x,m)=>{if(!x)throw Error(m)}
const text=s=>typeof s==='string'&&s.trim().length>0
const date=s=>text(s)&&Number.isFinite(Date.parse(s))
const sha=s=>typeof s==='string'&&/^[a-f0-9]{40}$/.test(s)
const digest=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s)
const repo=s=>typeof s==='string'&&/^[\w.-]+\/[\w.-]+$/.test(s)
const path=s=>text(s)&&!s.startsWith('/')&&!s.includes('\\')&&!s.split('/').some(x=>['','.','..'].includes(x))
const uniq=xs=>Array.isArray(xs)&&new Set(xs).size===xs.length
const positive=n=>Number.isSafeInteger(n)&&n>0
const statuses=['PROPOSED','NORMALIZED','FALSIFIED','LEAN_WRITTEN','VERIFIED','CONSUMER_VERIFIED','RETIRED']
const kinds=['mathematical','definition','model-premise','observation','exposition','numerical','conjecture']
const classes=['front-matter','definitions','mathematical-proof','model-premise','exposition','numerical-empirical','references','blank','mixed']
const standard=new Set(['propext','Classical.choice','Quot.sound'])
const verified=c=>['VERIFIED','CONSUMER_VERIFIED'].includes(c.status)
const pin=f=>f&&path(f.path)&&sha(f.blob)
function receipt(r,src,label){
 good(r&&r.status==='passed'&&r.head===src.head&&r.url==='https://github.com/'+src.repo+'/actions/runs/'+r.run+'/job/'+r.job&&positive(r.run)&&positive(r.job)&&text(r.command)&&date(r.observedAt),label+' requires observed exact-head job')
}
function leanSource(s){
 good(s&&repo(s.repo)&&sha(s.head)&&pin(s.source)&&text(s.declaration)&&text(s.signature)&&text(s.toolchain)&&Array.isArray(s.locks)&&s.locks.length&&s.locks.every(pin)&&new Set(s.locks.map(x=>x.path)).size===s.locks.length,'Missing exact Lean signature/source/lock')
}
export function validatePaperLedger(d){
 good(d?.schemaVersion===1&&d.kind==='paper-to-lean-ledger','Bad ledger schema')
 const e=d.edition
 good(e&&[e.id,e.title,e.license].every(text)&&Array.isArray(e.authors)&&e.authors.length&&e.authors.every(text)&&repo(e.repo)&&sha(e.revision)&&path(e.pdfPath)&&digest(e.pdfSha256)&&positive(e.pageCount)&&e.pdfUrl==='https://raw.githubusercontent.com/'+e.repo+'/'+e.revision+'/'+e.pdfPath&&e.pageCountEvidence?.status==='observed'&&text(e.pageCountEvidence.method),'Invalid edition or PDF page-count receipt')
 good(Array.isArray(d.pages)&&d.pages.length===e.pageCount,'Page coverage does not match PDF count')
 const pages=new Map()
 for(const p of d.pages){
  good(positive(p.physical)&&p.physical<=e.pageCount&&!pages.has(p.physical)&&(p.printedLabel===null||text(p.printedLabel))&&uniq(p.claimIds)&&p.claimIds.every(text),'Missing/duplicate physical page or claim ID')
  pages.set(p.physical,p)
  if(p.status==='UNREVIEWED')good(p.classification===null&&p.review===null&&!p.claimIds.length,'Unreviewed page cannot carry reviewed evidence')
  else good(['TEXT_CLASSIFIED','REVIEWED'].includes(p.status)&&classes.includes(p.classification)&&p.review&&p.review.mode===(p.status==='TEXT_CLASSIFIED'?'text-triage':'visual-review')&&text(p.review.reviewer)&&date(p.review.at)&&text(p.review.summary),'Classified page requires explicit evidence level, reviewer, date and classification')
 }
 good(Array.isArray(d.claims),'Missing claim ledger')
 const byId=new Map()
 for(const c of d.claims){
  good(text(c.id)&&!byId.has(c.id)&&kinds.includes(c.kind)&&text(c.statement)&&Array.isArray(c.assumptions)&&c.assumptions.every(text)&&uniq(c.dependencies)&&c.dependencies.every(text)&&!c.dependencies.includes(c.id),'Invalid/duplicate atomic claim')
  byId.set(c.id,c)
  const l=c.locator
  good(l&&uniq(l.physical)&&l.physical.length&&l.physical.every(p=>pages.has(p))&&text(l.section)&&['section-locator-only','reviewed'].includes(l.confidence),'Claim must identify physical source pages')
  if(l.confidence==='reviewed')good(l.physical.every(n=>pages.get(n).status==='REVIEWED'&&pages.get(n).claimIds.includes(c.id)),'Reviewed claim must be linked from every reviewed source page')
  good(Array.isArray(c.externalDependencies)&&c.externalDependencies.every(x=>repo(x.repo)&&sha(x.revision)&&pin(x)&&text(x.declaration)),'External declaration dependencies must be pinned')
  if(c.kind==='mathematical'){
   good(statuses.includes(c.status)&&c.falsifier&&text(c.falsifier.test)&&['written','passed','failed','unknown'].includes(c.falsifier.status),'Mathematical claims need scoped status and falsifier')
   if(['NORMALIZED','LEAN_WRITTEN','VERIFIED','CONSUMER_VERIFIED'].includes(c.status))good(l.confidence==='reviewed','Normalized or promoted claim needs actual source review')
   if(['LEAN_WRITTEN','VERIFIED','CONSUMER_VERIFIED'].includes(c.status))leanSource(c.lean)
   else good(c.lean===null,'Unwritten claim cannot carry Lean source receipt')
   if(verified(c)){
    const s=c.lean,v=c.evidence
    good(v&&c.falsifier.status==='passed'&&text(c.falsifier.observation),'Verified theorem requires a passed documented control')
    receipt(v.build,s,'Build');good(v.build.warningFatal===true,'Native build must be warning-fatal')
    receipt(v.audit,s,'Audit');good(v.audit.declaration===s.declaration&&uniq(v.audit.axioms)&&v.audit.axioms.every(a=>standard.has(a)),'Named standard-only audit required')
    receipt(v.replay,s,'Fresh replay');good(v.replay.fresh===true&&text(v.replay.module),'Independent fresh replay required')
    if(c.status==='CONSUMER_VERIFIED'){
     const u=c.consumer
     good(u&&repo(u.repo)&&sha(u.head)&&pin(u.source)&&text(u.declaration)&&u.uses===s.declaration&&text(u.useSite)&&typeof u.independentAuthor==='boolean','Typed consumer source/use required')
     receipt(u.gate,u,'Consumer')
    }else good(c.consumer===null,'Only consumer-verified status may carry verified consumer evidence')
   }else good(c.evidence===null&&c.consumer===null,'Unverified claim cannot carry positive proof or consumer evidence')
  }else good(c.status==='NOT_A_PROOF_TARGET'&&c.lean===null&&c.evidence===null&&c.consumer===null,'Nonproof statement cannot be credited as theorem')
 }
 for(const p of d.pages)for(const id of p.claimIds)good(byId.has(id)&&byId.get(id).locator.physical.includes(p.physical),'Dangling/nonlocal page link')
 const finished=new Set(),visiting=new Set()
 function visit(id){
  good(byId.has(id),'Unknown claim dependency '+id)
  good(!visiting.has(id),'Cyclic claim dependencies')
  if(finished.has(id))return
  visiting.add(id);const c=byId.get(id)
  for(const x of c.dependencies){
   visit(x);const dep=byId.get(x)
   if(verified(c)&&dep.kind==='mathematical')good(verified(dep),'Verified claim has unresolved mathematical dependency '+x)
   if(verified(c)&&['model-premise','observation','numerical','conjecture'].includes(dep.kind))good(c.assumptions.some(a=>a.startsWith(x+':')),'Conditional premise must be explicit in assumptions: '+x)
  }
  visiting.delete(id);finished.add(id)
 }
 for(const id of byId.keys())visit(id)
 const reviewed=d.pages.filter(p=>p.status==='REVIEWED').length
 const classified=d.pages.filter(p=>p.status==='TEXT_CLASSIFIED').length
 if(classified){
  const scope=e.textAuditScope
  good(scope?.kind==='source-text-classification'&&scope.physicalPageCount===e.pageCount&&digest(scope.sourceTextSha256)&&text(scope.method),'Text classification must identify exact page-count and extracted-text provenance')
 }
 return {registeredPages:pages.size,expectedPages:e.pageCount,textClassifiedPages:classified,dispositionedPages:classified+reviewed,textClassificationComplete:classified+reviewed===e.pageCount,reviewedPages:reviewed,pageReviewComplete:reviewed===e.pageCount,claims:byId.size,mathematicalCandidates:d.claims.filter(c=>c.kind==='mathematical').length,verifiedTheorems:d.claims.filter(verified).length,verifiedConsumers:d.claims.filter(c=>c.status==='CONSUMER_VERIFIED').length,scope:'Offline consistency only; no PDF content, proof, CI, or empirical result independently verified.'}
}
