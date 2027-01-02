// SPDX-License-Identifier: 0BSD
import {reserve,readCapacity,shareURL} from "./model.mjs";
const $=id=>document.getElementById(id);
const input=$("extra"),notice=$("notice");
function update(x){const r=reserve(x);input.value=String(x);$("chosen").value=x;$("reserve").value=r.reserve;$("saved").value=r.saving;const dot=$("marker");dot.setAttribute("cx",String(38+27.7*x));dot.setAttribute("cy",String(190-20*r.reserve));$("chart-desc").textContent="Reserve falls from eight to three, then stays at three. Selected extra capacity "+x+", required reserve "+r.reserve+".";return r;}
function select(x){update(x);history.replaceState(null,"",shareURL(location.href,x));notice.textContent="";$("manual").hidden=true;}
update(readCapacity(location.search));$("controls").hidden=false;
input.addEventListener("input",()=>select(Number(input.value)));
$("at-knee").addEventListener("click",()=>select(reserve(0).saturation));
$("pause").addEventListener("change",()=>document.body.classList.toggle("no-motion",$("pause").checked));
$("share").addEventListener("click",async()=>{const url=shareURL(location.href,Number(input.value));try{await navigator.clipboard.writeText(url);notice.textContent="State link copied.";}catch{$("manual").hidden=false;$("link").value=url;$("link").focus();$("link").select();notice.textContent="Copy the selected link."; }});
