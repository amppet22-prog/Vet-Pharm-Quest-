/* Farm Campus image pilot — approved pastel background, 2026-11-29.
 * Non-destructive: replaces campus hub art only; existing farm interiors,
 * teaching cases, save state, patients and companion systems are unchanged.
 * The resident horse/cows/sheep/goat/pig/chickens are already in the PNG.
 */
(function(){
'use strict';
const farm=window.VPQ_FARM_CAMPUS;
if(!farm||farm.imageLayerPilot)return;
const previous=farm.roomArt.bind(farm);
const hotspots=[
 ['equine','Equine Center','farm_equine',233,282,222,115],
 ['barn','Main Teaching Barn','farm_clinical',553,145,550,296],
 ['bovine','Bovine Center','farm_bovine',1225,291,221,105],
 ['farrier','Farrier & Hoof Care','equine_farrier',84,490,271,117],
 ['clinical','Clinical Skills & Procedures','farm_clinical',426,481,269,130],
 ['grooming','Grooming & Care','farm_pasture',968,486,266,124],
 ['ruminants','Small Ruminants','farm_ruminants',1338,491,250,124],
 ['swine','Swine Center','farm_swine',111,716,328,109],
 ['poultry','Poultry Center','farm_poultry',1205,710,401,119]
];
const escape=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
farm.roomArt=function(room){
 if(room!=='farm')return previous(room);
 return '<svg class="vpqFarmImageScene" viewBox="0 0 1673 940" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="Illustrated Farm Campus; select a building to enter">'+
 '<image href="Pastel Farm Campus Teaching Center.png" width="1673" height="940" preserveAspectRatio="none" aria-hidden="true" />'+
 hotspots.map(([key,label,target,x,y,w,h])=>{
 // The Main Teaching Barn has a much wider footprint than its doorway.
 // Match its roof + facade instead of showing a misaligned tiny rectangle.
 // The path remains inside its illustrated footprint and separate from other buildings.
 const position=key==='barn'
   ? 'd="M 553 260 L 650 236 L 828 145 L 1007 236 L 1103 260 L 1103 441 L 553 441 Z"'
   : 'x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="16"';
 const shape=key==='barn'?'path':'rect';
 return '<'+shape+' data-vpq-farmgo="'+target+'" data-farm-entrance="'+key+'" '+position+' fill="transparent" stroke="transparent" stroke-width="4" role="button" tabindex="0" aria-label="Enter '+escape(label)+'"><title>'+escape(label)+'</title></'+shape+'>';
 }).join('')+
 '</svg>';
};
farm.imageLayerPilot=true;
const style=document.createElement('style');
style.id='vpqFarmImagePilotStyles';
style.textContent=[
 '#stage[data-room="farm"] .vpqFarmImageScene{position:absolute;inset:0;display:block;width:100%;height:100%;pointer-events:auto}',
 '#stage[data-room="farm"] .vpqFarmImageScene image{pointer-events:none}',
 '#stage[data-room="farm"] .vpqFarmImageScene [data-vpq-farmgo]{cursor:pointer;pointer-events:all;outline:none}',
 '#stage[data-room="farm"] .vpqFarmImageScene [data-vpq-farmgo]{transition:stroke .15s ease,fill-opacity .15s ease,filter .15s ease}',
 '#stage[data-room="farm"] .vpqFarmImageScene [data-vpq-farmgo]:is(:focus-visible,:hover,.vpqFarmNearby){stroke:#a080d4;stroke-width:7;fill:#d9c3f5;fill-opacity:.19;filter:drop-shadow(0 0 8px #b89dea)}',
 '#stage[data-room="farm"] .prop,#stage[data-room="farm"] .roomBanner{display:none!important}',
 '#stage[data-room="farm"]::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:15;background:url("02_farm_foreground_fences.png") center center / contain no-repeat}',
 '#stage[data-room="farm"] .scene{overflow:visible}',
].join('\n');
document.head.appendChild(style);
})();
