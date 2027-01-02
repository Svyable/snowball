// SPDX-License-Identifier: 0BSD
// Original Snowball reference component; no third-party code or assets.
export const EXAMPLE=Object.freeze({crossed:8,uncrossed:3,max:10,unit:"capacity units"});
export function reserve(x, {crossed,uncrossed,max}=EXAMPLE) {
  if(![x,crossed,uncrossed,max].every(Number.isSafeInteger)||x<0||crossed<0||uncrossed<0||max<0||x>max) throw new RangeError("Expected bounded nonnegative integer capacities");
  const moving=Math.max(0,crossed-x), reserve=Math.max(uncrossed,moving), baseline=Math.max(crossed,uncrossed);
  return {x,moving,uncrossed,reserve,saving:baseline-reserve,saturation:Math.max(0,crossed-uncrossed)};
}
export function readCapacity(search, fallback=0) {
  const raw=new URLSearchParams(search).getAll("extra");
  if(raw.length!==1||!/^(0|[1-9][0-9]*)$/.test(raw[0]))return fallback;
  const n=Number(raw[0]);return Number.isSafeInteger(n)&&n<=EXAMPLE.max?n:fallback;
}
export function shareURL(url,x){
  reserve(x);
  const u=new URL(url);
  if(!["http:","https:"].includes(u.protocol))throw new TypeError("Expected web URL");
  u.search="";u.hash="";u.searchParams.set("extra",String(x));return u.href;
}
