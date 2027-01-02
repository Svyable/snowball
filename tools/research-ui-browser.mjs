// SPDX-License-Identifier: 0BSD
// Optional native browser acceptance; use already installed Playwright.
import assert from "node:assert/strict";
import {chromium} from "playwright";
const base=process.env.TEST_URL||"http://127.0.0.1:4173/research-ui/";
const b=await chromium.launch({headless:true});
try{
 for(const width of [320,390,1280]){
  const page=await b.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
  await page.goto(base+"?extra=2");await page.locator("#controls").waitFor({state:"visible"});
  assert.equal(await page.locator("#reserve").textContent(),"6");
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.getByRole("button",{name:"Show saturation"}).click();
  assert.equal(await page.locator("#reserve").textContent(),"3");
  assert.match(page.url(),/extra=5/);
  await page.locator("#extra").focus();await page.keyboard.press("End");
  assert.equal(await page.locator("#reserve").textContent(),"3");
  await page.locator("#evidence summary").focus();await page.keyboard.press("Enter");
  assert.ok(await page.locator("#evidence").evaluate(e=>e.open));
  assert.equal(await page.locator(".pulse").evaluate(e=>getComputedStyle(e).animationName),"none");
  await page.close();
 }
 const nojs=await b.newContext({javaScriptEnabled:false,viewport:{width:320,height:800}});
 const page=await nojs.newPage();await page.goto(base);assert.equal(await page.locator("#reserve").textContent(),"8");
 assert.ok(await page.locator("noscript").isVisible());await nojs.close();
}finally{await b.close();}
