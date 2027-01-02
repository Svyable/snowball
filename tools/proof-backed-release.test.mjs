// SPDX-License-Identifier: 0BSD
import test from 'node:test';
import assert from 'node:assert/strict';
import {validateRelease} from './proof-backed-release.mjs';
// Entirely synthetic metadata. These are not observations or actual CI run IDs.
const H='1'.repeat(40),B='2'.repeat(40),M='3'.repeat(40),D='4'.repeat(64);
const pending=()=>({status:'pending',receipt:null});
const receipt=(extra={})=>({head:H,url:'https://github.com/example/sample/actions/runs/1/job/2',command:'synthetic command',observedAt:'2027-01-01T00:00:00Z',scope:'Synthetic fixture only',...extra});
const pass=(extra={})=>({status:'passed',receipt:receipt(extra)});
function draft(){
 return {
  schemaVersion:1,standard:'proof-backed-release',id:'synthetic-reserve-fixture',
  source:{repo:'example/sample',head:H,toolchain:'leanprover/lean4:v4.36.0',dependencies:[],files:['Oracle.lean','Statements.lean','runtime.mjs','cases.json'].map(path=>({path,blob:B}))},
  claim:{statement:'Synthetic reserve equals max(0,demand-supply)',assumptions:['Nonnegative integer inputs'],excluded:['Real-world demand or grid model'],units:'illustrative units',tolerance:'exact'},
  oracle:{mode:'proved-checker',module:'Oracle',declarations:['Oracle.checker_correct'],sourcePath:'Oracle.lean',statementLockPath:'Statements.lean',command:'lake exe oracle'},
  runtime:{paths:['runtime.mjs'],command:'node runtime.mjs',browser:true},
  coverage:{kind:'selected',scope:'Two illustrative cases',caseCount:2,caseFile:'cases.json',seed:null},
  cases:[{id:'shortage',input:{demand:3,supply:1},expected:'2'},{id:'surplus',input:{demand:1,supply:3},expected:'0'}],
  gates:Object.fromEntries(['build','audit','replay','reference','comparison','nativeCI','browser','deployment'].map(n=>[n,pending()])),
  mutations:[{id:'drop-max',path:'runtime.mjs',description:'Omit nonnegative cap',caseId:'surplus',status:'pending',receipt:null}],
  release:null,adoption:null
 };
}
function observed(){
 const x=draft();
 for(const n of ['build','audit','replay','nativeCI'])x.gates[n]=pass();
 x.gates.reference=pass({caseCount:2,caseSha256:D});
 x.gates.comparison=pass({caseCount:2,caseSha256:D,mismatchCount:0});
 x.mutations[0].status='caught';
 x.mutations[0].receipt=receipt({caseId:'surplus',result:'wrong-result',baseline:true,restored:true,mutantBlob:M,restoredBlob:B,diagnostic:'Expected 0; mutant -2'});
 x.gates.browser=pass({engines:['Chromium','Firefox'],viewports:[320,390,1440],keyboard:true,reducedMotion:true});
 x.release={revision:H,artifactSha256:D,productionUrl:'https://example.invalid/sample/'};
 x.gates.deployment=pass({artifactSha256:D,productionUrl:x.release.productionUrl});
 return x;
}
test('honest pending and hypothetical structurally complete receipt',()=>{
 assert.deepEqual(validateRelease(draft()).recordedPassedGates,[]);
 assert.equal(validateRelease(observed()).recordedPassedGates.length,8);
 assert.equal(validateRelease(observed()).recordedCaughtMutations,1);
});
test('reject missing provenance, false status and mismatched evidence',()=>{
 const mutants=[
  x=>x.source.head='main',
  x=>x.source.files[0].blob=null,
  x=>x.oracle.statementLockPath='missing',
  x=>x.source.files.push(x.source.files[0]),
  x=>x.runtime.paths=['not-pinned.mjs'],
  x=>x.gates.reference.receipt.head=M,
  x=>x.gates.comparison.receipt=null,
  x=>x.gates.reference.status='unknown',
  x=>x.gates.comparison.receipt.caseSha256='5'.repeat(64),
  x=>x.gates.comparison.receipt.mismatchCount=1,
  x=>x.gates.comparison.receipt.caseCount=1,
  x=>x.gates.replay.status='unknown',
  x=>x.mutations[0].receipt.result='timeout',
  x=>x.mutations[0].receipt.restored=false,
  x=>x.mutations[0].receipt.restoredBlob=M,
  x=>x.mutations[0].receipt.mutantBlob=B,
  x=>x.mutations[0].receipt.baseline=false,
  x=>x.mutations[0].caseId='missing',
  x=>x.gates.browser.receipt.viewports=[1440],
  x=>x.gates.browser.receipt.keyboard=false,
  x=>x.release.revision=M,
  x=>x.release.artifactSha256='5'.repeat(64),
  x=>x.adoption={level:'L3',receiptUrl:'https://example.invalid/'},
  x=>x.cases[0].expected=0.1,
  x=>x.coverage.caseCount=1,
  x=>x.claim.excluded=[],
  x=>x.gates.nativeCI.receipt.url='https://github.com/other/project/actions/runs/1/job/2'
 ];
 for(const mutate of mutants){const x=observed();mutate(x);assert.throws(()=>validateRelease(x))}
});
test('finite reference is not a theorem; timeout is not a caught mutation',()=>{
 const x=draft();x.oracle={mode:'finite-reference',sourcePath:'Oracle.lean',module:null,declarations:[],statementLockPath:null,command:'reference'};
 for(const n of ['build','audit','replay'])x.gates[n]={status:'not-applicable',receipt:null};
 x.mutations[0].status='inconclusive';
 x.mutations[0].receipt=receipt({caseId:'surplus',result:'timeout'});
 assert.equal(validateRelease(x).recordedCaughtMutations,0);
 x.gates.build=pass();assert.throws(()=>validateRelease(x));
});
