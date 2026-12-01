/* Stable Pharmacy & Nutrition artwork. Background is attached to the stage,
   NOT dynamically inserted into #scene, which is rebuilt on room transitions.
   Keep the prior SVG scenery until the approved image has actually loaded.
   No changes to activity handlers, save data, movement controls or other rooms.
*/
(function(){
'use strict';
if(window.VPQ_APPROVED_PHARMACY_LAYERS)return;
const stage=document.getElementById('stage');
const avatar=document.getElementById('avatarSprite');
if(!stage||!avatar)return;
const source=new URL('pharmacy_approved_background.png',document.currentScript?.src||document.baseURI).href;
const overlay=new URL('center_supply_table_foreground.png',document.currentScript?.src||document.baseURI).href;
const art={width:1447,height:1087};
const table={left:405,top:654,width:590,height:311,depthY:875};
let loaded=false,failed=false,foregroundReady=false;
const style=document.createElement('style');
style.id='vpqPharmacyStableBackgroundStyles';
style.textContent=[
 '#stage[data-room="pharmacy"]{width:100%!important;max-width:960px!important;height:auto!important;min-height:0!important;max-height:600px!important;aspect-ratio:8/5!important;margin-inline:auto!important}',
 '#stage[data-room="pharmacy"].vpqPharmacyImageReady{background-color:#f4edf7!important}',
 '#stage .vpqPharmacyApprovedImage{position:absolute;pointer-events:none;z-index:6!important;object-fit:fill!important}',
 // Do not hide the original SVG until background loading succeeds.
 '#stage[data-room="pharmacy"].vpqPharmacyImageReady #scene .vpqPharmNutritionArt{opacity:0!important}',
 '#stage[data-room="pharmacy"].vpqPharmacyImageReady .floor,#stage[data-room="pharmacy"].vpqPharmacyImageReady .walls{display:none!important}',
 '#stage[data-room="pharmacy"].vpqPharmacyImageReady:after{display:none!important}',
 '#stage[data-room="pharmacy"].vpqPharmacyImageReady #scene .roomdecor,#stage[data-room="pharmacy"].vpqPharmacyImageReady #scene .prop{display:none!important}',
 '#stage[data-room="pharmacy"] #vpqPNHotspots{z-index:16!important}',
 '#stage .vpqPharmacyStableTable{position:absolute;pointer-events:none;z-index:12;object-fit:fill}',
 '#stage[data-room="pharmacy"] .vpqPNDrugs{left:15.5%;top:22.7%;width:18.6%;height:31%}',
 '#stage[data-room="pharmacy"] .vpqPNFood{left:42.7%;top:21%;width:29.4%;height:35%}',
 '#stage[data-room="pharmacy"] .vpqPNTox{left:72.8%;top:21.7%;width:10.9%;height:29%}',
 '#stage[data-room="pharmacy"] .vpqPNLab{left:85%;top:86%;width:13%;height:10%}',
 '#stage[data-room="pharmacy"] .vpqPNLab span{left:0;right:auto;transform:none}',
 '#stage[data-room="pharmacy"] .vpqPNHelpDrugs{left:31%;top:20%}',
 '#stage[data-room="pharmacy"] .vpqPNHelpFood{left:70%;top:19%}',
 '#stage[data-room="pharmacy"] .vpqPNHelpTox{left:82%;top:21%}',
 '#stage[data-room="pharmacy"] .vpqPNHelpLab{left:94%;top:85%}',
 '#stage[data-room="pharmacy"] .vpqPNVersion{display:none!important}',
 '#stage[data-room="pharmacy"] .vpqPNStudyLink{left:2%;top:88%;width:14%}'
].join('');
document.head.appendChild(style);
// This <img> lives ABOVE the legacy scene, so scene re-renders and
// stage background CSS cannot make the old turtle room cover the approved art.
const bgPreload=new Image();
bgPreload.className='vpqPharmacyApprovedImage';
bgPreload.alt='';
bgPreload.draggable=false;
bgPreload.setAttribute('aria-hidden','true');
bgPreload.onload=function(){
 loaded=true;failed=false;
 if(bgPreload.naturalWidth&&bgPreload.naturalHeight){
  art.width=bgPreload.naturalWidth;
  art.height=bgPreload.naturalHeight;
  // Preserve the compact 8:5 viewport; fit the 4:3 artwork inside it without distortion.
 }
 stage.classList.add('vpqPharmacyImageReady');
 stage.dataset.pharmacyLayerStatus='loaded';
};
bgPreload.onerror=function(){
 failed=true;
 stage.classList.remove('vpqPharmacyImageReady');
 stage.dataset.pharmacyLayerStatus='fallback-vector';
};
bgPreload.src=source;
const fg=new Image();
fg.className='vpqPharmacyStableTable';
fg.draggable=false;
fg.alt='';
fg.setAttribute('aria-hidden','true');
fg.onload=function(){foregroundReady=true};
fg.onerror=function(){foregroundReady=false;stage.dataset.pharmacyOverlayStatus='missing'};
fg.src=overlay;
const pet=document.getElementById('petSprite');
let lastHotspot=null,lastGeometry='';
function fitArtwork(rect){
 const width=rect.width,height=rect.height;
 const scale=Math.min(width/art.width,height/art.height);
 const imgW=art.width*scale,imgH=art.height*scale;
 const left=(width-imgW)/2,top=(height-imgH)/2;
 return {scale,imgW,imgH,left,top};
}
function spriteFoot(sprite,stageRect,geo){
 if(!sprite)return null;
 const box=sprite.getBoundingClientRect();
 if(!box.width||!box.height)return null;
 return {
  foot:(box.bottom-stageRect.top-geo.top)/geo.scale,
  center:(box.left+box.width/2-stageRect.left-geo.left)/geo.scale
 };
}
function tick(){
 const isRoom=stage.dataset.room==='pharmacy';
 if(isRoom&&loaded&&!failed){
  stage.classList.add('vpqPharmacyImageReady');
  if(!bgPreload.isConnected)stage.appendChild(bgPreload);
  if(!fg.isConnected)stage.appendChild(fg);
  const rect=stage.getBoundingClientRect();
  if(rect.width&&rect.height){
   const g=fitArtwork(rect);
   // Keep the visible approved artwork, foreground and targets in one frame.
   Object.assign(bgPreload.style,{
    left:g.left+'px',top:g.top+'px',width:g.imgW+'px',height:g.imgH+'px'
   });
   // All layers and clickable shelf positions use the same fitted image rect.
   const tableGeometry={
    left:g.left+(table.left/1447*art.width)*g.scale,
    top:g.top+(table.top/1087*art.height)*g.scale,
    width:(table.width/1447*art.width)*g.scale,
    height:(table.height/1087*art.height)*g.scale
   };
   const signature=[rect.width,rect.height,art.width,art.height].join('/');
   if(signature!==lastGeometry){
    Object.assign(fg.style,{
     left:tableGeometry.left+'px',top:tableGeometry.top+'px',
     width:tableGeometry.width+'px',height:tableGeometry.height+'px'
    });
    lastGeometry=signature;
   }
   const hotspots=stage.querySelector('#vpqPNHotspots');
   if(hotspots && (hotspots!==lastHotspot || hotspots.dataset.fitSignature!==signature)){
    Object.assign(hotspots.style,{
     left:g.left+'px',top:g.top+'px',width:g.imgW+'px',height:g.imgH+'px',
     right:'auto',bottom:'auto'
    });
    hotspots.dataset.fitSignature=signature;
    lastHotspot=hotspots;
   }
   const av=spriteFoot(avatar,rect,g),comp=spriteFoot(pet,rect,g);
   const behind=(p)=>!!p&&p.foot<table.depthY&&p.center>table.left-85&&p.center<table.left+table.width+85;
   // Keep the table drawn at all depths; order each character independently.
   fg.style.visibility=foregroundReady?'visible':'hidden';
   avatar.style.setProperty('z-index',behind(av)?'11':'13','important');
   if(pet)pet.style.setProperty('z-index',behind(comp)?'11':'13','important');
  }
 }else{
  bgPreload.remove();fg.remove();
  stage.classList.remove('vpqPharmacyImageReady');
  lastGeometry='';lastHotspot=null;
  avatar.style.removeProperty('z-index');
  pet?.style.removeProperty('z-index');
 }
 // Avoid background timers when the pharmacy is not visible.
 if(isActive())requestAnimationFrame(tick);
 else running=false;
}
function isActive(){return stage.dataset.room==='pharmacy'}
let running=false;
function wake(){if(running||!isActive())return;running=true;requestAnimationFrame(tick)}
window.VPQ_APPROVED_PHARMACY_LAYERS={
 version:'20261130-pharmacy-top-image-v7',
 audit:()=>({room:stage.dataset.room,loaded,failed,overlayLoaded:foregroundReady,status:stage.dataset.pharmacyLayerStatus,visible:bgPreload.isConnected&&loaded,sourceUrl:source,imageWidth:bgPreload.naturalWidth,imageHeight:bgPreload.naturalHeight})
};
// Room transitions are signaled by the stage attribute; scene rebuilds are also handled.
const roomWatch=new MutationObserver(wake);
roomWatch.observe(stage,{attributes:true,attributeFilter:['data-room'],childList:true});
if(isActive())wake();
})();