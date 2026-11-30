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
const source='pharmacy_approved_background.png';
const overlay='center_supply_table_foreground.png';
const art={width:1447,height:1087};
const table={left:405,top:654,width:590,height:311,depthY:875};
let loaded=false,failed=false,foregroundReady=false;
const style=document.createElement('style');
style.id='vpqPharmacyStableBackgroundStyles';
style.textContent=[
 '#stage[data-room="pharmacy"]{width:100%!important;max-width:720px!important;height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:1447/1087!important;margin-inline:auto!important}',
 '#stage[data-room="pharmacy"].vpqPharmacyImageReady{background-image:url("'+source+'")!important;background-repeat:no-repeat!important;background-size:100% 100%!important;background-position:center!important}',
 // Do not hide the original SVG until background loading succeeds.
 '#stage[data-room="pharmacy"].vpqPharmacyImageReady #scene .vpqPharmNutritionArt{opacity:0!important}',
 '#stage[data-room="pharmacy"].vpqPharmacyImageReady .floor,#stage[data-room="pharmacy"].vpqPharmacyImageReady .walls{display:none!important}',
 '#stage[data-room="pharmacy"].vpqPharmacyImageReady:after{display:none!important}',
 '#stage[data-room="pharmacy"].vpqPharmacyImageReady #scene .roomdecor,#stage[data-room="pharmacy"].vpqPharmacyImageReady #scene .prop{display:none!important}',
 '#stage[data-room="pharmacy"] #vpqPNHotspots{z-index:16!important}',
 '#stage[data-room="pharmacy"] #avatarSprite{z-index:11!important}',
 '#stage[data-room="pharmacy"] #petSprite{z-index:8!important}',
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
const bgPreload=new Image();
bgPreload.onload=function(){
 loaded=true;
 if(bgPreload.naturalWidth&&bgPreload.naturalHeight){
  art.width=bgPreload.naturalWidth;
  art.height=bgPreload.naturalHeight;
  // Base artwork is expected at 1447 x 1087; keep masks calibrated to that canvas.
  style.textContent+= '\n#stage[data-room="pharmacy"]{aspect-ratio:'+art.width+'/'+art.height+'!important}';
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
function tick(){
 const isRoom=stage.dataset.room==='pharmacy';
 if(isRoom&&loaded&&!failed){
  stage.classList.add('vpqPharmacyImageReady');
  if(!fg.isConnected)stage.appendChild(fg);
  const stageRect=stage.getBoundingClientRect();
  const a=avatar.getBoundingClientRect();
  if(stageRect.width&&stageRect.height){
   const sx=stageRect.width/1447,sy=stageRect.height/1087;
   Object.assign(fg.style,{
    left:table.left*sx+'px',top:table.top*sy+'px',
    width:table.width*sx+'px',height:table.height*sy+'px'
   });
   const foot=(a.bottom-stageRect.top)/sy;
   const center=(a.left+a.width/2-stageRect.left)/sx;
   fg.style.visibility=(foregroundReady&&foot<table.depthY&&center>table.left-85&&center<table.left+table.width+85)?'visible':'hidden';
  }
 }else{
  fg.remove();
 }
 requestAnimationFrame(tick);
}
window.VPQ_APPROVED_PHARMACY_LAYERS={
 version:'20261130-pharmacy-stable-v5',
 audit:()=>({room:stage.dataset.room,loaded,failed,overlayLoaded:foregroundReady,status:stage.dataset.pharmacyLayerStatus,visible:stage.classList.contains('vpqPharmacyImageReady')})
};
tick();
})();