/* Approved Pharmacy & Nutrition background + transparent supply-table occlusion.
 * Uses assets already uploaded to GitHub. Non-pharmacy rooms and learning logic untouched.
 */
(function(){
'use strict';
if(window.VPQ_APPROVED_PHARMACY_LAYERS)return;
const stage=document.getElementById('stage'),scene=document.getElementById('scene'),avatar=document.getElementById('avatarSprite');
if(!stage||!scene||!avatar)return;
const cfg={w:1447,h:1087,table:{left:405,top:654,width:590,height:311,depthY:875},
 bg:'pharmacy_approved_background.png',fg:'center_supply_table_foreground.png'};
const css=document.createElement('style');css.id='vpqApprovedPharmacyStyle';
css.textContent=[
 '#stage[data-room="pharmacy"] .floor,#stage[data-room="pharmacy"] .walls{display:none!important}',
 '#stage[data-room="pharmacy"]:after{display:none!important}',
 '#stage[data-room="pharmacy"] #scene .vpqPharmNutritionArt{opacity:0!important}',
 '#stage[data-room="pharmacy"] #scene .roomBanner,#stage[data-room="pharmacy"] #scene .roomdecor{display:none!important}',
 '#stage[data-room="pharmacy"] #scene .prop{display:none!important}',
 '#stage .vpqApprovedPharmacyBg{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none;z-index:2}',
 '#stage .vpqApprovedPharmacyTable{position:absolute;pointer-events:none;z-index:12;object-fit:fill}',
 '#stage[data-room="pharmacy"] #avatarSprite{z-index:11!important}',
 '#stage[data-room="pharmacy"] #petSprite{z-index:8!important}',
 '#stage[data-room="pharmacy"] #vpqPNHotspots{z-index:16!important}',
 // Existing activity targets aligned with shelves in the new 1447 x 1087 art.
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
document.head.appendChild(css);
let room='',bg=null,fg=null,hotspotNode=null;
let artworkWidth=cfg.w,artworkHeight=cfg.h,lastWidth=0,lastHeight=0;
function fitPharmacyStage(){
 if(stage.dataset.room!=='pharmacy')return;
 // The shared clinic uses a 470px-high stage. This room has taller, near-4:3 artwork.
 // Its fixed-height layout was still squashing the approved picture on wide screens.
 stage.style.setProperty('width','min(100%, 720px)','important');
 stage.style.setProperty('max-width','720px','important');
 stage.style.setProperty('margin-inline','auto','important');
 const width=stage.getBoundingClientRect().width;
 if(!width)return;
 const height=Math.round(width*artworkHeight/artworkWidth);
 if(width===lastWidth&&height===lastHeight)return;
 lastWidth=width;lastHeight=height;
 stage.style.setProperty('height',height+'px','important');
 stage.style.setProperty('min-height','0','important');
 stage.style.setProperty('max-height','none','important');
 stage.style.setProperty('aspect-ratio',artworkWidth+'/'+artworkHeight,'important');
}
function reset(){bg?.remove();fg?.remove();bg=null;fg=null;hotspotNode=null;}
function setup(){
 const name=stage.dataset.room;
 if(name!=='pharmacy'){
  if(room==='pharmacy'){
   reset();stage.style.removeProperty('height');stage.style.removeProperty('min-height');
   stage.style.removeProperty('max-height');stage.style.removeProperty('aspect-ratio');stage.style.removeProperty('width');stage.style.removeProperty('max-width');stage.style.removeProperty('margin-inline');
   lastWidth=0;lastHeight=0;
  }
  room=name;return;
 }
 fitPharmacyStage();
 const existing=scene.querySelector('.vpqApprovedPharmacyBg');
 if(room==='pharmacy'&&existing===bg&&fg?.isConnected)return;
 reset();room='pharmacy';
 bg=document.createElement('img');bg.className='vpqApprovedPharmacyBg';bg.src=cfg.bg;bg.draggable=false;bg.alt='';bg.setAttribute('aria-hidden','true');
 bg.addEventListener('error',()=>{bg.style.display='none';if(fg)fg.style.display='none';const old=scene.querySelector('.vpqPharmNutritionArt');old?.style.setProperty('opacity','1','important');stage.dataset.pharmacyLayerStatus='background-missing'},{once:true});
 bg.addEventListener('load',()=>{
  stage.dataset.pharmacyLayerStatus='loaded';
  if(bg.naturalWidth&&bg.naturalHeight){
    artworkWidth=bg.naturalWidth;artworkHeight=bg.naturalHeight;
    lastWidth=0;lastHeight=0;
    fitPharmacyStage();
  }
 },{once:true});
 scene.insertBefore(bg,scene.firstChild);
 fg=document.createElement('img');fg.className='vpqApprovedPharmacyTable';fg.src=cfg.fg;fg.draggable=false;fg.alt='';fg.setAttribute('aria-hidden','true');
 Object.assign(fg.style,{left:(100*cfg.table.left/cfg.w)+'%',top:(100*cfg.table.top/cfg.h)+'%',width:(100*cfg.table.width/cfg.w)+'%',height:(100*cfg.table.height/cfg.h)+'%'});
 fg.addEventListener('error',()=>{fg.style.display='none';stage.dataset.pharmacyLayerStatus='foreground-missing'},{once:true});
 stage.appendChild(fg);
 stage.dataset.pharmacyArtwork='approved-pastel';
}
function render(){
 setup();
 if(room==='pharmacy'&&fg?.isConnected){
  const r=stage.getBoundingClientRect(),a=avatar.getBoundingClientRect();
  if(r.width&&r.height){
   const foot=(a.bottom-r.top)/r.height*cfg.h;
   const x=(a.left+a.width/2-r.left)/r.width*cfg.w;
   const t=cfg.table;
   // Real transparent furniture overlay, drawn over character only when walking behind it.
   fg.style.visibility=(foot<t.depthY && x>t.left-85&&x<t.left+t.width+85)?'visible':'hidden';
  }
 }
 requestAnimationFrame(render);
}
window.VPQ_APPROVED_PHARMACY_LAYERS={version:'20261130-pharmacy-restore-compact-v4',refresh:setup,audit:()=>({room:stage.dataset.room,status:stage.dataset.pharmacyLayerStatus,tableVisible:fg?.style.visibility,hotspots:stage.querySelectorAll('#vpqPNHotspots button').length})};
render();
})();