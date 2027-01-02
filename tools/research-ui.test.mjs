// SPDX-License-Identifier: 0BSD
import test from "node:test";
import assert from "node:assert/strict";
import {reserve,readCapacity,shareURL} from "../docs/research-ui/model.mjs";
import {readFileSync} from "node:fs";
test("exact reserve profile and saturation, all small cut pairs",()=>{
  let cases=0;
  for(let a=0;a<=20;a++)for(let b=0;b<=20;b++)for(let x=0;x<=20;x++){
    const r=reserve(x,{crossed:a,uncrossed:b,max:20});
    assert.equal(r.reserve,Math.max(a-x,b,0));
    assert.equal(r.saving,Math.min(x,Math.max(0,a-b)));
    cases++;
  }
  assert.equal(cases,9261);
  assert.equal(reserve(5).reserve,3);assert.equal(reserve(10).reserve,3);
});
test("reject bad bounds and dishonest state query",()=>{
  for(const x of [-1,1.5,11,Infinity,NaN,"5"]) assert.throws(()=>reserve(x));
  for(const q of ["?extra=-1","?extra=05","?extra=1e0","?extra=2&extra=3","?extra=NaN","?extra=11","?extra=9007199254740992"])assert.equal(readCapacity(q),0);
  for(let x=0;x<=10;x++)assert.equal(readCapacity(new URL(shareURL("https://example.org/snowball/research-ui/?debug=1#chart",x)).search),x);
  assert.throws(()=>shareURL("javascript:alert(1)",0));
});
test("initial evidence and local payload budget",()=>{
  const src=name=>readFileSync(new URL("../docs/research-ui/"+name,import.meta.url),"utf8");
  const html=src("index.html"),css=src("style.css"), app=src("app.mjs"),model=src("model.mjs");
  assert.match(html,/Illustrative model/);assert.match(html,/No solver, observed grid/);
  assert.match(html,/<output id="reserve">8<\/output>/);assert.match(html,/<noscript>/);
  assert.match(html,/<meta property="og:url" content="https:\/\/svyable.github.io\/snowball\/research-ui\/"/);
  assert.match(css,/prefers-reduced-motion:reduce/);assert.match(css,/:focus-visible/);
  assert.doesNotMatch(html,/<script[^>]+src="https?:\/\/|<link rel="stylesheet"[^>]+href="https?:\/\//);
  assert.ok(Buffer.byteLength(html+css+app+model)<20*1024);
});
