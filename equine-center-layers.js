/* Equine Center v1: approved four-image connected campus, separate hotspot layer.
   No patient sprites or navigation widgets are baked into background PNGs. */
(function(){
'use strict';
const defs={
 farm_equine:{name:'Main Stable Aisle',img:'01_main_stable_aisle.png',nav:[['◀ Farrier & Hoof Care','equine_farrier'],['▲ Exam & Diagnostics','equine_exam'],['Rehabilitation ▶','equine_rehab']],stations:[
 ['stalls','Horse Stalls',27,27,449,625,'Inspect stall design, bedding, sanitation, ventilation, and equine housing welfare.','housing'],
 ['tack','Tack & Grooming',1224,280,1663,672,'Inspect tack, grooming equipment, and handling safety.','groom'],
 ['hallway','Examination Wing',520,314,1161,665,'Walk through the red doors to Examination & Diagnostics.','go:equine_exam']
 ]},
 equine_farrier:{name:'Farrier & Hoof Care',img:'02_farrier_hoof_care.png',nav:[['◀ Main Stable Aisle','farm_equine'],['Exam & Diagnostics ▶','equine_exam']],stations:[
 ['hoofboard','Hoof Anatomy Wall',921,281,1271,517,'Study the equine hoof wall, sole, frog, and internal structures.','hoof'],
 ['tools','Farrier Tool Wall',1251,262,1637,525,'Identify hoof nippers, rasp, hoof knife, and farrier tools.','tools'],
 ['hoofstand','Hoof Stand',1082,574,1366,814,'Review safe positioning and hoof support.','stand'],
 ['anvil','Anvil & Shoeing',1384,527,1650,775,'Review horseshoes, fitting, and safe shoeing fundamentals.','anvil'],
 ['aisle','Back to Main Aisle',387,258,848,560,'Return to the main stable.','go:farm_equine']
 ]},
 equine_exam:{name:'Equine Examination & Diagnostics',img:'03_exam_diagnostics.png',nav:[['◀ Main Stable Aisle','farm_equine'],['Rehabilitation ▶','equine_rehab'],['Clinical Barn','farm_clinical']],stations:[
 ['stocks','Standing Horse Examination',555,450,1050,739,'Equine standing examination and handling. The selected horse starts empty.','patient'],
 ['scale','Equine Scale',325,423,543,626,'Assess body weight and condition.','scale'],
 ['rads','Radiograph Viewer',1000,242,1231,368,'Open the diagnostic imaging learning room to interpret radiographs.','rads'],
 ['ultrasound','Ultrasound Station',1170,339,1362,637,'Open the imaging room for ultrasound practice.','ultrasound'],
 ['supplies','Exam Supplies',0,272,372,611,'Review equine physical examination equipment.','supplies']
 ]},
 equine_rehab:{name:'Equine Rehabilitation & Lameness',img:'04_rehab_lameness.png',nav:[['◀ Examination & Diagnostics','equine_exam'],['Main Stable Aisle ▶','farm_equine']],stations:[
 ['treadmill','Rehabilitation Treadmill',970,382,1623,827,'Review rehabilitation and treadmill safety.','treadmill'],
 ['ground','Ground Pole Station',295,568,645,854,'Explore walking poles, gait and proprioception exercises.','ground'],
 ['therapy','Rehabilitation Equipment',62,327,430,591,'Identify physiotherapy aids and appropriate uses.','therapy'],
 ['gait','Gait Reference',1425,177,1627,357,'Practice lameness and gait observation concepts.','gait']
 ]} 
};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function selectedHorseArt(key){
 // Only clinical stations show a selected horse. The Main Stable Aisle already
 // has permanent illustrated stall horses, so it never adds a patient sprite.
 const horse=window.VPQ_FARM_SELECTED_PATIENT?.('farm_equine');
 if(!horse||!horse.src)return '';
 const slots={
  // Selected horse is displayed in the Examination & Diagnostics stocks only.
  equine_exam:{x:672,y:432,w:260,h:322}
 };
 const slot=slots[key];if(!slot)return '';
 const label=esc(horse.name||'Selected horse');
 return '<g class="vpqEquinePatient" aria-label="Selected horse: '+label+'" pointer-events="none">'+
 '<image href="'+esc(horse.src)+'" x="'+slot.x+'" y="'+slot.y+'" width="'+slot.w+'" height="'+slot.h+'" preserveAspectRatio="xMidYMax meet"/>'+
 '</g>';
}
function art(key){
 const d=defs[key];if(!d)return null;
 return '<svg class="vpqEquineScene" viewBox="0 0 1672 941" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="'+esc(d.name)+'">'+
 '<image href="'+d.img+'" width="1672" height="941" preserveAspectRatio="none" aria-hidden="true"/>'+
 selectedHorseArt(key)+
 d.stations.map(([id,name,x1,y1,x2,y2])=>'<rect class="vpqEquineHotspot" data-vpq-equine-station="'+id+'" data-vpq-equine-room="'+key+'" x="'+x1+'" y="'+y1+'" width="'+(x2-x1)+'" height="'+(y2-y1)+'" rx="18" role="button" tabindex="0" aria-label="'+esc(name)+'"><title>'+esc(name)+'</title></rect>').join('')+'</svg>'+
 '<div class="vpqEquineNav" aria-label="Equine room navigation">'+
 '<button type="button" data-vpq-equine-go="farm">🌾 Farm Campus</button>'+
 d.nav.map(([label,target])=>'<button type="button" data-vpq-equine-go="'+target+'">'+esc(label)+'</button>').join('')+
 (key==='farm_equine'?'':'<button type="button" data-vpq-equine-patient="1">🐴 Select horse</button>')+'</div>';
}
const css=document.createElement('style');
css.id='vpqEquineLayersCSS';
css.textContent=`
#stage[data-room="farm_equine"] .vpqEquineScene,
#stage[data-room^="equine_"] .vpqEquineScene{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:auto}
#stage .vpqEquineScene>image{pointer-events:none}
#stage .vpqEquineHotspot{pointer-events:all;cursor:pointer;fill:#b59ddc;fill-opacity:0;stroke:#8962c5;stroke-opacity:0;stroke-width:7;transition:fill-opacity .15s,stroke-opacity .15s;outline:none}
#stage .vpqEquineHotspot:is(:hover,:focus-visible,.vpqEquineNear){fill-opacity:.16;stroke-opacity:.9;filter:drop-shadow(0 0 8px #c1a4ed)}
#stage .vpqEquineNav{position:absolute;z-index:14;bottom:5px;left:1%;right:1%;display:flex;justify-content:center;gap:6px;flex-wrap:wrap;pointer-events:none}
#stage .vpqEquineNav button{pointer-events:auto;cursor:pointer;padding:7px 10px;border:2px solid #bdaddb;border-radius:12px;background:#fff9f2ec;color:#604982;font-size:clamp(10px,1.2vw,14px);font-weight:700;box-shadow:0 2px 3px #3b2c5522}
#stage .vpqEquineNav button:hover,#stage .vpqEquineNav button:focus-visible{background:#ebdcff;border-color:#906fca}
#stage:is([data-room="farm_equine"],[data-room^="equine_"]) .prop,
#stage:is([data-room="farm_equine"],[data-room^="equine_"]) .roomBanner{display:none!important}
`;
document.head.appendChild(css);
window.VPQ_EQUINE={defs,roomArt:art,room:key=>defs[key]||null,
nearest(key,percentX,depth){
 const d=defs[key];if(!d)return null;
 // Walking x is 7–93%; stations project to the ground plane, so use
 // horizontal approach distance and mild preference for scene-row depth.
 const px=percentX/100*1672;
 const result=d.stations.map(z=>{
 const mid=(z[2]+z[4])/2;
 const dx=Math.abs(mid-px);
 const nearDepth=z[3]<350?6:-2;
 const dy=Math.abs(depth-nearDepth);
 return {id:z[0],name:z[1],description:z[6],action:z[7],dx,score:dx+dy*8};
 }).sort((a,b)=>a.score-b.score)[0];
 return result&&result.dx<270?result:null;
}};
})();
