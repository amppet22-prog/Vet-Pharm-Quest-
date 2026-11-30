/* Approved Diagnostic Imaging artwork — image-only background with independent
 * clickable equipment hotspots. Existing imaging lessons and E interactions remain.
 * Uses the uploaded 1828x860 background and hotspot coordinates.
 */
(function(){
'use strict';
if(window.VPQ_IMAGING_APPROVED_ROOM) return;
const stage=document.getElementById('stage');
const scene=document.getElementById('scene');
if(!stage||!scene) return;
const W=1828,H=860;
const hotspots=[
 ['xray','X-ray Table',178,240,391,454,'prop',0],
 ['position','Positioning Aids',529,271,208,415,'quality'],
 ['ultrasound','Ultrasound',764,281,205,401,'prop',1],
 ['ct','CT Scanner',995,250,318,465,'prop',2],
 ['control','Shielded Control Area',1300,243,455,165,'reading'],
 ['reading','Reading Desk',1361,408,249,242,'prop',4],
 ['alara','Radiation Safety / ALARA',32,166,117,381,'quality'],
 ['mod-rads','Radiography modality',198,129,94,93,'prop',0],
 ['mod-us','Ultrasound modality',293,129,94,93,'prop',1],
 ['mod-ct','CT modality',388,129,94,93,'prop',2],
 ['mod-mri','MRI modality',483,129,94,93,'prop',3]
];
const style=document.createElement('style');style.id='vpqApprovedImagingStyle';
style.textContent=[
 '#stage[data-room="imaging"] .roomBanner,#stage[data-room="imaging"] .roomdecor{display:none!important}',
 '#stage[data-room="imaging"] #scene>.prop{opacity:0!important;pointer-events:none!important}',
 '#stage[data-room="imaging"] #scene .vpqApprovedImagingArt{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none;user-select:none;z-index:1}',
 '#stage[data-room="imaging"] #scene .vpqImagingHotspotLayer{position:absolute;inset:0;z-index:7;pointer-events:none}',
 '#stage[data-room="imaging"] .vpqImagingHotspot{position:absolute;display:block;pointer-events:auto;cursor:pointer;background:transparent;border:2px solid transparent;border-radius:10px;padding:0;color:transparent;font-size:0;outline-offset:0}',
 '#stage[data-room="imaging"] .vpqImagingHotspot:hover{border-color:#b19ad6;background:#ece3ff1a}',
 '#stage[data-room="imaging"] .vpqImagingHotspot:focus-visible{outline:3px solid #794ca7;border-color:white;background:#ffffff25}',
 '#stage[data-room="imaging"] .vpqImagingHotspot[data-id^="mod-"]{border-radius:9px}',
 '@media(prefers-reduced-motion:reduce){#stage[data-room="imaging"] .vpqImagingHotspot{transition:none}}'
].join('');
document.head.appendChild(style);
const layer=document.createElement('div');layer.className='vpqImagingHotspotLayer';
layer.setAttribute('aria-label','Diagnostic imaging stations');
const trigger=(kind,idx)=>{
 const suite=window.VPQ_IMAGING_SUITE;
 if(kind==='quality')return suite?.qualityMenu?.();
 if(kind==='reading')return suite?.readingHome?.();
 if(kind==='prop'){
  const p=scene.querySelector('.prop[data-prop="'+idx+'"]');
  if(p)return p.click();
  // Fallback if the visual props are temporarily rebuilt by the room engine.
  if(idx===0)return suite?.xrayHome?.();
  if(idx===1)return suite?.station?.('ultrasound');
  if(idx===2)return suite?.station?.('ct');
  if(idx===3)return window.VPQ_IMAGING_EXAM1?.open?.('mri')||suite?.home?.();
  if(idx===4)return suite?.readingHome?.();
 }
};
for(const [id,label,x,y,w,h,kind,idx] of hotspots){
 const button=document.createElement('button');
 button.type='button';button.className='vpqImagingHotspot';button.dataset.id=id;
 button.setAttribute('aria-label',label);button.title=label;
 Object.assign(button.style,{left:(100*x/W)+'%',top:(100*y/H)+'%',width:(100*w/W)+'%',height:(100*h/H)+'%'});
 button.addEventListener('click',()=>trigger(kind,idx));
 layer.appendChild(button);
}
function sync(){
 const active=stage.dataset.room==='imaging';
 if(active){
  if(!layer.isConnected)scene.appendChild(layer);
  const img=scene.querySelector('.vpqApprovedImagingArt');
  if(img&&!img.complete)stage.dataset.imagingArtStatus='loading';
 }else if(layer.isConnected)layer.remove();
}
const watcher=new MutationObserver(()=>sync());
watcher.observe(stage,{attributes:true,attributeFilter:['data-room']});
watcher.observe(scene,{childList:true});
window.VPQ_IMAGING_APPROVED_ROOM=Object.freeze({version:'1.0',hotspots:hotspots.map(x=>x[0]),audit:()=>({room:stage.dataset.room,artReady:!!scene.querySelector('.vpqApprovedImagingArt'),buttons:layer.children.length})});
sync();
})();