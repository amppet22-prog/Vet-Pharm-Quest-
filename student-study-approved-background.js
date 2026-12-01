/* Approved Student Study Center visual background.
 * Keeps existing lounge navigation, educational actions and decoration studio.
 * Furnished items are part of ONE image for now; do not imply they are separate layers.
 */
window.VPQ_STUDY_APPROVED_BACKGROUND=function(){
 'use strict';
 const art=window.VPQ_SCENERY;
 if(!art||typeof art.roomArt!=='function')return null;
 const previous=art.roomArt.bind(art);
 const src='Veterinary%20Student%20Study%20Center%20Lounge.png?v=20261201-student-upload-v2';
 art.roomArt=function(room){
  if(room!=='study')return previous(room);
  return '<img class="vpqStudyApprovedFullRoom" src="'+src+'" alt="Approved Veterinary Student Study Center with bearded dragon habitat, study desks, Bug Battles and Drug Match arcade machines, lounge seating and kitchenette" draggable="false">';
 };
 const style=document.createElement('style');
 style.id='vpqStudyApprovedBackgroundCSS';
 style.textContent=`
 #stage[data-room="study"] .vpqStudyApprovedFullRoom{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none;z-index:0}
 #stage[data-room="study"] .vpqStudyLoungeArt{display:none!important}
 #stage[data-room="study"] .vpqLoungeLibrary{left:28%;top:27%;width:9%;height:23%}
 #stage[data-room="study"] .vpqLoungeDesk{left:37%;top:38%;width:25%;height:12%}
 #stage[data-room="study"] .vpqLoungeMastery{left:41%;top:15%;width:19%;height:13%}
 #stage[data-room="study"] .vpqLoungeGames{left:68%;top:29%;width:12%;height:22%}
 #stage[data-room="study"] .vpqLoungeSkills{left:38%;top:61%;width:28%;height:22%;border-radius:14px}
 #stage[data-room="study"] .vpqLoungeHot:hover,
 #stage[data-room="study"] .vpqLoungeHot:focus-visible,
 #stage[data-room="study"] .vpqLoungeSkills:hover,
 #stage[data-room="study"] .vpqLoungeSkills:focus-visible{border:1.5px solid rgba(255,255,255,.94)!important;background:rgba(255,255,255,.10)!important;box-shadow:none!important;outline:0!important}
 #stage[data-room="study"] .vpqLoungeDecorBtn{top:2%;left:2%;z-index:12}
 #stage[data-room="study"] .vpqLoungeExit{top:2%;right:2%;z-index:12}
 `;
 document.head.appendChild(style);
 return {source:src,mode:'single-approved-furnished-background',customizableLayersReady:false};
};
