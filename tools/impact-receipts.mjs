// SPDX-License-Identifier: 0BSD
// Lightweight, read-only merge inventory for a public GitHub Pages artifact.
// Records observed merge history, never proof status, quality stars, or access privileges.
import {execFileSync} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import {dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const SHA=/^[0-9a-f]{40}$/;
const REPO=/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
const LOGIN=/^[A-Za-z0-9-]{1,39}(?:\[bot\])?$/;
export async function collect({repo,head,branch='main',runId=null,readPage,ancestor,maxPages=20,observedAt=new Date().toISOString()}){
 if(!REPO.test(repo)||!SHA.test(head)||branch!=='main'||!Number.isFinite(Date.parse(observedAt)))throw Error('Bad repository/head/date');
 const manifest={schemaVersion:1,repository:repo,branch,observedHead:head,observedAt,runId,scope:'Observed merged PR history on this main checkout only. No proof, quality, or unique-contribution claims.',status:'ok',records:[],excluded:0};
 const seen=new Set();let completed=false;
 for(let page=1;page<=maxPages;page++){
  let rows;try{rows=await readPage(page);if(!Array.isArray(rows))throw Error('Invalid API page')}catch{manifest.status=manifest.records.length?'partial':'unavailable';break;}
  for(const p of rows){
   if(!p?.merged_at||p.base?.ref!==branch)continue;
   if(!Number.isSafeInteger(p.number)||p.number<1||!SHA.test(p.head?.sha??'')||!SHA.test(p.merge_commit_sha??'')||!Number.isFinite(Date.parse(p.merged_at))||!LOGIN.test(p.user?.login??'')){manifest.status='partial';continue;}
   if(seen.has(p.number))continue;seen.add(p.number);
   // GitHub response may race a newer main update. Never attribute a future merge to this snapshot.
   if(!ancestor(p.merge_commit_sha)){manifest.excluded++;continue;}
   manifest.records.push({number:p.number,author:p.user.login,mergedAt:p.merged_at,head:p.head.sha,mergeCommit:p.merge_commit_sha,url:`https://github.com/${repo}/pull/${p.number}`});
  }
  if(rows.length<100){completed=true;break;}
 }
 if(!completed&&manifest.status==='ok')manifest.status='partial';
 manifest.records.sort((a,b)=>b.mergedAt.localeCompare(a.mergedAt)||b.number-a.number);
 return manifest;
}
async function main(){
 const [out]=process.argv.slice(2);if(!out)throw Error('Usage: node scripts/impact-receipts.mjs <artifact-output/impact/merges.json>');
 const repo=process.env.GITHUB_REPOSITORY,head=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
 if(process.env.GITHUB_SHA&&process.env.GITHUB_SHA!==head)throw Error('Checkout does not match the workflow head');
 if(process.env.GITHUB_REF&&process.env.GITHUB_REF!=='refs/heads/main')throw Error('Only main snapshot can emit public merge receipts');
 const headers={Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'};
 if(process.env.GH_TOKEN)headers.Authorization='Bearer '+process.env.GH_TOKEN;
 const data=await collect({repo,head,runId:process.env.GITHUB_RUN_ID??null,
  readPage:async page=>{const url=`https://api.github.com/repos/${repo}/pulls?state=closed&base=main&sort=updated&direction=desc&per_page=100&page=${page}`;const r=await fetch(url,{headers,signal:AbortSignal.timeout(12000)});if(!r.ok)throw Error(String(r.status));return r.json()},
  ancestor:sha=>{try{execFileSync('git',['merge-base','--is-ancestor',sha,head],{stdio:'ignore'});return true}catch{return false}}});
 await mkdir(dirname(resolve(out)),{recursive:true});await writeFile(out,JSON.stringify(data,null,2)+'\n');
 console.log(`Impact inventory: ${data.status}; ${data.records.length} observed merged PRs at ${head}. Not a proof score.`);
 if(process.env.GITHUB_STEP_SUMMARY)try{const {appendFile}=await import('node:fs/promises');await appendFile(process.env.GITHUB_STEP_SUMMARY,`### Impact inventory\n- Snapshot: \`${head}\`\n- Collection: ${data.status}\n- Merged PR records present on checkout: ${data.records.length}\n- Proof/review/reuse ratings are separate evidence.\n`)}catch{}
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))await main();
