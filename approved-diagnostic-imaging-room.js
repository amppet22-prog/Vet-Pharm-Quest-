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
const background=document.createElement('img');
background.className='vpqImagingApprovedBackground';
background.src=new URL('diagnostic_imaging_room_background.png?v=20261130-imaging-direct-v2',document.currentScript?.src||document.baseURI).href;
background.alt='';background.draggable=false;background.setAttribute('aria-hidden','true');
background.addEventListener('load',()=>{stage.dataset.imagingArtStatus='loaded'});
background.addEventListener('error',()=>{stage.dataset.imagingArtStatus='failed'});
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
 '#stage[data-room="imaging"]{aspect-ratio:1828/860!important;height:auto!important;min-height:0!important;max-height:650px!important;width:100%!important}',
 '#stage[data-room="imaging"] .roomBanner,#stage[data-room="imaging"] .roomdecor{display:none!important}',
 '#stage[data-room="imaging"] .vpqImagingApprovedBackground{display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none;user-select:none;z-index:3}',
 '#stage[data-room="imaging"] #scene .vpqApprovedImagingArt{visibility:hidden!important}',
 '#stage[data-room="imaging"] #scene>.prop{opacity:0!important;pointer-events:none!important}',
 '#stage[data-room="imaging"] #scene .vpqApprovedImagingArt{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none;user-select:none;z-index:1}',
 '#stage[data-room="imaging"] #vpq25Hotspots{opacity:0!important;pointer-events:none!important}',
 '#stage[data-room="imaging"] #vpq25Hotspots .vpq25Hit{pointer-events:none!important}',
 '#stage[data-room="imaging"] .vpqImagingHotspotLayer{position:absolute;inset:0;z-index:12;pointer-events:none}',
 '#stage[data-room="imaging"] .vpqImagingHotspot{position:absolute;display:block;pointer-events:auto;cursor:pointer;background:transparent;border:2px solid transparent;border-radius:10px;padding:0;color:transparent;font-size:0;outline-offset:0}',
 '#stage[data-room="imaging"] .vpqImagingHotspot:hover{border-color:#f3d184aa;background:#ffe9aa18;box-shadow:inset 0 0 20px #ffefa62d}',
 '#stage[data-room="imaging"] .vpqImagingHotspot:focus-visible{outline:2px solid #e7b648;border-color:#fff6cc;background:#ffe8a82e}',
 '#stage[data-room="imaging"] .vpqImgLabel{position:absolute;left:50%;bottom:3px;transform:translateX(-50%);padding:4px 9px;background:#fff5d9e8;border:1.5px solid #e8c16c;border-radius:13px;color:#6d5229;font:800 clamp(10px,1.15vw,13px)/1.15 Arial,sans-serif;white-space:nowrap;box-shadow:0 0 8px #ffe3a878,0 1px 4px #80613230;pointer-events:none;max-width:95%;overflow:hidden;text-overflow:ellipsis}',
 '#stage[data-room="imaging"] .vpqImagingHotspot:hover .vpqImgLabel,#stage[data-room="imaging"] .vpqImagingHotspot:focus-visible .vpqImgLabel{background:#fff0be;box-shadow:0 0 14px #ffd36bcc}',
 '#stage[data-room="imaging"] .vpqImagingHelp{position:absolute;pointer-events:auto;display:flex;align-items:center;justify-content:center;min-width:23px;min-height:23px;width:clamp(22px,2.5vw,29px);height:clamp(22px,2.5vw,29px);border-radius:50%;padding:0;border:1.5px solid #e5bd65;background:#fff6dc;color:#72542c;font:bold 14px Arial,sans-serif;box-shadow:0 0 8px #ffe19ca8;cursor:pointer;z-index:3}',
 '#stage[data-room="imaging"] .vpqImagingHelp:hover,#stage[data-room="imaging"] .vpqImagingHelp:focus-visible{background:#ffe8ae;outline:2px solid #f9d787}',
 '#stage[data-room="imaging"] .vpqImgHelpNote{position:absolute;right:0;bottom:calc(100% + 5px);width:max-content;max-width:min(240px,60vw);padding:7px 9px;border-radius:9px;background:#fffaf0;color:#584323;border:1px solid #d9b66e;font:600 12px/1.3 Arial,sans-serif;box-shadow:0 3px 12px #55442a36;text-align:left;white-space:normal;pointer-events:none}',
 '#stage[data-room="imaging"] .vpqImagingHotspot[data-id^="mod-"]{border-radius:9px}',
 '#stage[data-room="imaging"] .vpqImagingHotspot[data-id^="mod-"] .vpqImgLabel{display:none}',
 '#stage[data-room="imaging"] .vpqImagingHotspot[data-id="control"] .vpqImgLabel{display:none}',
 '#stage[data-room="imaging"] .vpqImagingHotspot[data-id="position"] .vpqImgLabel{bottom:2px}',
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
// Small labels align with the equipment rather than floating over characters.
const displayNames={xray:'X-ray',position:'Positioning aids',ultrasound:'Ultrasound',ct:'CT',reading:'Reading desk',alara:'ALARA'};
const helpData=[
 ['xray',345,659,'X-ray table: open radiography lessons and practice.'],
 ['position',706,492,'Positioning aids: wedges, troughs and safe acquisition technique.'],
 ['ultrasound',943,632,'Ultrasound: probe orientation, artifacts and sonography practice.'],
 ['ct',1215,600,'CT scanner: cross-sectional imaging, planes and windows.'],
 ['reading',1652,600,'Reading desk: describe findings, interpret images and report.'],
 ['alara',119,256,'ALARA: radiation safety and appropriate positioning.'],
 ['modality',566,120,'Choose Rads, Ultrasound, CT or MRI from the modality icons.']
];
for(const [id,label,x,y,w,h,kind,idx] of hotspots){
 const button=document.createElement('button');
 button.type='button';button.className='vpqImagingHotspot';button.dataset.id=id;
 button.setAttribute('aria-label',label);button.title=label;
 Object.assign(button.style,{left:(100*x/W)+'%',top:(100*y/H)+'%',width:(100*w/W)+'%',height:(100*h/H)+'%'});
 if(displayNames[id]){
   const caption=document.createElement('span');
   caption.className='vpqImgLabel';caption.textContent=displayNames[id];
   button.appendChild(caption);
 }
 button.addEventListener('click',()=>trigger(kind,idx));
 layer.appendChild(button);
}
for(const [id,x,y,description] of helpData){
 const help=document.createElement('button');
 help.type='button';help.className='vpqImagingHelp';
 help.dataset.station=id;
 help.setAttribute('aria-label','Help: '+description);help.setAttribute('aria-expanded','false');
 help.title=description;help.textContent='?';
 Object.assign(help.style,{left:(100*x/W)+'%',top:(100*y/H)+'%'});
 const note=document.createElement('span');note.className='vpqImgHelpNote';note.textContent=description;
 note.hidden=true;help.appendChild(note);
 const setOpen=(value)=>{note.hidden=!value;help.setAttribute('aria-expanded',String(value));};
 help.addEventListener('click',event=>{
   event.stopPropagation();
   const opened=help.getAttribute('aria-expanded')==='true';
   layer.querySelectorAll('.vpqImagingHelp[aria-expanded="true"]').forEach(el=>{
      el.setAttribute('aria-expanded','false');
      const n=el.querySelector('.vpqImgHelpNote');if(n)n.hidden=true;
   });
   setOpen(!opened);
 });
 help.addEventListener('blur',()=>setOpen(false));
 layer.appendChild(help);
}
function sync(){
 const active=stage.dataset.room==='imaging';
 if(active){
  if(!background.isConnected)stage.appendChild(background);
  if(!layer.isConnected)stage.appendChild(layer);
  if(!background.complete)stage.dataset.imagingArtStatus='loading';
 }else{
  if(layer.isConnected)layer.remove();
  if(background.isConnected)background.remove();
 }
}
const watcher=new MutationObserver(()=>sync());
watcher.observe(stage,{attributes:true,attributeFilter:['data-room']});
watcher.observe(scene,{childList:true});
window.VPQ_IMAGING_APPROVED_ROOM=Object.freeze({version:'1.2',hotspots:hotspots.map(x=>x[0]),audit:()=>({room:stage.dataset.room,artReady:background.complete&&background.naturalWidth>0,buttons:layer.children.length})});
sync();
})();