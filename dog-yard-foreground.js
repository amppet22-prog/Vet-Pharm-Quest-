/* Vet Pharm Quest: Approved dog yard foreground and accessible top toolbar.
   Version 2026-11-29-verified-layout-v2. Does not modify avatar art, saved dogs, or navigation.
*/
(function(){
'use strict';
const stageId='stage';
function mount(){
 const stage=document.getElementById(stageId);
 if(!stage)return;
 let fence=stage.querySelector('#vpqYardFenceForeground');
 if(!fence){
  fence=document.createElement('div');fence.id='vpqYardFenceForeground';fence.setAttribute('aria-hidden','true');
  fence.innerHTML='<svg viewBox="0 0 1000 660" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">'+
   '<defs><clipPath id="vpqYardApprovedFenceMask">'+
   '<path d="M0 500 L340 502 L350 625 L0 625Z"/>'+
   '<path d="M650 506 L1000 501 L1000 625 L648 625Z"/>'+
   '<path d="M342 480 L662 480 L674 624 L328 624Z"/>'+
   '<path d="M0 615H1000V660H0Z"/>'+
   '</clipPath></defs>'+
   '<image href="approved_dog_yard_background.png?v=20261129-approved" width="1000" height="660" preserveAspectRatio="none" clip-path="url(#vpqYardApprovedFenceMask)"/>'+
   '</svg>';
  stage.appendChild(fence);
 }
 // Stage-specific class for controls mounted outside #stage (staff sits in .stageframe).
 const frame=stage.closest('.stageframe')||document.querySelector('.stageframe');
 function refresh(){
  const yard=stage.dataset.room==='yardview';
  if(frame)frame.classList.toggle('vpq-yard-active',yard);
  const depth=window.VPQ_HOSPITAL_DEPTH?.getDepth?.();
  // The gate stays in front for ordinary walking. At the near-camera edge,
  // it falls behind so the user can pass through the foreground naturally.
  const front=Number.isFinite(depth)&&depth>=.96;
  fence.style.zIndex=yard?(front?'6':'20'):'-1';
  fence.hidden=!yard;
  stage.dataset.yardFenceLoaded=yard?'true':'false';
 }
 refresh();
 let n=0;
 function loop(){if(++n%8===0)refresh();requestAnimationFrame(loop)}
 requestAnimationFrame(loop);
 window.VPQ_YARD_FOREGROUND={version:'20261129-layout-v2',refresh,element:fence};
}
const style=document.createElement('style');style.id='vpqYardForegroundStylesV2';
style.textContent=[
'#stage #vpqYardFenceForeground{position:absolute!important;inset:0!important;display:block;pointer-events:none!important;overflow:hidden!important}',
'#stage #vpqYardFenceForeground[hidden]{display:none!important}',
'#stage #vpqYardFenceForeground svg{display:block;width:100%;height:100%;pointer-events:none}',
'.vpq-yard-active #vpqStaffRoomShortcut{position:absolute!important;top:12px!important;right:12px!important;left:auto!important;z-index:35!important;white-space:nowrap!important}',
'#stage[data-room="yardview"] #vpqWingHits{z-index:30!important}',
'#stage[data-room="yardview"] #vpqWingHits>.vpqYardPlaceBtn{position:absolute!important;top:12px!important;left:auto!important;right:310px!important;width:132px!important;max-width:132px!important;z-index:35!important;white-space:nowrap!important;box-sizing:border-box!important}',
'#stage[data-room="yardview"] #vpqYardCustomButton{position:absolute!important;top:12px!important;left:auto!important;right:162px!important;width:132px!important;max-width:132px!important;z-index:35!important;white-space:nowrap!important;box-sizing:border-box!important}',
'#stage[data-room="yardview"] #vpqWingHits>.vpqYardDoorHotspot{position:absolute!important;left:10.5%!important;top:17%!important;width:9%!important;height:23%!important;right:auto!important;min-width:0!important;flex:0 0 auto!important;z-index:35!important;pointer-events:auto!important;border:2px solid transparent!important;background:transparent!important;box-shadow:none!important;cursor:pointer!important;padding:0!important}',
'#stage[data-room="yardview"] #vpqWingHits>.vpqYardDoorHotspot:hover,#stage[data-room="yardview"] #vpqWingHits>.vpqYardDoorHotspot:focus-visible{border-color:#ffe59d!important;outline:2px solid #fff1b7!important;background:#fff7d90f!important}',
'#stage[data-room="yardview"] #vpqWingHits>.vpqYardDoorHotspot span{display:none!important}',
'#stage[data-room="yardview"] #vpqWingHits>.vpqYardDoorHotspot:hover span,#stage[data-room="yardview"] #vpqWingHits>.vpqYardDoorHotspot:focus-visible span{display:block!important;position:absolute!important;left:50%!important;top:-32px!important;transform:translateX(-50%)!important;background:#fffaf0!important;color:#66516d!important;padding:5px 7px!important;border-radius:8px!important;white-space:nowrap!important;font-size:11px!important;border:1px solid #bb9acb!important}',
'@media(max-width:640px){',
'.vpq-yard-active #vpqStaffRoomShortcut{right:5px!important;top:7px!important;max-width:95px!important;font-size:10px!important;padding:6px!important}',
'#stage[data-room="yardview"] #vpqWingHits>.vpqYardPlaceBtn{right:211px!important;top:7px!important;width:98px!important;max-width:98px!important;font-size:10px!important;padding:6px 4px!important}',
'#stage[data-room="yardview"] #vpqYardCustomButton{right:109px!important;top:7px!important;width:98px!important;max-width:98px!important;font-size:10px!important;padding:6px 4px!important}',
'}'
].join('');
document.head.appendChild(style);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();