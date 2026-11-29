/* Vet Pharm Quest — lecture-slide guard.
 * Rule from the owner: never show a whole lecture slide. Only the photos taken from a slide may be shown, and the
 * slide's information appears as text. Whole-slide renders were removed from the repo; slide-photo-map.json maps each
 * old slide path to the photos cut from it (…/_photos/…) and the slide's text (OCR, may contain small errors).
 * This script swaps any <img> pointing at an old slide for that photos + text panel, in every unit, wherever it appears.
 */
(function(){'use strict';
let MAP=null;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CAND=/\/(_keys|_answer-keys|_guide|lec|case|notes|lecture)\//;
function keyOf(src){if(!src)return null;try{src=decodeURIComponent(src)}catch(e){}
 const m=src.match(/(?:\/main\/|^\.?\/?)((?:pathology|radiology)-course-photos\/[^?#]+)/);return m&&CAND.test(m[1])&&!/\/_photos\//.test(m[1])?m[1]:null}
function prefixOf(src,key){const i=src.indexOf(key);return i>=0?src.slice(0,i):''}
function panel(img,key,info){const pre=prefixOf(img.getAttribute('src')||'',key);
 const ph=(info.photos||[]).map(p=>'<a href="'+E(pre+p)+'" target="_blank" rel="noopener"><img loading="lazy" src="'+E(pre+p)+'" alt="Photo from lecture" style="display:block;width:100%;border-radius:8px;background:#f1eef6"></a>').join('');
 const d=document.createElement('div');d.className='vpq-slide-swap';d.setAttribute('data-vpq-slide',key);
 d.style.cssText='border:1px solid #dacfe8;border-radius:12px;background:#fff;padding:8px 10px;margin:6px 0;text-align:left;font-size:13px;line-height:1.5;color:#344f78';
 d.innerHTML=(ph?'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:8px">'+ph+'</div>':'')+
  (info.text?'<details'+(ph?'':' open')+' style="margin-top:6px"><summary style="cursor:pointer;font-weight:800;color:#5d4a86;font-size:12px">📄 Lecture info (text from the slide)</summary><p style="margin:6px 0 0;font-size:12.5px;white-space:normal">'+E(info.text)+'</p><p style="margin:4px 0 0;font-size:10.5px;color:#8a95a8">Read automatically from the slide — small typos possible. Whole slides are not shown.</p></details>':'')+
  (!ph&&!info.text?'<p style="margin:0;color:#8a95a8">Lecture slide not shown (photos only rule).</p>':'');
 return d}
let loading=false;const waiting=new Set();
function load(){if(loading)return;loading=true;fetch('slide-photo-map.json?v=20261129',{cache:'no-cache'}).then(r=>r.json()).then(j=>{MAP=j;waiting.forEach(swap);waiting.clear()}).catch(()=>{MAP={}})}
function swap(img){if(img.dataset.vpqSlideDone)return;const key=keyOf(img.getAttribute('src'));if(!key)return;
 if(!MAP){img.style.visibility='hidden';waiting.add(img);load();return}
 const info=MAP[key];img.style.visibility='';if(!info)return;
 img.dataset.vpqSlideDone='1';let target=img;const a=img.closest('a');if(a&&a.querySelectorAll('img').length===1)target=a;
 try{target.replaceWith(panel(img,key,info))}catch(e){}}
function scan(root){if(!root||!root.querySelectorAll)return;if(root.tagName==='IMG')swap(root);root.querySelectorAll('img').forEach(swap)}
function start(){const obs=new MutationObserver(ms=>{for(const m of ms){if(m.type==='attributes'&&m.target.tagName==='IMG'){delete m.target.dataset.vpqSlideDone;swap(m.target)}m.addedNodes&&m.addedNodes.forEach(n=>{if(n.nodeType===1)scan(n)})}});
 obs.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
 scan(document.body)}
window.VPQ_SLIDE_GUARD={scan:()=>scan(document.body),has:k=>!!(MAP&&MAP[k])};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
