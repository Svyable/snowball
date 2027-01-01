import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium } from 'playwright';

const root=resolve(process.argv[2]||'docs');
const html=await readFile(resolve(root,'index.html'));
const server=createServer((req,res)=>{
 if(req.url!=='/'){res.writeHead(404);res.end();return;}
 res.writeHead(200,{'content-type':'text/html; charset=utf-8'});res.end(html);
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const url='http://127.0.0.1:'+server.address().port+'/';
await mkdir('artifacts',{recursive:true});
let browser;
try {
 browser=await chromium.launch({headless:true});
 for(const width of [320,390,1280]){
  for(const reducedMotion of ['no-preference','reduce']){
   const page=await browser.newPage({viewport:{width,height:900},reducedMotion});
   const errors=[],external=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.route('**/*',route=>{
    if(!route.request().url().startsWith(url)){external.push(route.request().url());return route.abort();}
    return route.continue();
   });
   await page.goto(url);
   assert.equal(await page.locator('h1').textContent(),'One proof. Many next moves.');
   assert.equal(await page.locator('.proof-cascade .proof-trunk').count(),6);
   assert.equal(await page.locator('.proof-cascade').getAttribute('aria-hidden'),'true');
   assert.equal(await page.locator('.proof-mark').getAttribute('aria-hidden'),'true');
   assert.ok(await page.locator('.proof-cascade').isVisible());
   assert.ok(await page.locator('nav.actions').isVisible());
   assert.ok(await page.locator('footer a[href="https://github.com/Svyable"]').count()===1);
   const measure=()=>page.locator('.hero').boundingBox();
   const motion=()=>page.locator('.hero .motion').evaluateAll(nodes=>nodes.map(n=>{
    const s=getComputedStyle(n);return [s.animationName,s.animationPlayState];
   }));
   const state=await motion();
   assert.equal(state.length,7);
   const start=await measure();
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   if(reducedMotion==='reduce'){
    assert.ok(state.every(([name])=>name==='none'),'Reduced motion must disable every animation');
    assert.equal(await page.locator('.motion-toggle').isVisible(),false);
   } else {
    assert.ok(state.every(([name,play])=>name!=='none'&&play==='running'),'Every declared motion is running');
    assert.ok(await page.getByLabel('Pause motion').isVisible());
    await page.getByLabel('Pause motion').check();
    assert.ok((await motion()).every(([,play])=>play==='paused'),'User can pause motion');
    await page.getByLabel('Pause motion').uncheck();
    assert.ok((await motion()).every(([,play])=>play==='running'),'User can resume motion');
   }
   await page.waitForTimeout(700);
   const end=await measure();
   for(const k of ['x','y','width','height'])assert.ok(Math.abs(start[k]-end[k])<=1,'Hero geometry shifted: '+k);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
   await page.screenshot({path:'artifacts/snowball-hero-'+width+'-'+reducedMotion+'.png',fullPage:true});
   await page.close();
   console.log('Snowball hero:',width,reducedMotion,'PASS');
  }
 }
} finally {
 if(browser)await browser.close();
 await new Promise(resolve=>server.close(resolve));
}
