/* Vet Pharm Quest: surgery + treatment room approved 2.5D room art.
 * No gameplay data, action handlers, reward logic, or saves are replaced.
 * Foreground masks use existing approved background assets already in repository.
 */
(function(){
'use strict';
if(window.VPQ_APPROVED_CLINICAL_ROOMS)return;
const configs={
 surgery:{
  image:'surgery_suite_background.png',width:1672,height:941,
  masks:[
   {id:'prep-table',box:[15,575,330,307],footY:675},
   {id:'wrap-table',box:[1074,602,490,233],footY:710}
  ]
 },
 treatment:{
  image:'treatment_ward_background.png',width:1671,height:941,
  masks:[
   {id:'left-table',box:[48,595,379,240],footY:681},
   {id:'right-table',box:[1172,588,409,252],footY:686},
   {id:'center-cart',box:[633,544,334,229],footY:594},
   {id:'left-stool',box:[364,668,123,151],footY:713},
   {id:'right-stool',box:[1129,664,134,159],footY:715},
   {id:'iv-stand',box:[511,375,111,280],footY:445}
  ]
 }
};
const stage=document.getElementById('stage');
const scene=document.getElementById('scene');
const avatar=document.getElementById('avatarSprite');
if(!stage||!scene||!avatar)return;
const style=document.createElement('style');
style.id='vpqApprovedClinicalLayersCss';
style.textContent=[
 '#stage[data-room="surgery"] #scene .clinicArt,#stage[data-room="surgery"] #scene .vpqSpecArt,#stage[data-room="surgery"] #scene .vpqWalkArt,',
 '#stage[data-room="treatment"] #scene .clinicArt,#stage[data-room="treatment"] #scene .vpqWalkArt{opacity:0!important}',
 '#stage[data-room="surgery"] .floor,#stage[data-room="treatment"] .floor,#stage[data-room="surgery"] .walls,#stage[data-room="treatment"] .walls{display:none!important}',
 '#stage[data-room="surgery"]:after,#stage[data-room="treatment"]:after{display:none!important}',
 '#stage[data-room="surgery"] #scene .roomdecor,#stage[data-room="treatment"] #scene .roomdecor,',
 '#stage[data-room="surgery"] #scene .roomBanner,#stage[data-room="treatment"] #scene .roomBanner{display:none!important}',
 '#stage[data-room="surgery"] #scene .prop,#stage[data-room="treatment"] #scene .prop{opacity:0!important;pointer-events:auto!important}',
 '#stage .vpqClinicalApprovedBg{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none;z-index:2}',
 '#stage .vpqClinicalOccluder{position:absolute;inset:0;width:100%;height:100%;background-repeat:no-repeat;background-size:100% 100%;pointer-events:none;z-index:12;will-change:opacity}',
 '#stage[data-room="surgery"] #avatarSprite,#stage[data-room="treatment"] #avatarSprite{z-index:11!important}',
 '#stage[data-room="surgery"] #petSprite,#stage[data-room="treatment"] #petSprite{z-index:8!important}',
 '#stage[data-room="surgery"] #vpq25Hotspots,#stage[data-room="treatment"] #vpq25Hotspots{z-index:16!important}',
 '#stage[data-room="surgery"] #scene .prop:focus-visible,#stage[data-room="treatment"] #scene .prop:focus-visible{outline:3px solid #e3b361!important;opacity:.35!important}'
].join('');
document.head.appendChild(style);
let room=null, layers=[],currentBg=null,lastStamp='';
function boundsClip(c,b){
 const [x,y,w,h]=b;
 // Tight rectangular sprite-mask from the source illustration; not a movable cutout.
 return 'inset('+((y/c.height)*100).toFixed(3)+'% '+((1-(x+w)/c.width)*100).toFixed(3)+'% '+((1-(y+h)/c.height)*100).toFixed(3)+'% '+((x/c.width)*100).toFixed(3)+'%)';
}
function remove(){for(const element of layers)element.remove();layers=[];currentBg?.remove();currentBg=null;}
function setup(){
 const name=stage.dataset.room||'';
 const c=configs[name];
 if(!c){if(room!==name){remove();room=name;}return}
 // renderRoom recreates #scene on every room entry; reattach when background is replaced.
 const existing=scene.querySelector('.vpqClinicalApprovedBg');
 if(room===name&&existing&&currentBg===existing&&layers.every(x=>x.isConnected))return;
 remove();room=name;
 const bg=document.createElement('img');bg.className='vpqClinicalApprovedBg';
 bg.src=c.image;bg.alt='';bg.draggable=false;bg.setAttribute('aria-hidden','true');
 bg.addEventListener('error',()=>{stage.dataset.clinicalArtStatus='missing';bg.style.display='none';for(const layer of layers)layer.style.display='none';const original=scene.querySelector('.clinicArt,.vpqSpecArt,.vpqWalkArt');if(original)original.style.setProperty('opacity','1','important')},{once:true});
 bg.addEventListener('load',()=>stage.dataset.clinicalArtStatus='loaded',{once:true});
 scene.insertBefore(bg,scene.firstChild);currentBg=bg;
 for(const mask of c.masks){
  const el=document.createElement('div');el.className='vpqClinicalOccluder';el.dataset.layer=mask.id;
  el.style.backgroundImage='url("'+c.image+'")';
  el.style.clipPath=boundsClip(c,mask.box);
  el.setAttribute('aria-hidden','true');
  stage.appendChild(el);layers.push(el);
 }
 stage.dataset.clinicalArtwork=name;
}
function tick(){
 setup();
 const c=configs[stage.dataset.room];
 if(c&&layers.length){
  const stageRect=stage.getBoundingClientRect();
  const avatarRect=avatar.getBoundingClientRect();
  if(stageRect.height&&avatarRect.height){
   const foot=(avatarRect.bottom-stageRect.top)/stageRect.height*c.height;
   const center=(avatarRect.left+avatarRect.width/2-stageRect.left)/stageRect.width*c.width;
   c.masks.forEach((m,i)=>{
    const [x,y,w,h]=m.box;
    const nearX=center>x-90&&center<x+w+90;
    // Never paint duplicate background panels in front of avatars who are not behind the corresponding object.
    layers[i].style.visibility=nearX&&foot<m.footY?'visible':'hidden';
   });
  }
 }
 // Animate only while the relevant room is open; room changes restart it.
 if(isActive())requestAnimationFrame(tick);
 else running=false;
}
function isActive(){return stage.dataset.room==='surgery'||stage.dataset.room==='treatment'}
let running=false;
function wake(){if(running||!isActive())return;running=true;requestAnimationFrame(tick)}
window.VPQ_APPROVED_CLINICAL_ROOMS={
 version:'20261130-surgery-treatment-v1',rooms:['surgery','treatment'],
 refresh:setup,audit:()=>({room:stage.dataset.room,art:stage.dataset.clinicalArtStatus,overlays:layers.map(x=>({id:x.dataset.layer,visible:x.style.visibility}))})
};
// Room transitions are signaled by the stage attribute; scene rebuilds are also handled.
const roomWatch=new MutationObserver(wake);
roomWatch.observe(stage,{attributes:true,attributeFilter:['data-room'],childList:true});
if(isActive())wake();
})();