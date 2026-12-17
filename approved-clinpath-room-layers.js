/* Approved Advanced Clinical Pathology room: image and central island depth.
 * The room's existing station action handlers, cases, saved work and navigation
 * are reused. Images are placed above the regenerated legacy SVG scene.
 */
(function(){
'use strict';
if(window.VPQ_APPROVED_CLINPATH_ROOM)return;
const stage=document.getElementById('stage'),avatar=document.getElementById('avatarSprite'),pet=document.getElementById('petSprite');
if(!stage||!avatar)return;
const sourceRoot=document.currentScript?.src||document.baseURI;
const bg=new Image(),front=new Image();
const backgroundURL=new URL('clinical_pathology_approved_background.png',sourceRoot).href;
const foregroundURL=new URL('central_island_foreground.png',sourceRoot).href;
bg.decoding='async';front.decoding='async';
bg.alt='';front.alt='';bg.draggable=front.draggable=false;
bg.setAttribute('aria-hidden','true');front.setAttribute('aria-hidden','true');
bg.className='vpqApprovedClinpathBg';front.className='vpqApprovedClinpathTable';
const native={w:1672,h:941},island={left:450,right:1450,frontY:734};
let backgroundReady=false,foregroundReady=false,failed=false,lastHotspots=null;
let lastImageGeometry='';
bg.onload=()=>{backgroundReady=true;failed=false;stage.dataset.clinpathArtStatus='loaded';wake()};
bg.onerror=()=>{backgroundReady=false;failed=true;stage.dataset.clinpathArtStatus='fallback-legacy';wake()};
front.onload=()=>{foregroundReady=true;stage.dataset.clinpathTableStatus='loaded';wake()};
front.onerror=()=>{foregroundReady=false;stage.dataset.clinpathTableStatus='missing';wake()};
// Bind handlers before assigning src, including when the browser has cached art.
bg.src=backgroundURL;
front.src=foregroundURL;
const css=document.createElement('style');
css.id='vpq-approved-clinpath-style';
css.textContent=[
 '#stage[data-room="clinpath"]{height:auto!important;max-height:620px!important;min-height:0!important;aspect-ratio:1672/941!important;width:100%!important}',
 '#stage .vpqApprovedClinpathBg,#stage .vpqApprovedClinpathTable{position:absolute;pointer-events:none;object-fit:fill!important}',
 '#stage .vpqApprovedClinpathBg{z-index:6!important}',
 '#stage .vpqApprovedClinpathTable{z-index:12!important}',
 '#stage[data-room="clinpath"].vpqClinpathImageReady #scene .vpqSpecArt,#stage[data-room="clinpath"].vpqClinpathImageReady #scene .clinicArt{opacity:0!important}',
 '#stage[data-room="clinpath"].vpqClinpathImageReady #scene .roomdecor,#stage[data-room="clinpath"].vpqClinpathImageReady #scene .prop{display:none!important}',
 '#stage[data-room="clinpath"] #vpqSpecHits{z-index:16!important}',
 '#stage[data-room="clinpath"] #vpqSpecHits .vpqClinpathQuickLinks{display:none!important}',
 '#stage[data-room="clinpath"] #vpqSpecHits .vpqSpecHit>span{display:none!important}',
 '#stage[data-room="clinpath"] #vpqSpecHits .vpqSpecHit{border:1px solid transparent!important;background:transparent!important;box-shadow:none!important}',
 '#stage[data-room="clinpath"] #vpqSpecHits .vpqSpecHit:hover,#stage[data-room="clinpath"] #vpqSpecHits .vpqSpecHit:focus-visible{outline:2px solid #a995d0!important;background:#ffffff22!important}',
 '#stage[data-room="clinpath"] .vpqClinpathMapHotspot{position:absolute;z-index:17;pointer-events:auto;background:transparent;border:2px solid transparent;cursor:pointer;border-radius:12px;color:transparent;font-size:0}',
 '#stage[data-room="clinpath"] .vpqClinpathMapHotspot:hover,#stage[data-room="clinpath"] .vpqClinpathMapHotspot:focus-visible{border-color:#b892db;background:#f7eaff44;outline:2px solid #fff}',
 '#stage[data-room="clinpath"] #vpqSpecHits .vpqLearnShelfLink{display:none!important}'
].join('');
document.head.appendChild(css);
const mapBtn=document.createElement('button');mapBtn.className='vpqClinpathMapHotspot';mapBtn.type='button';mapBtn.textContent='Start Here (map)';mapBtn.title='Start Here · map of everything in Clinical Pathology';mapBtn.setAttribute('aria-label','Start Here: Clinical Pathology map');
const libraryBtn=document.createElement('button');libraryBtn.className='vpqClinpathMapHotspot';libraryBtn.type='button';libraryBtn.textContent='All lectures';libraryBtn.title='All lectures · every lecture opens its lesson in the exam unit';libraryBtn.setAttribute('aria-label','Open the list of all Clinical Pathology lectures');
mapBtn.addEventListener('click',()=>window.VPQ_CLINPATH_REFERENCE_HUB?.open?.());
/* Owner blueprint (2026-12-03): the old lecture pages merged into the exam units; this shelf sign now opens the one-list "All lectures". */
libraryBtn.addEventListener('click',()=>{const h=window.VPQ_CLINPATH_REFERENCE_HUB;if(h?.lectures)return h.lectures();window.VPQ_CLINPATH_GUIDED?.home?.()});
const shelfLinks=[['Case Files',[.029,.285,.12,.055],()=>window.VPQ_CLINPATH_REFERENCE_HUB?.openSection?.('apply')],['Atlas & Images',[.029,.34,.12,.055],()=>window.VPQ_CLINPATH_VISUAL_ATLAS?.menu?.()],['Study Guides',[.029,.395,.12,.055],()=>window.VPQ_CLINPATH_REFERENCE_HUB?.lectures?.()],['NAVLE Prep',[.029,.45,.12,.055],()=>window.VPQ_CLINPATH_MASTER?.home?.()]].map(([label,box,go])=>{const el=document.createElement('button');el.type='button';el.className='vpqClinpathMapHotspot';el.textContent=label;el.title=label;el.setAttribute('aria-label',label);el.addEventListener('click',go);return [el,box]});
function layout(){
 const r=stage.getBoundingClientRect();
 if(!r.width||!r.height)return null;
 const scale=Math.min(r.width/native.w,r.height/native.h);
 const w=native.w*scale,h=native.h*scale,x=(r.width-w)/2,y=(r.height-h)/2;
 const geometrySignature=[x,y,w,h].join(':');
 if(geometrySignature!==lastImageGeometry){
  for(const img of [bg,front])Object.assign(img.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
  lastImageGeometry=geometrySignature;
 }
 for(const [el,box] of [[mapBtn,[.052,.161,.135,.075]],[libraryBtn,[.029,.23,.12,.055]],...shelfLinks]){
  Object.assign(el.style,{left:(x+box[0]*w)+'px',top:(y+box[1]*h)+'px',width:(box[2]*w)+'px',height:(box[3]*h)+'px'});
 }
 const targets=stage.querySelector('#vpqSpecHits');
 if(targets&&(targets!==lastHotspots||targets.dataset.clinpathFit!==[w,h,x,y].join(':'))){
  Object.assign(targets.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px',right:'auto',bottom:'auto'});
  targets.dataset.clinpathFit=[w,h,x,y].join(':');
  lastHotspots=targets;
 }
 return {r,scale,x,y,w,h};
}
function point(sprite,g){
 if(!sprite||!g)return null;
 const r=sprite.getBoundingClientRect();
 return {x:(r.left+r.width/2-g.r.left-g.x)/g.scale,foot:(r.bottom-g.r.top-g.y)/g.scale};
}
function tick(){
 if(stage.dataset.room==='clinpath'&&backgroundReady&&!failed){
  stage.classList.add('vpqClinpathImageReady');
  if(!bg.isConnected)stage.appendChild(bg);
  if(foregroundReady&&!front.isConnected)stage.appendChild(front);
  if(!mapBtn.isConnected)stage.appendChild(mapBtn);
  if(!libraryBtn.isConnected)stage.appendChild(libraryBtn);
  for(const [el] of shelfLinks)if(!el.isConnected)stage.appendChild(el);
  const g=layout();
  if(g&&foregroundReady){
   const a=point(avatar,g),p=point(pet,g);
   const behind=q=>q&&q.x>island.left&&q.x<island.right&&q.foot<island.frontY;
   // Front table is visible at all times. Characters nearer the viewer
   // draw above it; characters in the rear aisle draw behind the table.
   avatar.style.setProperty('z-index',behind(a)?'11':'13','important');
   if(pet)pet.style.setProperty('z-index',behind(p)?'11':'13','important');
  }
 }else{
  bg.remove();front.remove();mapBtn.remove();libraryBtn.remove();for(const [el] of shelfLinks)el.remove();
  stage.classList.remove('vpqClinpathImageReady');
  avatar.style.removeProperty('z-index');pet?.style.removeProperty('z-index');
  lastHotspots=null;lastImageGeometry='';
 }
 // No idle polling outside the Clinical Pathology room.
 if(isActive())requestAnimationFrame(tick);
 else running=false;
}
function isActive(){return stage.dataset.room==='clinpath'}
let running=false;
function wake(){if(running||!isActive())return;running=true;requestAnimationFrame(tick)}
window.VPQ_APPROVED_CLINPATH_ROOM={version:'20261201-clinpath-immediate-art-v2',audit:()=>({
 room:stage.dataset.room,backgroundReady,foregroundReady,failed,backgroundVisible:bg.isConnected,
 referenceMapReady:typeof window.VPQ_CLINPATH_REFERENCE_HUB?.open==='function'
})};
// Room transitions are signaled by the stage attribute; scene rebuilds are also handled.
const roomWatch=new MutationObserver(wake);
roomWatch.observe(stage,{attributes:true,attributeFilter:['data-room'],childList:true});
if(isActive())wake();
})();