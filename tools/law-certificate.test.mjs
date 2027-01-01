// SPDX-License-Identifier: 0BSD
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateManifest} from './law-certificate.mjs';
const manifest=JSON.parse(readFileSync(new URL('../examples/law-certificate.json',import.meta.url),'utf8'));
const copy=()=>JSON.parse(JSON.stringify(manifest));
test('real public receipt records and independent small arithmetic checks',()=>{
 const r=validateManifest(manifest);assert.equal(r.examples,5);assert.equal(r.recordedPassedReplays,4);assert.equal(r.materialRecords,1);assert.equal(r.smallChecksPassed,6);
});
test('reject stale gate, absent exact source, false provenance and unspecified assumptions',()=>{
 for(const mutate of [
  d=>d.examples[0].verification.replay.head='0'.repeat(40),
  d=>d.examples[0].verification.audit.status='unknown',
  d=>d.examples[0].verification.replay.url=null,
  d=>d.examples[0].source.files[0].blob='main',
  d=>d.examples[0].source.files.push(d.examples[0].source.files[0]),
  d=>d.examples[0].assumptions=[],
  d=>d.examples[0].excluded=[],
  d=>d.examples[1].dependency.pins=[],
  d=>d.examples[1].tolerance='',
  d=>d.examples[1].control.evidence=null,
  d=>d.examples[1].checks[0].expected='49',
  d=>d.examples[1].checks[0].terms[0][0]=3,
  d=>d.examples[2].id=d.examples[1].id,
  d=>d.examples[2].verification.replay.url='https://github.com/Svyable/EnergyLib/actions/runs/1/job/2',
  d=>d.examples[4].checks[1].right=d.examples[4].checks[1].left,
  d=>d.examples[4].layer='core',
  d=>d.examples[4].externalData.independentReproduction=true,
  d=>d.examples[4].verification.replay=d.examples[0].verification.replay
 ]){const c=copy();mutate(c);assert.throws(()=>validateManifest(c))}
});
test('explicit unknown gate stays unknown rather than zero or passed',()=>{
 const d=copy();d.examples[0].verification.replay={status:'unknown',head:null,url:null,command:null,scope:'Replay not observed'};
 assert.equal(validateManifest(d).recordedPassedReplays,3);
});
