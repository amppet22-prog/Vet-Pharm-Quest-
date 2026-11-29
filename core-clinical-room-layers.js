/* Vet Pharm Quest — core clinical room layer contract, 2026-11-29.
 * Safe visual pass: no changes to case data, station actions, save model,
 * coins, companion ownership, purchased items, or approved room scenery.
 * Foreground clipping is intentionally NOT simulated without extracted art.
 */
(function(){
 'use strict';
 if(window.VPQ_CORE_ROOM_LAYERS)return;
 const scope=['exam','treatment','imaging','skills','surgery','necropsy','clinpath','isolation','pharmacy'];
 const stage=document.getElementById('stage');
 if(!stage)return;
 const style=document.createElement('style');
 style.id='vpqCoreRoomLayerStyles';
 const prefix=scope.map(r=>'#stage[data-room="'+r+'"]').join(',');
 // Scope every rule: Cat Studio, Yard, Reception, Barn, and Study Lounge untouched.
 style.textContent=scope.map(r=>{
 const base='#stage[data-room="'+r+'"]';
 return [
  // Original art below all characters and controls, no duplicate backgrounds.
  base+' #scene{z-index:1!important;isolation:isolate}',
  base+' .vpqClinicBgImg,'+base+' .vpqWalkArt,'+base+' .vpqSpecArt,'+base+' .vpqExamRoomArt{pointer-events:none}',
  base+' #vpqRoomStaffLayer{z-index:5!important;pointer-events:none!important}',
  base+' #petSprite{z-index:8!important;pointer-events:none!important}',
  base+' #avatarSprite{z-index:11!important;pointer-events:none!important}',
  // Station targets stay above characters, transparent until hover/focus.
  base+' #vpq25Hotspots,'+base+' #vpqExamHotspots{z-index:16!important;pointer-events:none}',
  base+' #vpq25Hotspots button,'+base+' #vpqExamHotspots button{pointer-events:auto}',
  base+' #vpq25Hotspots button:focus-visible,'+base+' #vpqExamHotspots button:focus-visible{outline:3px solid #f4d785!important;outline-offset:2px!important}',
  // Keep room dialogue and help affordances above walkable stage components.
  base+' .vpqWardHelpPin,'+base+' .vpqExamHelp{pointer-events:auto}',
  // Explicitly mark active walking avatar and follower with floor contact
  // shading, not a second sprite or a duplicate fence overlay.
  base+' #avatarSprite::before{content:"";position:absolute;pointer-events:none;left:23%;bottom:-2%;width:54%;height:7%;border-radius:50%;background:radial-gradient(ellipse,#30304730 0%,#3030470d 52%,transparent 75%);z-index:-1}',
  base+' #petSprite::before{content:"";position:absolute;pointer-events:none;left:21%;bottom:-3%;width:60%;height:9%;border-radius:50%;background:radial-gradient(ellipse,#3030472c,transparent 72%);z-index:-1}'
 ].join('');
 }).join('');
 document.head.appendChild(style);
 const rooms=Object.freeze(scope.slice());
 window.VPQ_CORE_ROOM_LAYERS=Object.freeze({
  version:'20261129-core-layer-v1',
  rooms,
  audit(){
   const room=stage.dataset.room;
   return {
    room,
    managed:rooms.includes(room),
    background:!!stage.querySelector('#scene'),
    avatar:!!stage.querySelector('#avatarSprite'),
    companion:!!stage.querySelector('#petSprite'),
    hotspots:[...stage.querySelectorAll('#vpq25Hotspots button,#vpqExamHotspots button')].length,
    staff:!!stage.querySelector('#vpqRoomStaffLayer')
   };
  }
 });
})();
