/* Performance: keep lecture atlas content intact while removing its ~1 MB
   of data-only bundles from the page's critical script chain.
   On-demand opening begins loading immediately; idle fallback keeps every
   entry point compatible (including links outside the Necropsy room). */
(function(){
'use strict';
if(window.VPQ_NECROPSY_ATLAS_LOADER)return;
const paths=Array.from({length:6},(_,i)=>'necropsy-atlas-bundle-'+(i+1)+'.js?v='+(i===0?'20261205-ear-reference':i===4?'20261204-feline-heart':'20261201-atlas-bundle-v1'));
const base=new URL('.',document.currentScript?.src||document.baseURI);
let promise=null,complete=false;
const loaded=new Set();
const failed=new Set();
function inject(path){
 return new Promise(resolve=>{
  const script=document.createElement('script');
  script.src=new URL(path,base).href;
  script.async=false;
  script.onload=()=>{loaded.add(path);failed.delete(path);resolve()};
  script.onerror=()=>{script.remove();failed.add(path);console.warn('[Atlas] Bundle could not load:',path);resolve()};
  document.head.appendChild(script);
 });
}
function load(){
 if(promise)return promise;
 window.VPQ_ATLAS_BUNDLE_LOADING=true;
 promise=(async()=>{
  try{
   // Run in source order. Preserve every original lecture, card ID and photo.
   for(const path of paths){
    if(!loaded.has(path))await inject(path);
   }
  }finally{
   window.VPQ_ATLAS_BUNDLE_LOADING=false;
   window.VPQ_ATLAS_LAYER?.apply?.();
   complete=loaded.size===paths.length;
   if(complete)window.dispatchEvent(new Event('vpq-necropsy-atlas-ready'));
  }
  return complete;
 })().finally(()=>{if(!complete)promise=null});
 return promise;
}
function activeRoom(){return /^(necropsy|pathology)$/.test(document.getElementById('stage')?.dataset.room||'')}
function boot(){
 const stage=document.getElementById('stage');
 if(stage){
  const watch=new MutationObserver(()=>{if(activeRoom())load()});
  watch.observe(stage,{attributes:true,attributeFilter:['data-room']});
 }
 if(activeRoom())load();
 // Even direct shortcuts to the atlas, without a room transition, retain
 // full content once the browser has a chance to process noncritical work.
 if('requestIdleCallback' in window)window.requestIdleCallback(load,{timeout:10000});
 else setTimeout(load,4500);
}
document.addEventListener('click',event=>{
 const trigger=event.target.closest?.('[data-action],[data-room],[data-vpq-nav],[data-necro],[data-path],[data-cph-nav],button,a');
 if(!trigger)return;
 const tag=(trigger.textContent||'').slice(0,120);
 const action=Object.values(trigger.dataset||{}).join(' ');
 if(/necropsy|pathology|specimen|atlas/i.test(tag+' '+action))load();
},true);
window.VPQ_NECROPSY_ATLAS_LOADER={load,ready:()=>complete,failed:()=>Array.from(failed)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});
else boot();
})();