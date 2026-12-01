/* Vet Pharm Quest — shared 2.5-D hospital movement.
 * A single depth model for every walkable hospital room.
 * W/S and Up/Down change the floor depth; A/D and Left/Right continue to
 * use the existing horizontal navigation and E keeps its existing action.
 * This code does not modify progression, case routing, saved companions, or rooms.
 */
(function(){
'use strict';
function start(){
 const stage=document.getElementById('stage');
 const avatar=document.getElementById('avatarSprite');
 const pet=document.getElementById('petSprite');
 if(!stage||!avatar||window.VPQ_HOSPITAL_DEPTH)return;
 const roomDepths=Object.create(null);
 let currentRoom='', held=0,depth=.72,last=0,frame=0;
 const min=.05,max=.98; // Other hospital rooms keep their original travel range.
 function depthMin(){return room()==='yardview'?0:min}
 function room(){
  return stage.dataset.room||'reception';
 }
 function blocked(e){
  const node=e?.target;
  if(node?.closest?.('input,textarea,select,[contenteditable="true"],[role="textbox"]'))return true;
  return !!document.querySelector('dialog[open],.modal.show,.modal.visible,.modal[aria-hidden="false"]');
 }
 function syncRoom(){
  const r=room();
  if(r!==currentRoom){
   if(currentRoom)roomDepths[currentRoom]=depth;
   currentRoom=r;
   depth=Object.prototype.hasOwnProperty.call(roomDepths,r)?roomDepths[r]:.72;
   held=0;
  }
 }
 function render(){
  syncRoom();
  // A character near the back wall is smaller. A near character is full size.
  // The foot position follows the floor, keeping the wall apparatus visible.
  // The outdoor kennel yard has a much deeper walkable floor than the indoor rooms.
  // Farther back: smaller character, higher visible foot position; near: retain normal size.
  const yard=currentRoom==='yardview';
  const farm=currentRoom==='farm';
  const h=yard?Math.round(114+depth*169):farm?Math.round(92+depth*115):currentRoom==='reception'?Math.round((stage.clientHeight||470)*(.19+depth*.27)):currentRoom==='catcorner'?Math.round(228+depth*128):currentRoom==='exam'?Math.round((181+depth*102)*1.18):Math.round(181+depth*102);
  avatar.style.setProperty('--vpq-depth-height',h+'px');
  avatar.style.setProperty('--vpq-depth-width',Math.round(h*.55)+'px');
  avatar.style.setProperty('--vpq-depth-bottom',(yard?(58-depth*56):farm?(70-depth*61):currentRoom==='reception'?(44-depth*36):(['surgery','treatment','pharmacy','clinpath'].includes(currentRoom)?(46-depth*40):(27-depth*24)))+'%');
  pet?.style.setProperty('--vpq-depth-pet-bottom',(yard?(55-depth*52):farm?(67-depth*58):currentRoom==='reception'?(42-depth*35):(24-depth*21))+'%');
  // Companion perspective follows the same measured avatar height rather than a separate scaling curve.
  // Keep the back row smaller and the front row full-size in every walkable room.
  pet?.style.setProperty('--vpq-depth-pet-scale',(farm?Math.max(.36,Math.min(.83,.36+depth*.47)):Math.max(.52,Math.min(1.04,h/283))).toFixed(3));
  stage.dataset.depthBand=depth<.35?'back':depth>.7?'front':'middle';
 }
 // Keyboard depth is now driven by the main game loop only; never compete for W/S keys.
 const style=document.createElement('style');
 style.id='vpqSharedHospitalDepthStyles';
 style.textContent=
  '.stage #avatarSprite{display:block!important;visibility:visible!important;opacity:1!important;position:absolute!important;width:var(--vpq-depth-width,230px)!important;height:var(--vpq-depth-height,230px)!important;bottom:var(--vpq-depth-bottom,8%)!important;transform-origin:center bottom;transition:left .08s linear,bottom .11s linear,height .11s linear,width .11s linear;filter:drop-shadow(2px 5px 3px #435d7240);z-index:11!important}'+
  '.stage #avatarSprite.vpq-portrait-walk .vpq-game-avatar{width:100%!important;height:100%!important;left:0!important;bottom:0!important;position:absolute!important;display:block!important;overflow:visible!important}'+
  '.stage #avatarSprite .vpq-game-avatar img,.stage #avatarSprite .vpq-game-avatar svg,.stage #avatarSprite .vpq-game-avatar .vpq-standing-art,.stage #avatarSprite .vpq-game-avatar .vpq-art-sprite{width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;object-fit:contain!important;object-position:center bottom!important}'+
  '#stage>#petSprite.petSprite{bottom:var(--vpq-depth-pet-bottom,7%)!important;transform:translateX(calc(-100% + 25px)) scale(var(--vpq-depth-pet-scale,1))!important;transform-origin:center bottom;transition:left .08s linear,bottom .11s linear,transform .11s linear!important;z-index:8!important}'+
  '.stage #avatarSprite{transform:none!important}.stage #avatarSprite.left{transform:scaleX(-1)!important}'+
  '#stage[data-room="reception"][data-reception-view="isometric"] #avatarSprite{transform:none!important;bottom:var(--vpq-depth-bottom,8%)!important}'+
  '#stage[data-room="reception"][data-reception-view="isometric"] #avatarSprite.left{transform:scaleX(-1)!important}'+
  '@media(max-width:600px){.stage #avatarSprite{width:calc(var(--vpq-depth-width,230px) * .83)!important;height:calc(var(--vpq-depth-height,230px) * .83)!important}#stage>#petSprite.petSprite{transform:translateX(calc(-100% + 18px)) scale(var(--vpq-depth-pet-scale,1))!important}}';
 document.head.appendChild(style);
 function tick(now){
  syncRoom();
  if(++frame%6===0)render();
  requestAnimationFrame(tick);
 }
 render();requestAnimationFrame(tick);
 window.VPQ_HOSPITAL_DEPTH={version:'2026-12-01-exam-only-avatar-v9',getDepth:()=>depth,setDepth(value){syncRoom();const n=Number(value);depth=Math.max(depthMin(),Math.min(max,Number.isFinite(n)?n:.72));roomDepths[currentRoom]=depth;render();},resetRoom(){depth=.72;roomDepths[room()]=depth;render();}};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
else start();
})();
