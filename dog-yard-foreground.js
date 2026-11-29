/* Dog Yard foreground fence and top toolbar positioning.
   Uses the approved background already in the repository. No extra characters.
   Fence/gate are clipped from the SAME image, preserving visual alignment.
*/
(function(){
'use strict';
function boot(){
 const stage=document.getElementById('stage');
 if(!stage||window.VPQ_YARD_FOREGROUND)return;
 const svgNS='http://www.w3.org/2000/svg';
 const layer=document.createElement('div');
 layer.id='vpqYardFenceForeground';
 layer.setAttribute('aria-hidden','true');
 layer.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 660" preserveAspectRatio="none">'+
 '<defs><clipPath id="vpqYardFenceClip">'+
 // Bottom rail / hedge bands on the left and right.
 '<path d="M0 496 L338 502 L352 621 L0 621 Z"/>'+
 '<path d="M650 510 L1000 504 L1000 622 L642 621 Z"/>'+
 // The gateposts, front gate and lamps from the existing drawing.
 '<path d="M338 479 L664 479 L674 625 L329 625 Z"/>'+
 // Front flowers and the fence foot; kept below the playable field.
 '<path d="M0 612 H1000 V660 H0 Z"/>'+
 '</clipPath></defs>'+
 '<image href="approved_dog_yard_background.png?v=20261129-approved" x="0" y="0" width="1000" height="660" preserveAspectRatio="none" clip-path="url(#vpqYardFenceClip)"/>'+
 '</svg>';
 stage.appendChild(layer);
 const css=document.createElement('style');css.id='vpqYardForegroundStyles';
 css.textContent=
 '.stage #vpqYardFenceForeground{display:none;position:absolute;inset:0;z-index:12;pointer-events:none;overflow:hidden}'+
 '.stage[data-room="yardview"] #vpqYardFenceForeground{display:block}'+
 '#vpqYardFenceForeground svg{width:100%;height:100%;display:block;pointer-events:none}'+
 // Keep the existing room toolbar controls above scenery; spread horizontally.
 '.stage[data-room="yardview"] .vpqYardPlaceBtn{top:13px!important;left:auto!important;right:291px!important;max-width:125px!important;white-space:nowrap!important;z-index:18!important}'+
 '.stage[data-room="yardview"] #vpqYardCustomButton{top:13px!important;left:auto!important;right:146px!important;max-width:130px!important;white-space:nowrap!important;z-index:18!important}'+
 '.stageframe:has(.stage[data-room="yardview"]) #vpqStaffRoomShortcut{top:13px!important;right:12px!important;z-index:18!important;white-space:nowrap!important}'+
 '@media(max-width:620px){'+
 '.stage[data-room="yardview"] .vpqYardPlaceBtn{right:207px!important;top:8px!important;max-width:98px!important;font-size:11px!important;padding:6px 7px!important}'+
 '.stage[data-room="yardview"] #vpqYardCustomButton{right:106px!important;top:8px!important;max-width:95px!important;font-size:11px!important;padding:6px 7px!important}'+
 '.stageframe:has(.stage[data-room="yardview"]) #vpqStaffRoomShortcut{right:6px!important;top:8px!important;max-width:96px!important;font-size:11px!important;padding:6px 7px!important}'+
 '}';
 css.textContent+=
 '.stage[data-room="yardview"] #vpqWingHits>.vpqYardDoorHotspot{position:absolute!important;left:10.5%!important;top:17%!important;width:8.5%!important;height:23%!important;min-width:0!important;flex:none!important;z-index:19!important;pointer-events:auto!important;background:transparent!important;border:2px solid transparent!important;border-radius:12px!important;cursor:pointer!important;box-shadow:none!important;padding:0!important}'+
 '.stage[data-room="yardview"] #vpqWingHits>.vpqYardDoorHotspot:hover,.stage[data-room="yardview"] #vpqWingHits>.vpqYardDoorHotspot:focus-visible{outline:2px solid #fbe7ac!important;border-color:#fff9d4!important;background:#fff9e61c!important}'+
 '.stage[data-room="yardview"] #vpqWingHits>.vpqYardDoorHotspot span{display:none;position:absolute;top:-28px;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:11px;background:#fffdf5;color:#5a4d69;padding:5px 8px;border:1px solid #ad91c8;border-radius:9px;box-shadow:0 3px 8px #51406444}'+
 '.stage[data-room="yardview"] #vpqWingHits>.vpqYardDoorHotspot:hover span,.stage[data-room="yardview"] #vpqWingHits>.vpqYardDoorHotspot:focus-visible span{display:block}';
 document.head.appendChild(css);
 function render(){
  const yard=stage.dataset.room==='yardview';
  // At the absolute front edge of the lawn, characters walk toward the
  // camera past the gate; otherwise the gate is in front of their legs.
  const d=window.VPQ_HOSPITAL_DEPTH?.getDepth?.();
  const inFront=Number.isFinite(d)&&d>.88;
  layer.style.zIndex=yard&&!inFront?'12':'4';
 }
 let frames=0;
 function tick(){if(++frames%5===0)render();requestAnimationFrame(tick)}
 render();requestAnimationFrame(tick);
 window.VPQ_YARD_FOREGROUND={refresh:render,version:'20261129-yard-gate-v1'};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});
else boot();
})();
