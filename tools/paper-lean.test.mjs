// SPDX-License-Identifier: 0BSD
import assert from 'node:assert/strict'
import {test} from 'node:test'
import fs from 'node:fs'
import {validatePaperLedger} from './paper-lean.mjs'
const original=JSON.parse(fs.readFileSync(new URL('../examples/singlet-universe.paper-ledger.json',import.meta.url),'utf8'))
const copy=()=>structuredClone(original)
function candidateFixture(){
 const d=copy(),c=d.claims[1],p=d.claims[0]
 for(const n of c.locator.physical){
  Object.assign(d.pages[n-1],{status:'REVIEWED',classification:'mixed',review:{reviewer:'synthetic reviewer',mode:'visual-review',at:'2027-01-02T00:00:00Z',summary:'Synthetic fixture only, not an actual page review.'},claimIds:[p.id,c.id]})
 }
 c.locator.confidence=p.locator.confidence='reviewed'
 c.assumptions=[p.id+': explicit null premise']
 c.status='VERIFIED'
 c.falsifier={status:'passed',test:'Synthetic test',observation:'Synthetic observed result, not a real receipt'}
 const source={repo:'example/synthetic',head:'a'.repeat(40),source:{path:'Proof.lean',blob:'b'.repeat(40)},declaration:'example',signature:'theorem example : True',toolchain:'leanprover/lean4:v4.36.0',locks:[{path:'lean-toolchain',blob:'c'.repeat(40)}]}
 const gate={status:'passed',head:source.head,run:1,job:2,url:'https://github.com/example/synthetic/actions/runs/1/job/2',command:'synthetic command',observedAt:'2027-01-02T00:00:00Z'}
 c.lean=source;c.evidence={build:{...gate,warningFatal:true},audit:{...gate,declaration:'example',axioms:[]},replay:{...gate,fresh:true,module:'Proof'}}
 return d
}
test('all page text dispositions are not full visual review or proof',()=>{
 const v=validatePaperLedger(original)
 assert.equal(v.registeredPages,666);assert.equal(v.expectedPages,666)
 assert.equal(v.textClassifiedPages,666);assert.equal(v.dispositionedPages,666)
 assert.equal(v.textClassificationComplete,true)
 assert.equal(v.reviewedPages,0);assert.equal(v.pageReviewComplete,false)
 assert.equal(v.verifiedTheorems,0);assert.equal(v.verifiedConsumers,0)
})
test('reject duplicate/missing pages and fake review',()=>{
 for(const edit of [d=>d.pages.pop(),d=>d.pages[1].physical=1,d=>d.pages[0].status='REVIEWED',d=>d.pages[0].classification=null,d=>d.pages[0].review.mode='visual-review',d=>d.pages[0].status='UNREVIEWED',d=>d.pages[0].claimIds=['x'],d=>d.edition.pdfSha256='no',d=>d.edition.textAuditScope.sourceTextSha256='no',d=>d.edition.textAuditScope.physicalPageCount=665,d=>d.claims[1].dependencies=['not-real'],d=>d.claims[0].dependencies=[d.claims[1].id]]){
  const d=copy();edit(d);assert.throws(()=>validatePaperLedger(d))
 }
})
test('synthetic proof shape passes only with complete separate receipts',()=>{
 const d=candidateFixture()
 assert.equal(validatePaperLedger(d).verifiedTheorems,1)
 assert.equal(validatePaperLedger(d).reviewedPages,2)
 for(const edit of [x=>x.claims[1].lean.signature='',x=>x.claims[1].lean.source.blob='no',x=>x.claims[1].evidence.build.warningFatal=false,x=>x.claims[1].evidence.audit.axioms=['newPhysicalLaw'],x=>x.claims[1].evidence.audit.declaration='other',x=>x.claims[1].evidence.replay.fresh=false,x=>x.claims[1].evidence.replay.head='e'.repeat(40),x=>x.claims[1].evidence.replay.url='https://example.invalid/',x=>x.claims[1].assumptions=[],x=>x.claims[1].falsifier.status='written',x=>x.claims[1].evidence=null,x=>x.claims[1].status='CONSUMER_VERIFIED',x=>x.claims[0].status='VERIFIED',x=>x.pages[150].claimIds=[]]){
  const d=candidateFixture();edit(d);assert.throws(()=>validatePaperLedger(d))
 }
})
test('reviewed references and blank pages need no fake theorem',()=>{
 const d=copy()
 for(const [i,k] of [[0,'front-matter'],[1,'references'],[2,'blank']]){
  Object.assign(d.pages[i],{status:'REVIEWED',classification:k,review:{reviewer:'synthetic reviewer',mode:'visual-review',at:'2027-01-02T00:00:00Z',summary:'Synthetic class test'}})
 }
 assert.equal(validatePaperLedger(d).reviewedPages,3)
 assert.equal(validatePaperLedger(d).textClassifiedPages,663)
 assert.equal(validatePaperLedger(d).verifiedTheorems,0)
})
