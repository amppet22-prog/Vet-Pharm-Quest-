/* Clinical Pathology · Owner Review queue (owner request, Dec 2026).
 * Lists every ⚠ caution in the Clin Path content (unit cases, quick checks, practice items and Master Study cards).
 * For each one the owner can open it in place, edit it (Master Study editor or cytology editor when the record is
 * editable there) and mark it complete. Completed items leave the queue; after "Publish review status" the ⚠ symbol
 * is also removed for every player (the explanation text itself stays).
 * Storage: completed items are saved in this browser at once and published to clinpath-owner-review.json with the
 * existing owner key vault / GitHub token. No save, auth or reward data is touched.
 */
window.VPQ_CLINPATH_OWNER_REVIEW=(function(){
'use strict';
const OWNER='amppet22-prog',REPO='Vet-Pharm-Quest-',FILE='clinpath-owner-review.json',API='https://api.github.com/repos/'+OWNER+'/'+REPO+'/contents/';
const LOCAL='vpq-cp-owner-review-local-v1';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let published={},loaded=false,filter='open';
const UNITS=[
 ['Exam 1','VPQ_CLINPATH_EXAM1_UNIT','vpqe1'],['Exam 2','VPQ_CLINPATH_EXAM2_UNIT','vpqe2'],['Exam 3','VPQ_CLINPATH_EXAM3_UNIT','vpqe3'],
 ['Exam 4','VPQ_CLINPATH_EXAM4_UNIT','vpqe4'],['Exam 5 · Cytology','VPQ_CYTOLOGY_UNIT','vpqcy'],['Final','VPQ_CLINPATH_FINAL_UNIT','vpqfin']];

/* ---- fingerprint: the plain text right after the ⚠ (or before it when nothing follows) ---- */
const plain=s=>String(s??'').replace(/<[^>]*>/g,' ').replace(/&[a-z#0-9]+;/gi,' ');
const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,'');
function fpAt(text,i){const after=norm(text.slice(i+1)).slice(0,60);if(after.length>=12)return 'a:'+after;return 'b:'+norm(text.slice(0,i)).slice(-40)+'|'+after}
function snippet(text,i){const t=text;let a=Math.max(0,t.lastIndexOf('. ',i)+1);if(i-a>160)a=i-160;let b=i+2;for(;;){b=t.indexOf('. ',b);if(b<0||!/(?:Dr|vs|e\.g|i\.e|approx|ca)$/i.test(t.slice(Math.max(0,b-6),b)))break;b+=2}b=b<0?Math.min(t.length,i+260):Math.min(b+1,i+260);return t.slice(a,b).trim()}

function local(){try{return JSON.parse(localStorage.getItem(LOCAL)||'{}')||{}}catch{return {}}}
function saveLocal(x){try{localStorage.setItem(LOCAL,JSON.stringify(x))}catch{}}
function isDone(fp){return !!(published[fp]||local()[fp])}
function isPublished(fp){return !!published[fp]}
async function load(){try{const r=await fetch('./'+FILE+'?v='+Date.now(),{cache:'no-store'});if(r.ok){const x=await r.json();if(x?.resolved&&typeof x.resolved==='object')published=x.resolved}}catch(e){console.warn('[Owner Review] status file unavailable',e)}loaded=true;sweep(document.getElementById('modalBody'));return published}

/* ---- collect cautions ---- */
function scanStrings(obj,cb,path=''){if(obj==null)return;if(typeof obj==='string'){if(obj.includes('⚠'))cb(obj,path);return}if(Array.isArray(obj)){obj.forEach((v,i)=>scanStrings(v,cb,path+'['+i+']'));return}if(typeof obj==='object')for(const k of Object.keys(obj)){if(k==='img'||k==='image'||k==='photo')continue;scanStrings(obj[k],cb,path?path+'.'+k:k)}}
function collect(){
 const out=new Map();
 const add=(fp,rec)=>{if(!out.has(fp))out.set(fp,rec);else{const r=out.get(fp);if(!r.where.includes(rec.where[0]))r.where.push(rec.where[0]);if(!r.editId&&rec.editId)r.editId=rec.editId}};
 const take=(str,base)=>{const t=plain(str);let i=t.indexOf('⚠');while(i>=0){add(fpAt(t,i),{...base,where:[base.where],text:snippet(t,i)});i=t.indexOf('⚠',i+1)}};
 for(const [label,g,prefix] of UNITS){
  const u=window[g];let a=null;try{a=u?.audit?.()}catch(e){}
  (a?.cases||[]).forEach((c,ci)=>scanStrings(c,(s,path)=>{const m=/^steps\[(\d+)\]/.exec(path),st=m?c.steps?.[+m[1]]:null;take(s,{where:label+' · case: '+(c.title||c.id)+(m?' · step '+(+m[1]+1):''),q:st?.q||'',open:{unit:g,prefix,kind:'case',i:ci},editId:null,path})}));
  let items=[];try{items=u?.masterItems?.()||[]}catch(e){}
  items.forEach(x=>scanStrings({q:x.q,back:x.back,why:x.why,source:x.source,src:x.src,options:x.options},(s)=>take(s,{where:label+' · '+(x.topic||'practice'),q:x.q,open:null,editId:x.id})));
 }
 let all=[];try{all=window.VPQ_CLINPATH_MASTER?.all?.()||[]}catch(e){}
 all.forEach(x=>scanStrings({q:x.q,back:x.back,why:x.why,source:x.source,options:x.options},(s)=>take(s,{where:'Master Study · '+(x.topic||'card'),q:x.q,open:null,editId:x.id})));
 let station=[];try{station=window.VPQ_STATION_BANK?.masterItems?.()||[]}catch(e){}
 station.forEach(x=>scanStrings({q:x.q,back:x.back,why:x.why,source:x.source},(s)=>take(s,{where:'Station bank · '+(x.topic||x.id),q:x.q,open:null,editId:x.id})));
 return [...out.entries()].map(([fp,r])=>({fp,...r}));
}

/* ---- remove the ⚠ for players once an item is completed (published, or locally on the owner's device) ---- */
function sweep(root){
 if(!root)return;const lc=local(),has=fp=>published[fp]||lc[fp];
 if(!Object.keys(published).length&&!Object.keys(lc).length)return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.nodeValue.includes('⚠')?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP});
 const nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 for(const n of nodes){
  if(n.parentElement?.closest('[data-cor-keep]'))continue;
  const block=n.parentElement?.closest('p,li,td,div,label,span,summary')||n.parentElement;if(!block)continue;
  const bt=block.textContent;let i=bt.indexOf('⚠'),hit=false;
  while(i>=0){if(has(fpAt(bt,i))){hit=true;break}i=bt.indexOf('⚠',i+1)}
  if(hit)n.nodeValue=n.nodeValue.replace(/⚠️?\s*(CHECK\b:?\s*)?/g,'');
 }
}

/* ---- screens ---- */
function show(title,html){const h=window.VPQ_CLINPATH_REFERENCE_HUB;if(h?.show)return h.show(title,html);if(typeof window.showModal==='function')window.showModal(title,html)}
function open(){
 if(!loaded){load().then(()=>open());return}
 const items=collect(),lc=local();
 const openItems=items.filter(x=>!isDone(x.fp)),done=items.filter(x=>isDone(x.fp)),unpublished=done.filter(x=>!isPublished(x.fp)&&lc[x.fp]);
 const list=filter==='open'?openItems:filter==='done'?done:items;
 const tab=(k,t)=>'<button type="button" data-cor-filter="'+k+'" style="padding:6px 12px;border-radius:999px;border:1px solid #b9c7dd;background:'+(filter===k?'#234672;color:#fff':'#fff;color:#234672')+';font-weight:700">'+t+'</button>';
 const row=x=>{const st=isPublished(x.fp)?'<span style="color:#2f6b3a;font-weight:800">✓ Published</span>':lc[x.fp]?'<span style="color:#8a5a00;font-weight:800">✓ Done on this device (not yet published)</span>':'<span style="color:#a33a2a;font-weight:800">Needs review</span>';
  return '<li data-cor-keep style="list-style:none;margin:0 0 10px;padding:10px 12px;border:1px solid #e0d2b0;border-left:6px solid '+(isDone(x.fp)?'#6aa77a':'#d99a2b')+';border-radius:12px;background:#fffdf7">'
  +'<div style="font-size:12px;color:#5d6d84;margin-bottom:4px">'+E(x.where.join(' · also in: '))+'</div>'
  +(x.q?'<div style="font-size:14px;font-weight:800;color:#24395c;margin-bottom:3px">Q: '+E(plain(x.q).slice(0,200))+'</div>':'')+'<div style="font-size:15px;line-height:1.45">'+E(x.text)+'</div>'
  +'<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:8px">'+st
  +(x.open?'<button type="button" data-cor-open="'+E(x.fp)+'">👁 Open in place</button>':'')
  +(x.editId?'<button type="button" data-cor-edit="'+E(x.fp)+'">✏️ Edit</button>':'<span style="font-size:12px;color:#6b7a90">Case text: ask Claude or ChatGPT to make the change</span>')
  +(isDone(x.fp)?(lc[x.fp]&&!isPublished(x.fp)?'<button type="button" data-cor-undo="'+E(x.fp)+'">↺ Undo</button>':''):'<button type="button" data-cor-done="'+E(x.fp)+'" style="background:#e1f3e8;border:1px solid #6aa77a;font-weight:800">✓ Mark complete</button>')
  +'</div></li>'};
 show('🛡 Owner Review · Clinical Pathology',
  '<div data-cor-keep>'
  +'<p style="margin:0 0 8px">Every <b>⚠ caution</b> in the Clin Path content: places where sources disagree or a value could not be confirmed. Review it, edit if needed, then mark it complete. Completed items leave this list; once published, the ⚠ symbol disappears for all players (the explanation stays).</p>'
  +'<p style="margin:0 0 10px;font-size:20px;font-weight:900;color:#8a5a00">'+openItems.length+' to review · '+done.length+' complete</p>'
  +'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">'+tab('open','Needs review ('+openItems.length+')')+tab('done','Complete ('+done.length+')')+tab('all','All ('+items.length+')')+'</div>'
  +(unpublished.length?'<details open style="margin:0 0 12px;padding:10px;border:1px solid #c9d8ec;border-radius:12px;background:#f4f8ff"><summary style="font-weight:800">🚀 Publish review status ('+unpublished.length+' completed on this device)</summary>'
    +'<p style="font-size:13px">Publishing removes the ⚠ for everyone after GitHub Pages deploys. Uses your owner key.</p>'
    +'<label>Owner key password <input data-cor-pass type="password" autocomplete="off" style="display:block;width:100%"></label>'
    +'<label>GitHub token (alternative) <input data-cor-token type="password" autocomplete="off" style="display:block;width:100%"></label>'
    +'<p data-cor-status role="status"></p><button type="button" data-cor-publish style="font-weight:800">🚀 Publish review status</button></details>':'')
  +(list.length?'<ul style="padding:0;margin:0">'+list.map(row).join('')+'</ul>':'<p>Nothing here.</p>')
  +'<p><button type="button" data-cph-nav="hub">← Start Here</button></p></div>');
}
function openInPlace(x){
 const o=x.open||{};
 if(o.master){const m=window.VPQ_CLINPATH_MASTER;if(m?.editById&&x.editId){return m.viewById?.(x.editId)||m.editById(x.editId)}return}
 const u=window[o.unit];if(!u?.open)return;
 u.open({backLabel:'Owner Review',onBack:()=>open()});
 setTimeout(()=>{const b=document.querySelector('#modalBody [data-'+o.prefix+'="case-'+o.i+'"]');if(b)b.click()},30);
}
function edit(x){
 const id=x.editId;if(!id)return;
 if(/^cy:/.test(id)&&window.VPQ_CYTOLOGY_UNIT?.editQuestion)return window.VPQ_CYTOLOGY_UNIT.editQuestion(id);
 const m=window.VPQ_CLINPATH_MASTER;if(m?.editById)return m.editById(id);
}
async function request(path,token,method,payload,allowMissing){
 const r=await fetch(API+path,{method:method||'GET',headers:{'Accept':'application/vnd.github+json','Authorization':'Bearer '+token,'X-GitHub-Api-Version':'2022-11-28',...(payload?{'Content-Type':'application/json'}:{})},...(payload?{body:JSON.stringify(payload)}:{})});
 if(allowMissing&&r.status===404)return null;if(!r.ok){let m='HTTP '+r.status;try{m=(await r.json()).message||m}catch{}throw Error(m)}return r.json();
}
const enc=text=>{const b=new TextEncoder().encode(text);let raw='';for(let i=0;i<b.length;i+=8192)raw+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(raw)};
const dec=text=>new TextDecoder().decode(Uint8Array.from(atob(text.replace(/\s/g,'')),c=>c.charCodeAt(0)));
async function publish(btn){
 const body=document.getElementById('modalBody'),st=m=>{const el=body.querySelector('[data-cor-status]');if(el)el.textContent=m};
 const ti=body.querySelector('[data-cor-token]'),pi=body.querySelector('[data-cor-pass]');const raw=ti?.value.trim()||'',pw=pi?.value||'';if(ti)ti.value='';if(pi)pi.value='';
 btn.disabled=true;
 try{
  const token=raw||await window.VPQ_OWNER_KEY_VAULT?.unlock?.(pw);if(!token)throw Error('Enter your owner key password or a GitHub token.');
  st('Reading current status…');const cur=await request(FILE,token,'GET',null,true);
  let doc={resolved:{}};if(cur?.content){try{doc=JSON.parse(dec(cur.content))||doc}catch{}}doc.resolved=doc.resolved||{};
  const lc=local();for(const [fp,v] of Object.entries(lc))doc.resolved[fp]=v;
  doc.updated=new Date().toISOString();
  st('Publishing…');await request(FILE,token,'PUT',{message:'Owner Review: mark '+Object.keys(lc).length+' Clin Path caution(s) complete',content:enc(JSON.stringify(doc,null,1)+'\n'),...(cur?.sha?{sha:cur.sha}:{})});
  published=doc.resolved;saveLocal({});st('✅ Published. The ⚠ disappears for everyone after GitHub Pages deploys (about a minute).');setTimeout(open,900);
 }catch(e){st('Publish failed: '+String(e?.message||e));btn.disabled=false}
}
let cache=[];
document.addEventListener('click',e=>{
 const t=e.target.closest?.('[data-cor-filter],[data-cor-open],[data-cor-edit],[data-cor-done],[data-cor-undo],[data-cor-publish]');if(!t)return;
 if(!t.closest('#modalBody'))return;e.preventDefault();e.stopPropagation();
 const items=collect(),find=fp=>items.find(x=>x.fp===fp);
 if(t.dataset.corFilter){filter=t.dataset.corFilter;return open()}
 if(t.dataset.corOpen){const x=find(t.dataset.corOpen);if(x)openInPlace(x);return}
 if(t.dataset.corEdit){const x=find(t.dataset.corEdit);if(x)edit(x);return}
 if(t.dataset.corDone){const x=find(t.dataset.corDone),lc=local();lc[t.dataset.corDone]={at:new Date().toISOString(),text:(x?.text||'').slice(0,160)};saveLocal(lc);return open()}
 if(t.dataset.corUndo){const lc=local();delete lc[t.dataset.corUndo];saveLocal(lc);return open()}
 if(t.hasAttribute('data-cor-publish'))return publish(t);
},true);
function watch(){const mb=document.getElementById('modalBody');if(!mb){setTimeout(watch,500);return}
 new MutationObserver(()=>{clearTimeout(watch.t);watch.t=setTimeout(()=>sweep(mb),30)}).observe(mb,{childList:true,subtree:true})}
function count(){try{return collect().filter(x=>!isDone(x.fp)).length}catch{return 0}}
load();watch();
return Object.freeze({open,collect,count,sweep,load,_fp:fpAt});
})();
