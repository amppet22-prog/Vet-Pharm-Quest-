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
 '#stage[data-room="pharmacy"]{background:linear-gradient(90deg,#ece3f2,#f9f2fb 17%,#f9f2fb 83%,#ece3f2)!important}',
 '#stage[data-room="pharmacy"] .floor,#stage[data-room="pharmacy"] .walls{display:none!important}',
 '#stage[data-room="pharmacy"]:after{display:none!important}',
 '#stage[data-room="pharmacy"] #scene .vpqPharmNutritionArt{opacity:0!important}',
 '#stage[data-room="pharmacy"] #scene .roomBanner,#stage[data-room="pharmacy"] #scene .roomdecor{display:none!important}',
 '#stage[data-room="pharmacy"] #scene .prop{display:none!important}',
 '#stage .vpqApprovedPharmacyBg{position:absolute;width:100%;height:100%;object-fit:contain;pointer-events:none;z-index:2}',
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
let room='',bg=null,fg=null,lastWidth=0,lastHeight=0,lastHotspots=null;
let artworkWidth=cfg.w,artworkHeight=cfg.h;
let view={left:0,top:0,width:0,height:0,scale:1};
function fitPharmacyStage(){
 if(stage.dataset.room!=='pharmacy')return;
 // Keep this clinical room similar in size to other rooms. The approved art is 4:3,
 // so it needs a proportional inner canvas, not a full-width forced 4:3 stage.
 stage.style.setProperty('max-width','860px','important');
 stage.style.setProperty('width','100%','important');
 stage.style.setProperty('margin-inline','auto','important');
 stage.style.setProperty('aspect-ratio','auto','important');
 const width=stage.clientWidth;
 if(!width)return;
 const height=Math.min(545,Math.max(310,Math.round(width*.63)));
 stage.style.setProperty('height',height+'px','important');
 stage.style.setProperty('min-height','0','important');
 stage.style.setProperty('max-height','545px','important');
 const actualW=stage.clientWidth,actualH=stage.clientHeight;
 const scale=Math.min(actualW/artworkWidth,actualH/artworkHeight);
 const w=artworkWidth*scale,h=artworkHeight*scale;
 view={left:(actualW-w)/2,top:(actualH-h)/2,width:w,height:h,scale};
 if(bg){Object.assign(bg.style,{left:view.left+'px',top:view.top+'px',width:w+'px',height:h+'px'});}
 if(fg){
   const t=cfg.table;
   Object.assign(fg.style,{left:(view.left+t.left*scale)+'px',top:(view.top+t.top*scale)+'px',width:t.width*scale+'px',height:t.height*scale+'px'});
 }
 // Hit targets must share the exact same image coordinate system; they used to
 // cover the entire 16:9 stage and became offset from the shelves.
 const hits=stage.querySelector('#vpqPNHotspots');
 if(hits){
  Object.assign(hits.style,{left:view.left+'px',top:view.top+'px',width:w+'px',height:h+'px',right:'auto',bottom:'auto'});
  lastHotspots=hits;
 }
 lastWidth=actualW;lastHeight=actualH;
}
function reset(){bg?.remove();fg?.remove();bg=null;fg=null;hotspotNode=null;}
function setup(){
 const name=stage.dataset.room;
 if(name!=='pharmacy'){
  if(room==='pharmacy'){
   reset();
   for(const key of ['height','width','max-width','min-height','max-height','aspect-ratio','margin-inline'])stage.style.removeProperty(key);
   lastWidth=0;lastHeight=0;lastHotspots=null;
  }
  room=name;return;
 }
 const existing=scene.querySelector('.vpqApprovedPharmacyBg');
 if(room==='pharmacy'&&existing===bg&&fg?.isConnected)return;
 fitPharmacyStage();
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
 fitPharmacyStage();
 fg.addEventListener('error',()=>{fg.style.display='none';stage.dataset.pharmacyLayerStatus='foreground-missing'},{once:true});
 stage.appendChild(fg);
 stage.dataset.pharmacyArtwork='approved-pastel';
}
function render(){
 setup();
 if(room==='pharmacy'&&fg?.isConnected){
  if(stage.clientWidth!==lastWidth||stage.clientHeight!==lastHeight||
     (stage.querySelector('#vpqPNHotspots')!==lastHotspots))fitPharmacyStage();
  const r=stage.getBoundingClientRect(),a=avatar.getBoundingClientRect();
  if(r.width&&r.height&&view.scale){
   const foot=(a.bottom-r.top-view.top)/view.scale;
   const x=(a.left+a.width/2-r.left-view.left)/view.scale;
   const t=cfg.table;
   fg.style.visibility=(foot<t.depthY&&x>t.left-85&&x<t.left+t.width+85)?'visible':'hidden';
  }
 }
 requestAnimationFrame(render);
}
window.VPQ_APPROVED_PHARMACY_LAYERS={version:'20261130-pharmacy-compact-fit-v3',refresh:setup,audit:()=>({room:stage.dataset.room,status:stage.dataset.pharmacyLayerStatus,tableVisible:fg?.style.visibility,hotspots:stage.querySelectorAll('#vpqPNHotspots button').length})};
render();
})();