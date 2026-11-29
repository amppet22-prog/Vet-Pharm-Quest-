/* Vet Pharm Quest — dog yard gate foreground + one real toolbar.
   The foreground is a transparency mask of the approved background artwork.
   Reuses the existing room navigation, customize modal and staff dialogue.
*/
(function(){
'use strict';
if(window.VPQ_YARD_FOREGROUND?.version==='20261129-mask-toolbar-v3')return;
const stage=document.getElementById('stage');
if(!stage)return;
const parent=stage.closest('.stageframe');
let fence=stage.querySelector('#vpqYardFenceForeground');
if(!fence){
 fence=document.createElement('div');fence.id='vpqYardFenceForeground';
 fence.setAttribute('aria-hidden','true');
 stage.appendChild(fence);
}
// Original source is 1672x941. Keep both images in the SAME aspect transform.
fence.innerHTML='<svg viewBox="0 0 1672 941" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">'+
 '<defs><clipPath id="vpqYardFrontFenceMask" clipPathUnits="userSpaceOnUse">'+
 // Far-left and far-right fence rails, uprights and flower borders.
 '<path d="M0 752 L580 756 L598 879 L0 879Z"/>'+
 '<path d="M1055 753 L1672 750 L1672 881 L1041 883Z"/>'+
 // Two gate columns, attached lamps, vertical pickets and gate crossbars.
 '<path d="M579 675 L1100 675 L1108 878 L565 880Z"/>'+
 // The very near border is foreground scenery.
 '<path d="M0 867 H1672 V941 H0Z"/>'+
 '</clipPath></defs>'+
 '<image href="approved_dog_yard_background.png?v=20261129-approved" width="1672" height="941" preserveAspectRatio="none" clip-path="url(#vpqYardFrontFenceMask)"/>'+
 '</svg>';
let toolbar=stage.querySelector('#vpqYardTopToolbar');
if(!toolbar){
 toolbar=document.createElement('div');toolbar.id='vpqYardTopToolbar';toolbar.setAttribute('role','group');
 toolbar.setAttribute('aria-label','Dog yard controls');
 const items=[
  ['dogs','🐕 Place Dogs'],
  ['custom','🎨 Customize'],
  ['staff','👩‍⚕️ Staff +']
 ];
 for(const [id,label] of items){
  const btn=document.createElement('button');btn.type='button';btn.dataset.yardTool=id;btn.textContent=label;
  btn.addEventListener('click',()=>{
   if(stage.dataset.room!=='yardview')return;
   if(id==='dogs')stage.querySelector('#vpqWingHits .vpqYardPlaceBtn')?.click();
   else if(id==='custom')stage.querySelector('#vpqYardCustomButton')?.click();
   else window.VPQ_ROOM_STAFF?.open?.();
  });
  toolbar.appendChild(btn);
 }
 stage.appendChild(toolbar);
}
let css=document.getElementById('vpqYardForegroundStylesV3');
if(!css){
 css=document.createElement('style');css.id='vpqYardForegroundStylesV3';
 css.textContent=[
 // Above avatar (z11) and equipped follower (z8). Never block clicks.
 '#stage #vpqYardFenceForeground{position:absolute!important;inset:0!important;z-index:45!important;pointer-events:none!important;overflow:hidden!important;display:none!important}',
 '#stage[data-room="yardview"] #vpqYardFenceForeground{display:block!important}',
 '#vpqYardFenceForeground svg{width:100%;height:100%;display:block;pointer-events:none}',
 '#stage #vpqYardTopToolbar{display:none!important}',
 '#stage[data-room="yardview"] #vpqYardTopToolbar{display:flex!important;position:absolute!important;top:12px!important;right:12px!important;left:auto!important;z-index:65!important;align-items:center!important;justify-content:flex-end!important;gap:12px!important;pointer-events:auto!important;max-width:calc(100% - 170px)!important}',
 '#vpqYardTopToolbar button{appearance:none;position:relative;flex:0 0 auto;box-sizing:border-box;min-width:118px;border-radius:12px;border:2px solid #b2a1cf;background:#fffafdF5;color:#594774;font-weight:900;font-size:12px;padding:9px 12px;white-space:nowrap;box-shadow:0 3px 8px #6047793B;cursor:pointer}',
 '#vpqYardTopToolbar button:focus-visible,#vpqYardTopToolbar button:hover{background:#f2e9ff;outline:2px solid #f4d6ff}',
 // Original controls still exist for delegated events; only visual duplicates are hidden.
 '#stage[data-room="yardview"] #vpqWingHits>.vpqYardPlaceBtn{display:none!important}',
 '#stage[data-room="yardview"] #vpqYardCustomButton{display:none!important}',
 '.stageframe:has(#stage[data-room="yardview"]) #vpqStaffRoomShortcut{display:none!important}',
 // Hospital door keeps the normal reception wing delegated click handler.
 '#stage[data-room="yardview"] #vpqWingHits{z-index:55!important}',
 '#stage[data-room="yardview"] #vpqWingHits>.vpqYardDoorHotspot{position:absolute!important;left:10.5%!important;top:17%!important;right:auto!important;width:9%!important;height:23%!important;min-width:0!important;flex:0 0 auto!important;z-index:55!important;pointer-events:auto!important;border:2px solid transparent!important;border-radius:10px!important;background:transparent!important;box-shadow:none!important;padding:0!important;cursor:pointer!important}',
 '#stage[data-room="yardview"] #vpqWingHits>.vpqYardDoorHotspot:hover,#stage[data-room="yardview"] #vpqWingHits>.vpqYardDoorHotspot:focus-visible{outline:2px solid #fff1b4!important;border-color:#f5dda0!important;background:#ffffe808!important}',
 '#stage[data-room="yardview"] #vpqWingHits>.vpqYardDoorHotspot span{display:none!important}',
 '#stage[data-room="yardview"] #vpqWingHits>.vpqYardDoorHotspot:hover span,#stage[data-room="yardview"] #vpqWingHits>.vpqYardDoorHotspot:focus-visible span{display:block!important;position:absolute!important;top:-30px!important;left:50%!important;transform:translateX(-50%)!important;background:#fffaf3!important;border:1px solid #b5a0d0!important;border-radius:8px!important;padding:5px 9px!important;color:#5e4a74!important;font-size:11px!important;white-space:nowrap!important}',
 '@media(max-width:730px){#stage[data-room="yardview"] #vpqYardTopToolbar{right:5px!important;top:6px!important;gap:4px!important;max-width:calc(100% - 115px)!important}#vpqYardTopToolbar button{min-width:0!important;font-size:10px!important;padding:6px 6px!important;border-radius:8px!important}}',
 '@media(max-width:450px){#stage[data-room="yardview"] #vpqYardTopToolbar{max-width:calc(100% - 95px)!important}#vpqYardTopToolbar button{font-size:9px!important;padding:6px 3px!important}}'
 ].join('');
 document.head.appendChild(css);
}
const update=()=>{
 const active=stage.dataset.room==='yardview';
 fence.hidden=!active;toolbar.hidden=!active;
 stage.dataset.yardFenceLoaded=active?'true':'false';
 stage.dataset.yardToolbarLoaded=active?'true':'false';
};
const observer=new MutationObserver(update);observer.observe(stage,{attributes:true,attributeFilter:['data-room']});
update();
window.VPQ_YARD_FOREGROUND={version:'20261129-mask-toolbar-v3',refresh:update,element:fence,toolbar};
})();