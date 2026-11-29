/* Vet Pharm Quest — Small Ruminants & Camelids layered scenes, 2026-11-29.
 * Artwork and hotspots are deliberately separate. This does not alter lesson
 * banks, character ownership, cloud saves, or cosmetic unlocks.
 * Geometry follows the reviewed room_manifest.json at 1672 × 941.
 */
(function(){
'use strict';
const defs={"farm_ruminants":{"name":"Main Barn & Animal Care","img":"01_small_ruminants_main_barn.png","hotspots":[{"id":"goat_pen","name":"Goat & Kid Pen","action":"study:goats","rect":[245,350,465,604]},{"id":"sheep_pen","name":"Sheep & Lamb Pen","action":"study:sheep","rect":[470,345,672,610]},{"id":"camelid_pen","name":"Llamas & Alpacas","action":"study:camelids","rect":[990,325,1398,601]},{"id":"husbandry_door","name":"Husbandry / Nutrition / Dairy","action":"go:farm_ruminant_husbandry","rect":[0,250,207,596]},{"id":"handling_door","name":"Handling / Hoof / Fiber","action":"go:farm_ruminant_handling","rect":[1462,255,1672,606]},{"id":"campus_door","name":"Farm Campus","action":"go:farm","rect":[677,286,978,578]},{"id":"care_cart","name":"Animal Care Supplies","action":"study:animal_care","rect":[1157,589,1446,785]}],"navigation":{"left":"farm_ruminant_husbandry","right":"farm_ruminant_handling","rear":"farm"}},"farm_ruminant_husbandry":{"name":"Husbandry, Nutrition & Dairy","img":"02_husbandry_nutrition_dairy.png","hotspots":[{"id":"forage_bins","name":"Forage & Feed Samples","action":"study:forage","rect":[65,405,518,652]},{"id":"nutrition_board","name":"Nutrition & Body Condition","action":"study:nutrition","rect":[396,273,665,470]},{"id":"sample_table","name":"Forage Comparison Table","action":"study:feed_samples","rect":[212,600,663,834]},{"id":"milking_setup","name":"Goat / Sheep Dairy Basics","action":"study:dairy","rect":[1078,425,1464,652]},{"id":"neonatal_cart","name":"Neonatal Feeding & Colostrum","action":"study:neonatal","rect":[1266,607,1606,858]},{"id":"main_door","name":"Return to Main Barn","action":"go:farm_ruminants","rect":[688,265,983,578]}],"navigation":{"rear":"farm_ruminants"}},"farm_ruminant_handling":{"name":"Handling, Hoof & Fiber Care","img":"03_handling_hoof_fiber.png","hotspots":[{"id":"goat_handling","name":"Goat Handling Pen","action":"study:goat_handling","rect":[24,380,326,701]},{"id":"sheep_handling","name":"Sheep Handling Pen","action":"study:sheep_handling","rect":[317,403,610,708]},{"id":"halter_board","name":"Halters & Safe Restraint","action":"study:halter","rect":[30,250,325,426]},{"id":"hoof_tools","name":"Hoof-care Equipment","action":"study:hoof","rect":[961,351,1227,652]},{"id":"camelid_handling","name":"Camelid Handling Pen","action":"study:camelid_handling","rect":[1190,352,1513,639]},{"id":"fiber_table","name":"Wool / Fiber Station","action":"study:fiber","rect":[1197,588,1646,827]},{"id":"main_door","name":"Return to Main Barn","action":"go:farm_ruminants","rect":[633,270,977,596]}],"navigation":{"rear":"farm_ruminants"}}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels={farm_ruminants:'Small Ruminants & Camelids',farm_ruminant_husbandry:'Husbandry, Nutrition & Dairy',farm_ruminant_handling:'Handling, Hoof & Fiber Care'};
function roomArt(key){
 const d=defs[key];if(!d)return null;
 const nav=key==='farm_ruminants'
  ?[['🌾 Farm Campus','farm'],['◀ Husbandry & Dairy','farm_ruminant_husbandry'],['Handling & Hoof Care ▶','farm_ruminant_handling']]
  :[['↩ Main Barn','farm_ruminants'],['🌾 Farm Campus','farm']];
 return '<svg class="vpqRuminantScene" viewBox="0 0 1672 941" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="'+esc(labels[key])+'">'+
   '<image href="'+esc(d.img)+'" width="1672" height="941" preserveAspectRatio="none" aria-hidden="true"/>'+
   d.hotspots.map(h=>'<rect class="vpqRuminantHotspot" data-vpq-ruminant-station="'+esc(h.id)+'" x="'+h.rect[0]+'" y="'+h.rect[1]+'" width="'+(h.rect[2]-h.rect[0])+'" height="'+(h.rect[3]-h.rect[1])+'" rx="15" tabindex="0" role="button" aria-label="'+esc(h.name)+'"><title>'+esc(h.name)+'</title></rect>').join('')+
   '</svg><div class="vpqRuminantNav" aria-label="Small ruminants room navigation">'+
   nav.map(([label,target])=>'<button type="button" data-vpq-ruminant-go="'+esc(target)+'">'+esc(label)+'</button>').join('')+
   '</div>';
}
const css=document.createElement('style');
css.id='vpqRuminantLayersCSS';
css.textContent=`
#stage[data-room="farm_ruminants"] .vpqRuminantScene,
#stage[data-room="farm_ruminant_husbandry"] .vpqRuminantScene,
#stage[data-room="farm_ruminant_handling"] .vpqRuminantScene{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:auto}
#stage .vpqRuminantScene>image{pointer-events:none}
#stage .vpqRuminantHotspot{pointer-events:all;cursor:pointer;fill:#b69bd9;fill-opacity:0;stroke:#855ab5;stroke-width:7;stroke-opacity:0;transition:fill-opacity .15s,stroke-opacity .15s;outline:none}
#stage .vpqRuminantHotspot:is(:hover,:focus-visible,.vpqRuminantNear){fill-opacity:.15;stroke-opacity:.85;filter:drop-shadow(0 0 7px #d3b4f4)}
#stage .vpqRuminantNav{position:absolute;z-index:14;bottom:5px;left:1%;right:1%;display:flex;justify-content:center;gap:6px;flex-wrap:wrap;pointer-events:none}
#stage .vpqRuminantNav button{pointer-events:auto;cursor:pointer;padding:6px 11px;border:2px solid #c7b8e0;border-radius:12px;background:#fffaf1ed;color:#604982;font-size:clamp(10px,1.1vw,14px);font-weight:700}
#stage .vpqRuminantNav button:is(:hover,:focus-visible){background:#edddff;border-color:#9472c2}
#stage:is([data-room="farm_ruminants"],[data-room="farm_ruminant_husbandry"],[data-room="farm_ruminant_handling"]) .prop,
#stage:is([data-room="farm_ruminants"],[data-room="farm_ruminant_husbandry"],[data-room="farm_ruminant_handling"]) .roomBanner,
#stage:is([data-room="farm_ruminants"],[data-room="farm_ruminant_husbandry"],[data-room="farm_ruminant_handling"]) .vpqFarmPatientOverlay{display:none!important}
`;
document.head.appendChild(css);
window.VPQ_RUMINANTS={defs,roomArt,room:key=>defs[key]||null,
 nearest(key,percentX,depth){
  const d=defs[key];if(!d)return null;
  const px=percentX/100*1672;
  const results=d.hotspots.map(h=>{
   const mx=(h.rect[0]+h.rect[2])/2,dx=Math.abs(px-mx);
   // Approach geometry mirrors the existing Equine Center controls.
   const dy=Math.abs(depth-(h.rect[1]<350?6:-2));
   return {...h,dx,score:dx+dy*8};
  }).sort((a,b)=>a.score-b.score);
  return results[0]&&results[0].dx<270?results[0]:null;
 }
};
})();
