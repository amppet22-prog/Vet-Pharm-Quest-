/* Vet Pharm Quest — owner editing for text and images throughout Diagnostic Imaging.
 * Keeps question-answer scoring in the dedicated structured question editor.
 * All display edits are textContent/URL changes, never executable HTML.
 */
(function(){
'use strict';
if(window.VPQ_IMAGING_CONTENT_STUDIO)return;
const OWNER='amppet22-prog',REPO='Vet-Pharm-Quest-',FILE='imaging-content-overrides.json';
const API='https://api.github.com/repos/'+OWNER+'/'+REPO+'/contents/';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enc=s=>{const a=new TextEncoder().encode(s);let x='';for(let i=0;i<a.length;i+=8192)x+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(x)};
const dec=s=>new TextDecoder().decode(Uint8Array.from(atob(String(s).replace(/\s/g,'')),v=>v.charCodeAt(0)));
const el=id=>document.getElementById(id);
const safeUrl=s=>{try{const u=new URL(s,document.baseURI);return (u.protocol==='https:'||u.origin===location.origin&&u.protocol==='http:')?u.href:''}catch{return ''}};
const checkImage=url=>new Promise((resolve,reject)=>{const test=new Image();const timeout=setTimeout(()=>reject(Error('Image preview timed out: '+url.slice(0,100))),15000);test.onload=()=>{clearTimeout(timeout);resolve(true)};test.onerror=()=>{clearTimeout(timeout);reject(Error('Replacement photo could not load: '+url.slice(0,100)))};test.src=url});
const key=(kind,str)=>{let h=2166136261;for(const c of kind+'|'+str){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return(h>>>0).toString(36)};
let manifest={version:1,text:{},images:{}},loaded=false,editing=false,restore=null,snapshot=null,renderQueued=false;
const origin=new WeakMap();
const allowed=()=>el('stage')?.dataset.room==='imaging'||!!el('modalBody')?.querySelector('[data-vpqus],[data-vpqust],[data-vpqimage],[data-vpqradslearn],[data-vpqimg-answer],[data-vpq-quality-answer],[data-vpq-qe],[data-vpqrnd],[data-vpqexam2],[data-vpqvisual],[data-vpqplay],[data-vpqspot2],[data-vpqrad]');
const ctx=()=>el('modalTitle')?.textContent||'';
function textNodes(root){
 const result=[],walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let n;while((n=walk.nextNode())){
  const p=n.parentElement;if(!p)continue;
  if(p.closest('button,a,input,textarea,select,option,script,style,[contenteditable],[data-vpq-content-ui],[data-vpq-qe]'))continue;
  if(!n.nodeValue.trim()||n.nodeValue.trim().length<3||n.nodeValue.length>3500)continue;
  result.push(n);
 }return result;
}
function images(root){
 return [...root.querySelectorAll('img')].filter(im=>!im.closest('[data-vpq-content-ui]'));
}
function original(n){if(!origin.has(n))origin.set(n,n.nodeValue);return origin.get(n)}
function skipChange(n,old){
 // Never silently override answer-selection buttons or input labels: grading lives in native question data.
 return !old.trim()||old.length>3500;
}
function apply(){
 if(editing||!loaded||!allowed())return;
 const body=el('modalBody');if(!body||el('modalWrap')?.classList.contains('hidden'))return;
 for(const n of textNodes(body)){
  const old=original(n);if(skipChange(n,old))continue;
  const p=manifest.text[key('text',old)];
  if(p&&p.from===old&&typeof p.to==='string'&&n.nodeValue!==p.to)n.nodeValue=p.to;
 }
 for(const im of images(body)){
  const old=im.dataset.vpqOriginalSrc||im.getAttribute('src')||'';
  if(!im.dataset.vpqOriginalSrc)im.dataset.vpqOriginalSrc=old;
  const p=manifest.images[key('img',old)];
  if(p&&p.from===old&&safeUrl(p.to)){
   if(im.getAttribute('src')!==p.to)im.src=p.to;
   // The original fullscreen/zoom link must show the same corrected image.
   const anchor=im.closest('a[href]');
   if(anchor){
    const oldHref=anchor.dataset.vpqOriginalHref||anchor.getAttribute('href')||'';
    if(!anchor.dataset.vpqOriginalHref)anchor.dataset.vpqOriginalHref=oldHref;
    if(anchor.getAttribute('href')!==p.to)anchor.setAttribute('href',p.to);
   }
  }
 }
 if(!body.querySelector('#vpq-content-edit-entry')){
  const b=document.createElement('button');b.type='button';b.id='vpq-content-edit-entry';b.dataset.vpqContentUi='1';
  b.textContent='✏️ Edit this screen';
  b.title='Owner editor: edit visible teaching text, explanations, and images';
  b.style.cssText='display:block;margin:7px 0 12px auto;padding:5px 11px;font:700 12px Arial,sans-serif;border:1px solid #c1aa77;border-radius:10px;background:#fff6dd;color:#72562e;cursor:pointer;position:relative;z-index:2';
  body.prepend(b);
 }
}
function schedule(){if(renderQueued)return;renderQueued=true;queueMicrotask(()=>{renderQueued=false;apply()})}
async function load(){
 try{
  const response=await fetch('./'+FILE+'?v='+Date.now(),{cache:'no-store'});
  if(response.ok){const json=await response.json();if(json&&typeof json.text==='object'&&typeof json.images==='object')manifest=json;}
 }catch(e){console.warn('Imaging content override load:',e)}
 loaded=true;schedule();return manifest;
}
function show(title,html){
 const modal=window.VPQ_REFERRAL_MODAL?.show;
 if(typeof modal!=='function')throw Error('Game modal service is unavailable');
 modal('✏️ '+title,html);
}
function open(){
 const body=el('modalBody');if(!body||editing)return;
 // Snapshot rendered, readable text — not button labels or hidden input controls.
 const nodes=textNodes(body);
 const record=[],seen=new Set();
 for(const n of nodes){
  const old=original(n),id=key('text',old);
  if(seen.has(id))continue;seen.add(id);
  const current=manifest.text[id]?.to??old;
  record.push({id,old,current});
 }
 const imgs=images(body).map(im=>{
  const old=im.dataset.vpqOriginalSrc||im.getAttribute('src')||'';
  const id=key('img',old);return{id,old,current:manifest.images[id]?.to||old};
 }).filter(x=>x.old);
 const uniqueImages=[...new Map(imgs.map(i=>[i.id,i])).values()];
 restore={title:ctx(),markup:body.innerHTML};
 snapshot={record,images:uniqueImages};
 editing=true;
 const field=(r,i)=>'<label style="display:block;margin:8px 0;padding:8px;background:#fff;border:1px solid #e1d9ec;border-radius:10px"><small style="display:block;font-weight:700;color:#6b6180;margin-bottom:5px">Text '+(i+1)+' · original: '+E(r.old.slice(0,105))+'</small><textarea data-vpq-content-text="'+E(r.id)+'" rows="'+(r.current.length>180?4:2)+'" style="box-sizing:border-box;width:100%;padding:7px;border:1px solid #b9c9df;border-radius:7px;font:inherit">'+E(r.current)+'</textarea></label>';
 const pic=(im,i)=>'<div style="padding:10px;margin:8px 0;background:#fff;border:1px solid #d8dfed;border-radius:10px"><b>Image '+(i+1)+'</b><div style="display:flex;flex-wrap:wrap;gap:10px"><figure style="margin:4px 0"><img src="'+E(im.old)+'" alt="Original photo" style="display:block;max-width:195px;max-height:125px;object-fit:contain;background:#1c2631"><figcaption>Original (preserved)</figcaption></figure><figure style="margin:4px 0"><img data-vpq-photo-preview="'+E(im.id)+'" src="'+E(im.current)+'" alt="Replacement photo preview" style="display:block;max-width:195px;max-height:125px;object-fit:contain;background:#1c2631"><figcaption>New photo preview</figcaption></figure></div><label style="display:block">Replacement image URL<input data-vpq-content-image="'+E(im.id)+'" value="'+E(im.current)+'" style="display:block;box-sizing:border-box;width:100%;padding:7px;margin:4px 0"></label><label style="display:block">Or upload a new image (PNG, JPEG, WebP)<input type="file" accept="image/png,image/jpeg,image/webp" data-vpq-content-file="'+E(im.id)+'" style="display:block;width:100%"></label><button type="button" data-vpq-content-ui="reset-image" data-photo-id="'+E(im.id)+'" style="font-size:12px;margin-top:6px">↺ Restore original photo</button></div>';
 show('Diagnostic Imaging · Edit this screen',
 '<p>Update displayed <b>lesson text, explanations, notes, captions, and images</b>. Existing buttons and game logic remain intact. <b>For changing multiple-choice answers or grading, use the structured Edit question button.</b></p>'+
 '<p style="font-size:12px;color:#66758a">Photos are never overwritten: replacement uploads get a new filename and original lecture files remain. Review the before/after preview before publishing. Restore Original removes the override for this photo.</p>'+
 '<details open><summary style="font-weight:800;cursor:pointer">Text ('+record.length+')</summary>'+record.map(field).join('')+'</details>'+
 '<details><summary style="font-weight:800;cursor:pointer">Images ('+uniqueImages.length+')</summary>'+uniqueImages.map(pic).join('')+'</details>'+
 '<label style="display:block;margin:8px 0"><input type="checkbox" id="vpq-content-rights"> I have permission to publish any replacement images and have excluded identifying information.</label>'+
 '<label style="display:block;margin:8px 0">Owner publishing password<input type="password" id="vpq-content-password" autocomplete="off" style="display:block;width:100%;box-sizing:border-box;padding:9px"></label>'+
 (window.VPQ_OWNER_KEY_VAULT?.exists?.()?'':'<label style="display:block;margin:8px 0">GitHub token (first setup)<input type="password" id="vpq-content-token" autocomplete="off" style="display:block;width:100%;box-sizing:border-box;padding:9px"></label>')+
 '<p id="vpq-content-status" role="status" style="font-weight:700;color:#67488a"></p>'+
 '<div class="buttonrow"><button type="button" data-vpq-content-ui="publish">☁ Publish changes</button><button type="button" data-vpq-content-ui="back">← Back without publishing</button></div>');
}
function back(){
 if(!restore){editing=false;return}
 const current=restore;restore=null;editing=false;snapshot=null;
 window.VPQ_REFERRAL_MODAL.show(current.title,current.markup);
 schedule();
}
async function call(url,token,method='GET',payload){
 const res=await fetch(url,{method,headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28',...(payload?{'Content-Type':'application/json'}:{})},...(payload?{body:JSON.stringify(payload)}:{})});
 if(!res.ok){let msg='';try{msg=(await res.json()).message}catch(e){}throw Error('GitHub '+res.status+': '+(msg||'Request failed'))}
 return res.json();
}
async function publish(){
 if(!editing||!snapshot)return;
 const password=el('vpq-content-password')?.value||'',raw=el('vpq-content-token')?.value||'';
 const vault=window.VPQ_OWNER_KEY_VAULT;
 let token=raw;
 if(!token){if(!vault?.exists?.()||!password)throw Error('Enter your owner publishing password and, if needed, GitHub token.');token=await vault.unlock(password)}
 const me=await call('https://api.github.com/user',token);
 if(String(me.login||'').toLowerCase()!==OWNER)throw Error('Publishing is restricted to the GitHub repository owner.');
 const remote=await call(API+FILE+'?ref=main',token);
 const target=JSON.parse(dec(remote.content));
 if(!target||typeof target.text!=='object'||typeof target.images!=='object')throw Error('Invalid publishing manifest');
 const textFields=[...document.querySelectorAll('[data-vpq-content-text]')];
 let changes=0;
 for(const r of snapshot.record){
  const input=textFields.find(e=>e.dataset.vpqContentText===r.id);
  const to=input?.value??r.current;
  if(to!==r.old){
   if(to.length>3500)throw Error('A text field exceeds the 3500-character limit.');
   target.text[r.id]={from:r.old,to};changes++;
  }else if(target.text[r.id]){delete target.text[r.id];changes++}
 }
 const replacements=snapshot.images.map(r=>{
  const input=[...document.querySelectorAll('[data-vpq-content-image]')].find(e=>e.dataset.vpqContentImage===r.id);
  const file=[...document.querySelectorAll('[data-vpq-content-file]')].find(e=>e.dataset.vpqContentFile===r.id)?.files?.[0];
  return {...r,to:input?.value?.trim()||r.old,file};
 });
 const changedImages=replacements.filter(x=>x.file||x.to!==x.old);
 const revertedImages=replacements.filter(x=>!x.file&&x.to===x.old&&target.images[x.id]);
 if(changedImages.length&&!el('vpq-content-rights')?.checked)throw Error('Confirm publishing rights for replacement images.');
 for(const r of revertedImages){delete target.images[r.id];changes++}
 for(const r of changedImages){
  if(r.file){
   if(!/^image\/(png|jpeg|webp)$/.test(r.file.type)||r.file.size>10*1024*1024)throw Error('Use PNG, JPG, or WebP images under 10 MB.');
   const arr=new Uint8Array(await r.file.arrayBuffer());
   let content='';for(let i=0;i<arr.length;i+=8192)content+=String.fromCharCode(...arr.subarray(i,i+8192));
   const ext=r.file.type==='image/png'?'png':r.file.type==='image/webp'?'webp':'jpg';
   const path='radiology-owner-photos/imaging-edit-'+Date.now()+'-'+r.id+'.'+ext;
   await call(API+path,token,'PUT',{message:'Owner upload imaging teaching image',content:btoa(content),branch:'main'});
   r.to='https://raw.githubusercontent.com/'+OWNER+'/'+REPO+'/main/'+path;
  }
  const valid=safeUrl(r.to);
  if(!valid)throw Error('Replacement image URL must be HTTPS or same-origin.');
  // Uploaded files were already confirmed by GitHub's Contents API.
  // Newly committed raw image URLs can briefly lag behind GitHub's CDN, so
  // preflight only external URLs; do not reject a successfully uploaded image.
  if(!r.file)await checkImage(valid);
  target.images[r.id]={from:r.old,to:r.to};changes++;
 }
 if(!changes)throw Error('No changes to publish.');
 target.updated=new Date().toISOString();
 const commit=await call(API+FILE,token,'PUT',{message:'Owner revise Diagnostic Imaging study content',content:enc(JSON.stringify(target,null,2)+'\n'),sha:remote.sha,branch:'main'});
 manifest=target;
 if(raw&&password&&!vault?.exists?.())try{await vault.store(raw,password)}catch(e){}
 const status=el('vpq-content-status');if(status)status.textContent='✓ Published '+changes+' change(s), commit '+String(commit.commit?.sha||'').slice(0,10)+'. Return to the study screen to view the update.';
}
function bind(){
 const body=el('modalBody');if(!body)return;
 body.addEventListener('click',ev=>{
  const entry=ev.target.closest('#vpq-content-edit-entry');
  if(entry){ev.preventDefault();open();return}
  const btn=ev.target.closest('[data-vpq-content-ui]');
  if(!btn)return;
  const action=btn.dataset.vpqContentUi;
  if(action==='reset-image'){
   ev.preventDefault();
   const r=snapshot?.images?.find(x=>x.id===btn.dataset.photoId);
   if(!r)return;
   const input=[...body.querySelectorAll('[data-vpq-content-image]')].find(x=>x.dataset.vpqContentImage===r.id);
   const file=[...body.querySelectorAll('[data-vpq-content-file]')].find(x=>x.dataset.vpqContentFile===r.id);
   if(input){input.value=r.old;input.dispatchEvent(new Event('input',{bubbles:true}))}
   if(file)file.value='';
   return;
  }
  if(action==='back'){ev.preventDefault();back()}
  if(action==='publish'){
   ev.preventDefault();if(btn.disabled)return;btn.disabled=true;
   publish().catch(err=>{const status=el('vpq-content-status');if(status)status.textContent='Could not publish: '+err.message}).finally(()=>{if(btn.isConnected)btn.disabled=false});
  }
 });
 body.addEventListener('input',ev=>{
  const input=ev.target.closest('[data-vpq-content-image]');
  if(!input)return;
  const img=[...body.querySelectorAll('[data-vpq-photo-preview]')].find(i=>i.dataset.vpqPhotoPreview===input.dataset.vpqContentImage);
  if(img&&safeUrl(input.value.trim()))img.src=safeUrl(input.value.trim());
 });
 body.addEventListener('change',ev=>{
  const input=ev.target.closest('[data-vpq-content-file]');
  if(!input?.files?.[0])return;
  const file=input.files[0];
  if(!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>10*1024*1024){alert('Select a PNG/JPEG/WebP under 10 MB.');input.value='';return}
  const img=[...body.querySelectorAll('[data-vpq-photo-preview]')].find(i=>i.dataset.vpqPhotoPreview===input.dataset.vpqContentFile);
  if(img){const uri=URL.createObjectURL(file);img.onload=()=>URL.revokeObjectURL(uri);img.src=uri}
 });
 new MutationObserver(schedule).observe(body,{childList:true,subtree:true});
 const wrap=el('modalWrap');if(wrap)new MutationObserver(schedule).observe(wrap,{attributes:true,attributeFilter:['class']});
}
window.VPQ_IMAGING_CONTENT_STUDIO=Object.freeze({load,apply,open,ready:()=>loaded,audit:()=>({textEdits:Object.keys(manifest.text||{}).length,imageEdits:Object.keys(manifest.images||{}).length})});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind,{once:true});else bind();
load();
})();