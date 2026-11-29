/* Vet Pharm Quest — approved Exam Room foreground table layer.
 * Only a transparent table cutout; NO fake fence effect, duplicate background,
 * save changes, clinical logic changes, companion changes or UI replacement.
 */
(function(){'use strict';
const stage=document.getElementById('stage');if(!stage||window.VPQ_EXAM_TABLE_LAYER)return;
const img=document.createElement('img');img.id='vpqExamTableForeground';img.alt='';img.setAttribute('aria-hidden','true');img.draggable=false;
img.src='exam-room-table-foreground.png';
img.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none;user-select:none;display:none;z-index:4;';
stage.appendChild(img);
const css=document.createElement('style');css.id='vpq-exam-table-depth-style';
css.textContent='#stage[data-room="exam"] #vpqExamTableForeground{display:block!important}'+
 '#stage:not([data-room="exam"]) #vpqExamTableForeground{display:none!important}'+
 '#stage[data-room="exam"] #vpqExamHotspots{z-index:16!important}';
document.head.appendChild(css);
function refresh(){
 const isExam=stage.dataset.room==='exam';
 // Default: character in front of equipment. Only lift the table above the
 // character when farther back, preserving free movement on the front floor.
 const depth=window.VPQ_HOSPITAL_DEPTH?.getDepth?.();
 const behind=isExam&&Number.isFinite(depth)&&depth<0.44;
 img.style.zIndex=behind?'12':'4';
 stage.dataset.examTableDepth=behind?'behind':'front';
}
let frame=0;function loop(){if(++frame%6===0)refresh();requestAnimationFrame(loop)}
refresh();requestAnimationFrame(loop);
window.VPQ_EXAM_TABLE_LAYER={version:'20261129-layered-exam-v1',refresh,element:img};
})();