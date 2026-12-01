/* Safety bridge for older/overridden Clinical Pathology Reference Map views.
   Add one Master Study entry only when the map is visible and lacks it. */
(function(){
'use strict';
function ensure(){
 const body=document.getElementById('modalBody');if(!body)return;
 const text=body.textContent||'';
 if(!text.includes('Where should I go?')||!text.includes('Identify-It Lab')||!text.includes('Full Diagnostic Rounds'))return;
 if(body.querySelector('[data-cph-nav="master"],[data-cpm-bridge]'))return;
 const first=body.querySelector('[data-cph-nav="idlab"]');if(!first)return;
 const grid=first.parentElement;
 if(!grid)return;
 const box=document.createElement('div');
 box.setAttribute('data-cpm-bridge-panel','1');
 box.style.cssText='padding:13px 16px;margin:12px 0 15px;background:#eef5ff;border:2px solid #9bb6df;border-radius:14px;color:#234672';
 const heading=document.createElement('strong');heading.textContent='🧠 Master Study · Questions & Flashcards';heading.style.cssText='display:block;font-size:17px;margin-bottom:6px';
 const info=document.createElement('p');info.textContent='Shuffled Clinical Pathology practice · Flashcards or multiple choice · Redo / Almost Got It / Got It · Star · Edit · Photos';info.style.cssText='font-size:13px;line-height:1.5;margin:0 0 10px';
 const button=document.createElement('button');button.type='button';button.textContent='🎲 Open Master Study';button.setAttribute('data-cpm-bridge','1');button.style.cssText='background:#547fd4;color:#fff;border:2px solid #547fd4;border-radius:11px;padding:10px 14px;font-weight:900';
 box.append(heading,info,button);grid.parentNode.insertBefore(box,grid);
}
document.addEventListener('click',function(event){
 const button=event.target.closest('[data-cpm-bridge]');if(!button)return;
 event.preventDefault();event.stopPropagation();
 if(window.VPQ_CLINPATH_MASTER&&typeof window.VPQ_CLINPATH_MASTER.home==='function')window.VPQ_CLINPATH_MASTER.home();
 else {
  const body=document.getElementById('modalBody');
  if(body)body.insertAdjacentHTML('afterbegin','<p role="alert" style="padding:12px;border:2px solid #e5b4a4;border-radius:12px;background:#fff5ee">Master Study could not load. Please refresh the page and try again.</p>');
 }
},true);
function boot(){
 const body=document.getElementById('modalBody');if(!body)return;
 const observer=new MutationObserver(ensure);observer.observe(body,{childList:true,subtree:false});ensure();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
