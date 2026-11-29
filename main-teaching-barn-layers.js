/* Vet Pharm Quest — Main Teaching Barn layer integration.
 * Approved background, independent transparent SVG hotspots; no ZIP preview.
 * Preserve farm_clinical save ID and original course databases.
 */
(function(){
'use strict';
const defs={"farm_clinical":{"name":"Main Teaching Barn","img":"01_main_teaching_barn_approved.png","width":1672,"height":941,"hotspots":[{"id":"classroom","name":"Classroom & Lessons","action":"teaching:classroom","rect":[53,276,297,546],"category":"learning"},{"id":"horse_model","name":"Equine Practice Model","action":"teaching:equine_model","rect":[326,301,619,603],"category":"practice"},{"id":"rope_board","name":"Ropes & Halter Identification","action":"teaching:ropes","rect":[1348,399,1631,523],"category":"practice"},{"id":"calf_model","name":"Calf Practice Model","action":"teaching:calf_model","rect":[763,421,933,582],"category":"practice"},{"id":"cow_model","name":"Bovine Practice Model","action":"teaching:bovine_model","rect":[939,358,1246,612],"category":"practice"},{"id":"medical_cart","name":"IV & Venipuncture Supplies","action":"teaching:iv_supplies","rect":[646,347,777,604],"category":"practice"},{"id":"bandage_table","name":"Bandaging & Hoof Model","action":"teaching:bandaging","rect":[1020,483,1293,743],"category":"practice"},{"id":"skills_cabinet","name":"Equipment Identification","action":"teaching:equipment","rect":[1249,299,1371,609],"category":"practice"},{"id":"farm_exit","name":"Return to Farm Campus","action":"go:farm","rect":[695,286,973,512],"category":"navigation"}]}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function roomArt(key){
 const d=defs[key];if(!d)return null;
 return '<svg class="vpqTeachingScene" viewBox="0 0 '+d.width+' '+d.height+'" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="'+esc(d.name)+'">'+
 '<image href="'+esc(d.img)+'" width="'+d.width+'" height="'+d.height+'" preserveAspectRatio="none" aria-hidden="true"/>'+
 d.hotspots.map(h=>'<rect class="vpqTeachingHotspot" data-vpq-teaching-station="'+esc(h.id)+'" x="'+h.rect[0]+'" y="'+h.rect[1]+'" width="'+(h.rect[2]-h.rect[0])+'" height="'+(h.rect[3]-h.rect[1])+'" rx="16" role="button" tabindex="0" aria-label="'+esc(h.name)+'"><title>'+esc(h.name)+'</title></rect>').join('')+
 '</svg><div class="vpqTeachingNav" aria-label="Main Teaching Barn navigation">'+
 '<button type="button" data-vpq-teaching-go="farm">🌾 Farm Campus</button>'+
 '<button type="button" data-vpq-teaching-go="skills">🩺 Clinical Skills</button>'+
 '</div>';
}
const css=document.createElement('style');css.id='vpqTeachingBarnLayersCSS';
css.textContent=`
#stage[data-room="farm_clinical"] .vpqTeachingScene{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:auto}
#stage .vpqTeachingScene>image{pointer-events:none}
#stage .vpqTeachingHotspot{cursor:pointer;pointer-events:all;fill:#b89bd9;fill-opacity:0;stroke:#8556b7;stroke-opacity:0;stroke-width:7;outline:none;transition:fill-opacity .15s,stroke-opacity .15s}
#stage .vpqTeachingHotspot:is(:hover,:focus-visible,.vpqTeachingNear){fill-opacity:.15;stroke-opacity:.86;filter:drop-shadow(0 0 7px #d3b6ef)}
#stage .vpqTeachingNav{position:absolute;z-index:14;bottom:5px;left:1%;right:1%;display:flex;justify-content:center;gap:6px;flex-wrap:wrap;pointer-events:none}
#stage .vpqTeachingNav button{pointer-events:auto;cursor:pointer;padding:7px 11px;border:2px solid #c7b3df;border-radius:12px;background:#fffaf1ed;color:#604980;font-size:clamp(10px,1.1vw,14px);font-weight:700}
#stage .vpqTeachingNav button:is(:hover,:focus-visible){background:#edddff;border-color:#9472c2}
#stage[data-room="farm_clinical"] .prop,
#stage[data-room="farm_clinical"] .roomBanner,
#stage[data-room="farm_clinical"] .vpqFarmPatientOverlay{display:none!important}
`;
document.head.appendChild(css);
window.VPQ_TEACHING_BARN={defs,roomArt,room:key=>defs[key]||null,
nearest(key,percentX,depth){
 const d=defs[key];if(!d)return null;
 const px=percentX/100*d.width;
 const ranked=d.hotspots.map(h=>{
  const dx=Math.abs((h.rect[0]+h.rect[2])/2-px);
  const dy=Math.abs(depth-(h.rect[1]<350?6:-2));
  return {...h,dx,score:dx+dy*8};
 }).sort((a,b)=>a.score-b.score);
 return ranked[0]&&ranked[0].dx<270?ranked[0]:null;
}
};
})();
