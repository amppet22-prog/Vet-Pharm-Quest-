/* Vet Pharm Quest — Poultry & Swine Centers layered scenes.
   Isolation rule: each ZIP has its own image, station definitions, and room ID.
   Approved illustrations are backgrounds, not selectable patient sprites.
   Do not replace the game's index.html with an asset-pack preview. */
(function(){
'use strict';
const defs={"farm_poultry":{"name":"Poultry Center","img":"01_poultry_center_approved.png","width":1671,"height":941,"nav":[["🌾 Farm Campus","farm"]],"hotspots":[["learning","Poultry Learning Board","poultry:learning",[88,245,312,529],"Husbandry, nutrition, poultry health, and production"],["flock","Chicken Coop & Flock Care","poultry:flock",[317,242,647,571],"Housing, flock observation, behavior, and welfare"],["rooster","Rooster & Adult Bird Observation","poultry:adult",[503,453,712,646],"Adult bird observations and external anatomy"],["incubator","Egg Handling & Incubation","poultry:eggs",[969,368,1153,598],"Egg handling and incubation concepts"],["brooder","Chick Brooder","poultry:brooder",[1099,467,1350,652],"Chick thermal environment and welfare"],["feed","Feed & Nutrition Shelf","poultry:feed",[1183,236,1356,456],"Poultry feed and nutrition management"],["anatomy","Avian Anatomy Posters","poultry:anatomy",[1375,233,1631,493],"External avian anatomy and anatomical reference"],["exam","Avian Examination & Biosecurity","poultry:exam",[1346,492,1631,687],"Clinical observation, protective equipment, hygiene, and handling"],["exit","Return to Farm Campus","go:farm",[679,272,976,577],"Farm Campus main yard"]]},"farm_swine":{"name":"Swine Center","img":"01_swine_center_approved.png","width":1672,"height":941,"nav":[["🌾 Farm Campus","farm"]],"hotspots":[["housing","Adult & Growing Pig Housing","swine:housing",[68,418,574,680],"Housing, behavior, welfare, growth stages"],["feed","Feed & Nutrition Storage","swine:nutrition",[278,219,482,411],"Feed storage and growth-stage nutrition"],["water_enrichment","Water, Feeding & Enrichment","swine:enrichment",[87,522,470,682],"Access to drinking water, feeder, enrichment"],["farrowing","Sow & Piglet Care","swine:farrowing",[600,432,954,689],"Farrowing, nursing, colostrum, newborn welfare"],["creep","Piglet Warm Creep Area","swine:creep",[941,409,1113,664],"Piglet creep environment, temperature and heat safety"],["health_supplies","Swine Clinical Supplies","swine:health",[1171,219,1430,481],"Swine disease prevention and health resources"],["examination","Examination Workbench","swine:exam",[1176,471,1525,689],"Pig health assessment and specimen-handling concepts"],["biosecurity","Biosecurity & PPE","swine:biosecurity",[1480,305,1653,637],"Clean-dirty workflow, protective clothing and dedicated footwear"]]}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function roomArt(key){
 const d=defs[key];if(!d)return null;
 const hotspots=d.hotspots.map(([id,name,action,rect])=>'<rect class="vpqSmallBarnHotspot" data-vpq-small-barn-station="'+esc(id)+'" x="'+rect[0]+'" y="'+rect[1]+'" width="'+(rect[2]-rect[0])+'" height="'+(rect[3]-rect[1])+'" rx="15" role="button" tabindex="0" aria-label="'+esc(name)+'"><title>'+esc(name)+'</title></rect>').join('');
 const nav=d.nav.map(([label,target])=>'<button type="button" data-vpq-small-barn-go="'+esc(target)+'">'+esc(label)+'</button>').join('');
 return '<svg class="vpqSmallBarnScene" viewBox="0 0 '+d.width+' '+d.height+'" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="'+esc(d.name)+'">'+
  '<image href="'+esc(d.img)+'" width="'+d.width+'" height="'+d.height+'" preserveAspectRatio="none" aria-hidden="true"/>'+hotspots+'</svg>'+
  '<div class="vpqSmallBarnNav" aria-label="'+esc(d.name)+' navigation">'+nav+'</div>';
}
const css=document.createElement('style');css.id='vpqSmallBarnLayersCSS';
css.textContent=`
#stage:is([data-room="farm_poultry"],[data-room="farm_swine"]) .vpqSmallBarnScene{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:auto}
#stage .vpqSmallBarnScene>image{pointer-events:none}
#stage .vpqSmallBarnHotspot{pointer-events:all;cursor:pointer;fill:#b69bd9;fill-opacity:0;stroke:#8455b4;stroke-width:7;stroke-opacity:0;transition:fill-opacity .15s,stroke-opacity .15s;outline:none}
#stage .vpqSmallBarnHotspot:is(:hover,:focus-visible,.vpqSmallBarnNear){fill-opacity:.15;stroke-opacity:.86;filter:drop-shadow(0 0 7px #d1b4f4)}
#stage .vpqSmallBarnNav{position:absolute;z-index:14;bottom:5px;left:1%;right:1%;display:flex;justify-content:center;gap:6px;flex-wrap:wrap;pointer-events:none}
#stage .vpqSmallBarnNav button{pointer-events:auto;cursor:pointer;padding:7px 11px;border:2px solid #c8b6df;border-radius:12px;background:#fffaf1ed;color:#614a83;font-size:clamp(10px,1.1vw,14px);font-weight:700}
#stage .vpqSmallBarnNav button:is(:hover,:focus-visible){background:#edddff;border-color:#9472c2}
#stage:is([data-room="farm_poultry"],[data-room="farm_swine"]) .prop,
#stage:is([data-room="farm_poultry"],[data-room="farm_swine"]) .roomBanner,
#stage:is([data-room="farm_poultry"],[data-room="farm_swine"]) .vpqFarmPatientOverlay{display:none!important}
`;
document.head.appendChild(css);
window.VPQ_SMALL_BARNS={defs,roomArt,room:key=>defs[key]||null,
 nearest(key,percentX,depth){
 const d=defs[key];if(!d)return null;
 const px=percentX/100*d.width;
 const ranked=d.hotspots.map(([id,name,action,rect,detail])=>{
  const dx=Math.abs((rect[0]+rect[2])/2-px);
  const dy=Math.abs(depth-(rect[1]<350?6:-2));
  return {id,name,action,rect,detail,dx,score:dx+dy*8};
 }).sort((a,b)=>a.score-b.score);
 return ranked[0]&&ranked[0].dx<270?ranked[0]:null;
 }
};
})();
