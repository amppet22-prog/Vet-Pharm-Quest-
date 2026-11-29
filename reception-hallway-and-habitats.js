/* Connected reception annexes and blueprint. Original vector room art. */
window.VPQ_RECEPTION_WINGS=function(api){
'use strict';
const {state,rooms}=api,stage=document.getElementById('stage'),prior=window.VPQ_SCENERY.roomArt.bind(window.VPQ_SCENERY);
const catBehavior=window.VPQ_MEET_CATS?.({state,showModal:api.showModal,persist:api.persist,updateHUD:api.updateHUD,modalBody:api.modalBody});
const catEnrichment=window.VPQ_CAT_ENRICHMENT?.({state,showModal:api.showModal,persist:api.persist,updateHUD:api.updateHUD,modalBody:api.modalBody,behavior:catBehavior});
const destinations={vpqGoHallway:'hallway',vpqGoCat:'catcorner',vpqGoYard:'yardview',vpqWingLobby:'reception',vpqWingExam:'exam',vpqWingTreatment:'treatment',vpqWingSurgery:'surgery',vpqWingIsolation:'isolation',vpqWingClinpath:'clinpath',vpqWingImaging:'imaging'};
const slots={
hallway:[['🩺 Exam','vpqWingExam',10],['❤️ Treatment','vpqWingTreatment',27],['🩺 Surgery','vpqWingSurgery',44],['🛡️ Isolation','vpqWingIsolation',61],['🔬 Advanced','vpqWingClinpath',78],['🩻 Imaging','vpqWingImaging',93]],
catcorner:[['🩺 Cat Care','vpqCatCare',15],['🐈 Meet Cats','vpqCatView',39],['🎨 Customize','vpqCatCustomize',64],['🐈 Place Cats','vpqCatPlacePets',88]],
yardview:[['🌸 Sniff Garden','vpqDogSniff',15],['🦴 Agility Zone','vpqDogMove',36],['🐕 Open Play','vpqDogOpen',56],['💧 Rest & Tunnel','vpqDogRest',78]]
};
for(const [room,arr] of Object.entries(slots))rooms[room]={name:room==='hallway'?'Reception · Clinical Hallway':room==='catcorner'?'Reception Cat Corner':'Kennel · Expanded Dog Play Yard',color:'#f4eefa',banner:'EXTENDED HOSPITAL',decor:[],props:arr.map(([label,action,x])=>({x,label,action,emoji:label.slice(0,2),bubble:'Interact'}))};
// Empty, stable anchor coordinates for FUTURE user-selected dog occupants.
// Decorative stock dogs are intentionally not hard-coded into the yard SVG.
window.VPQ_DOG_YARD_LAYOUT=Object.freeze({
 zones:Object.freeze(['sniff','agility','open','quiet']),
 placements:Object.freeze([
  {id:'sniff-a',zone:'sniff',x:12,y:74},{id:'sniff-b',zone:'sniff',x:21,y:69},
  {id:'agility-a',zone:'agility',x:33,y:75},{id:'agility-b',zone:'agility',x:43,y:74},
  {id:'open-a',zone:'open',x:57,y:72},{id:'open-b',zone:'open',x:66,y:77},
  {id:'quiet-a',zone:'quiet',x:80,y:78},{id:'quiet-b',zone:'quiet',x:91,y:76},
  {id:'sniff-c',zone:'sniff',x:15,y:88},{id:'agility-c',zone:'agility',x:38,y:88},
  {id:'open-c',zone:'open',x:63,y:89},{id:'quiet-c',zone:'quiet',x:84,y:89}
 ])
});
// Stationary decorative yard occupants are independent from the selected follower.
const yardPositions=window.VPQ_DOG_YARD_LAYOUT.placements;
const yardEsc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c]));
function yardOwnedDogs(){return typeof window.VPQ_YARD_OWNED_DOGS==='function'?window.VPQ_YARD_OWNED_DOGS():[]}
function yardPlacements(){
 if(!state.vpqYardDogs||typeof state.vpqYardDogs!=='object'||Array.isArray(state.vpqYardDogs))state.vpqYardDogs={};
 return state.vpqYardDogs;
}
function yardPetArt(){
 const owned=yardOwnedDogs(),byId=new Map(owned.map(d=>[d.id,d]));
 const selected=window.VPQ_YARD_ACTIVE_DOG_ID?.();
 const placed=yardPlacements();
 return yardPositions.map(p=>{
  const pet=byId.get(placed[p.id]);
  // The currently equipped follower is not drawn twice in the same room.
  if(!pet||pet.id===selected)return '';
  const x=p.x*10,y=p.y*5;
  const scale=p.zone==='quiet'?.91:p.zone==='open'?1.03:1;
  const w=Math.round(64*scale),h=Math.round(73*scale);
  const px=x-w/2,py=y-h+7;
  const label=yardEsc(pet.name.slice(0,18));
  const url=yardEsc(pet.src);
  return '<g class="vpqYardPlacedDog" aria-label="Placed companion '+label+'" pointer-events="none">'+
   '<ellipse cx="'+x+'" cy="'+(y+4)+'" rx="'+Math.round(w*.37)+'" ry="8" fill="#527d73" opacity=".20"/>'+
   '<image href="'+url+'" x="'+px+'" y="'+py+'" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMax meet"/>'+
   '<rect x="'+(x-35)+'" y="'+(y+6)+'" width="70" height="17" rx="8" fill="#fffdf6" fill-opacity=".93" stroke="#a2caba" stroke-width="1.5"/>'+
   '<text x="'+x+'" y="'+(y+18)+'" text-anchor="middle" font-family="Arial" font-size="10" font-weight="800" fill="#47776d">'+label+'</text></g>';
 }).join('');
}
function yardUpdatePreview(select){
 if(!select)return;
 const row=select.closest('[data-vpqyardrow]');
 const photo=row?.querySelector('[data-vpqyardpreview]');
 if(!photo)return;
 const chosen=yardOwnedDogs().find(d=>d.id===select.value);
 if(chosen){
  photo.src=chosen.src;photo.alt=chosen.name+' companion preview';photo.hidden=false;
 }else{photo.removeAttribute('src');photo.alt='Empty yard spot';photo.hidden=true}
}
function yardPlaceModal(){
 const owned=yardOwnedDogs(),current=yardPlacements(),active=window.VPQ_YARD_ACTIVE_DOG_ID?.();
 const label={sniff:'Sniff Garden',agility:'Low-impact Agility',open:'Open Play',quiet:'Quiet Retreat'};
 const opts=owned.map(d=>'<option value="'+yardEsc(d.id)+'">'+yardEsc(d.name)+(d.id===active?' (active follower)':'')+'</option>').join('');
 const spotsMap='<div style="position:relative;width:100%;aspect-ratio:1000/660;border:2px solid #b6cfc8;border-radius:15px;overflow:hidden;background:#d6efdf;margin:10px 0 14px">'+
 '<img src="approved_dog_yard_background.png" alt="Approved dog kennel yard, choose an available dog placement spot" style="display:block;width:100%;height:100%;object-fit:fill">'+
 yardPositions.map(p=>'<button type="button" data-vpqyardspotfocus="'+yardEsc(p.id)+'" aria-label="Select '+yardEsc(label[p.zone])+' position" title="'+yardEsc(label[p.zone])+'" style="position:absolute;left:'+p.x+'%;top:'+(p.y*500/660)+'%;transform:translate(-50%,-50%);width:clamp(21px,3.5vw,34px);height:clamp(21px,3.5vw,34px);padding:0;border-radius:50%;border:2px solid #fff;background:'+(current[p.id]?'#b2edca':'#fff4c3')+';color:#5b4671;box-shadow:0 2px 6px #34283e9e;font-size:12px;font-weight:900;cursor:pointer">'+(current[p.id]?'🐕':'＋')+'</button>').join('')+'</div>';
 const cards=yardPositions.map((p,i)=>'<div data-vpqyardrow="'+p.id+'" style="display:grid;grid-template-columns:84px minmax(145px,1fr) auto;gap:9px;align-items:center;background:#f4faf6;border:1px solid #c7dccb;border-radius:12px;padding:10px">'+
 '<div style="width:80px;height:90px;border-radius:12px;background:#e4f2e9;display:grid;place-items:center;overflow:hidden"><img data-vpqyardpreview="'+p.id+'" hidden alt="Dog preview" style="width:75px;height:82px;object-fit:contain"/></div>'+
 '<label style="font-size:12px;font-weight:800">'+label[p.zone]+' '+((i%3)+1)+'<select data-vpqyardselect="'+p.id+'" aria-label="Dog for '+label[p.zone]+'" style="display:block;width:100%;margin-top:5px;padding:9px;border:1px solid #abc7c4;border-radius:8px"><option value="">Empty / remove</option>'+opts+'</select></label>'+
 '<button type="button" data-vpqyardassign="'+p.id+'" style="padding:8px;border-radius:9px">Save spot</button></div>').join('');
 api.showModal('🐕 Place Your Dogs',
 '<p>Choose a marker on the approved yard map, then select a purchased dog and save the spot. Your walking companion is not duplicated.</p>'+spotsMap+
 (!owned.length?'<p>No owned dogs with ready artwork were found in the current companion collection.</p>':'<div style="display:grid;gap:9px">'+cards+'</div>')+
 '<p class="tiny">'+yardPositions.length+' kennel and yard places. A dog cannot occupy two spaces at once. The active follower is not duplicated.</p>');
 api.modalBody.querySelectorAll('[data-vpqyardselect]').forEach(el=>{
  if(owned.some(d=>d.id===current[el.dataset.vpqyardselect]))el.value=current[el.dataset.vpqyardselect];
  yardUpdatePreview(el);
 });
}
function yardAssign(slot,id){
 if(!yardPositions.some(p=>p.id===slot))return;
 const dogs=yardOwnedDogs(),placed=yardPlacements();
 if(id&&!dogs.some(d=>d.id===id))return;
 if(id){for(const key of Object.keys(placed))if(placed[key]===id)delete placed[key];placed[slot]=id;}
 else delete placed[slot];
 api.persist();
 if(stage.dataset.room==='yardview')api.renderRoom();
 yardPlaceModal();
}
// Cat Studio displays only cats the player has purchased or unlocked.
// Positions are aligned to the approved 1000×500 Catio background.
const catSpots=[
 {id:'perch-left',label:'Left climbing shelf',group:'Climbing & window',x:30,y:29,scale:.58},
 {id:'perch-center',label:'Right wall lower shelf',group:'Climbing & window',x:79,y:36,scale:.57},
 {id:'window',label:'Window cushion',group:'Climbing & window',x:52,y:59,scale:.68},
 {id:'rest-left',label:'Left resting floor',group:'Quiet spots',x:33,y:83,scale:.84},
 {id:'floor',label:'Open exploration floor',group:'Floor & enrichment',x:45,y:90,scale:.86},
 {id:'rest-right',label:'Right quiet corner',group:'Quiet spots',x:91,y:84,scale:.84},
 {id:'bridge',label:'Right bridge',group:'Climbing & window',x:75,y:26,scale:.53},
 {id:'window-low',label:'Window-seat floor',group:'Quiet spots',x:63,y:76,scale:.72},
 {id:'hide-left',label:'Left hideaway',group:'Quiet spots',x:27,y:75,scale:.70},
 {id:'play-right',label:'Toy / enrichment floor',group:'Floor & enrichment',x:67,y:88,scale:.82}
];
function ownedCats(){return window.VPQ_STUDIO_OWNED_CATS?.()||[]}
function catSaved(){if(!state.vpqStudioCats||typeof state.vpqStudioCats!=='object'||Array.isArray(state.vpqStudioCats))state.vpqStudioCats={};return state.vpqStudioCats}
function catArt(){
 const cats=new Map(ownedCats().map(c=>[c.id,c])),saved=catSaved(),active=window.VPQ_STUDIO_ACTIVE_CAT_ID?.();
 const layered=!!window.VPQ_CATIO_LIVE_LAYER?.enabled();
 return catSpots.map(p=>{
  const c=cats.get(saved[p.id]);if(!c||c.id===active)return '';
  const x=p.x*10,y=p.y*5,w=Math.round((layered?76:68)*p.scale),h=Math.round((layered?86:77)*p.scale),name=yardEsc(c.name.slice(0,18));
  return '<g pointer-events="none" aria-label="Selected cat '+name+'"><title>'+name+' · '+yardEsc(p.label)+'</title><ellipse cx="'+x+'" cy="'+(y+3)+'" rx="'+Math.round(w*.32)+'" ry="4" fill="#786985" opacity=".15"/><image href="'+yardEsc(c.src)+'" x="'+(x-w/2)+'" y="'+(y-h+4)+'" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMax meet"/></g>';
 }).join('');
}
function catUpdatePreview(select){
 const row=select.closest('[data-vpqcatrow]');
 const img=row?.querySelector('[data-vpqcatpreview]');
 const name=row?.querySelector('[data-vpqcatname]');
 const selected=ownedCats().find(c=>c.id===select.value);
 if(img){if(selected){img.src=selected.src;img.alt=selected.name+' cat artwork preview';img.hidden=false}else{img.removeAttribute('src');img.hidden=true}}
 if(name)name.textContent=selected?selected.name:'Empty spot';
}
function catPlaceModal(){
 const cats=ownedCats(),saved=catSaved(),active=window.VPQ_STUDIO_ACTIVE_CAT_ID?.();
 const opts=cats.map(c=>'<option value="'+yardEsc(c.id)+'">'+yardEsc(c.name)+(c.id===active?' (active follower — not duplicated)':'')+'</option>').join('');
 const spotsMap='<div style="position:relative;width:100%;aspect-ratio:2/1;border:2px solid #c7a6ce;border-radius:15px;overflow:hidden;background:#e9d0eb;margin:12px 0 16px">'+
 '<img src="catio_approved_base_reference.png" alt="Cat Studio room layout" style="width:100%;height:100%;object-fit:fill">'+
 catSpots.map(p=>{
  const selected=cats.find(c=>c.id===saved[p.id]);
  return '<button type="button" data-vpqcatspotfocus="'+yardEsc(p.id)+'" aria-label="Select '+yardEsc(p.label)+'" title="'+yardEsc(p.label)+'" style="position:absolute;left:'+p.x+'%;top:'+p.y+'%;transform:translate(-50%,-50%);width:clamp(20px,3.5vw,34px);height:clamp(20px,3.5vw,34px);padding:0;border-radius:50%;border:2px solid #fff;background:'+(selected?'#b2edca':'#fff4c3')+';color:#5b4671;box-shadow:0 2px 6px #34283e9e;font-size:12px;font-weight:900">'+(selected?'🐈':'＋')+'</button>';
 }).join('')+'</div>';

 const groups=['Climbing & window','Quiet spots','Floor & enrichment'];
 const cards=groups.map(group=>'<section style="margin:12px 0"><h3 style="margin:8px 0;color:#73528b;font-size:15px">'+yardEsc(group)+'</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(218px,1fr));gap:9px">'+catSpots.filter(p=>p.group===group).map(p=>
 '<div data-vpqcatrow="'+p.id+'" style="padding:10px;background:#fcf7fd;border:1px solid #dbc5dd;border-radius:13px;display:grid;grid-template-columns:63px minmax(0,1fr);gap:8px;align-items:center">'+
 '<div style="height:74px;width:62px;background:#eee3f2;border-radius:12px;display:grid;place-items:center"><img data-vpqcatpreview="'+p.id+'" hidden alt="Cat artwork preview" style="width:58px;height:70px;object-fit:contain"/></div>'+
 '<div style="min-width:0"><label style="display:block;font-size:12px;font-weight:900;color:#674980">'+yardEsc(p.label)+'</label>'+
 '<small data-vpqcatname="'+p.id+'" style="display:block;color:#806b88;font-size:11px;margin:2px 0">Empty spot</small>'+
 '<select aria-label="'+yardEsc(p.label)+' cat" data-vpqcatselect="'+p.id+'" style="width:100%;max-width:100%;min-width:0;padding:7px;border:1px solid #c9b7d0;border-radius:8px;font-size:12px"><option value="">Empty / remove</option>'+opts+'</select>'+
 '<button type="button" data-vpqcatassign="'+p.id+'" style="margin-top:6px;padding:6px 10px;border-radius:9px;font-size:12px">Save spot</button></div></div>').join('')+'</div></section>').join('');
 api.showModal('🐈 Place Your Purchased Cats',
 '<p>Tap a marker on the room map, then select a purchased cat and save its spot. A cat can occupy only one spot at a time. Your active follower is not duplicated.</p>'+spotsMap+
 (!cats.length?'<p>No owned cats with ready artwork were found. Unlock a cat in Companions first.</p>':cards)+
 '<p class="tiny">These are saved room residents, not extra active followers. Placements are cosmetic and do not change ownership or coin balances.</p>');
 api.modalBody.querySelectorAll('[data-vpqcatselect]').forEach(el=>{
  if(cats.some(c=>c.id===saved[el.dataset.vpqcatselect]))el.value=saved[el.dataset.vpqcatselect];
  catUpdatePreview(el);
 });
}
function catAssign(slot,id){
 if(!catSpots.some(s=>s.id===slot))return;
 const cats=ownedCats(),saved=catSaved();
 if(id&&!cats.some(c=>c.id===id))return;
 if(id){for(const k of Object.keys(saved))if(saved[k]===id)delete saved[k];saved[slot]=id}else delete saved[slot];
 api.persist();if(stage.dataset.room==='catcorner')api.renderRoom();catPlaceModal();
}
const choices={
'cat-tree':['Cat climbing tree',40,'catcorner','🌳'],
'cat-wall':['Wall climbing shelves',50,'catcorner','🪜'],
'cat-toys':['Feather and yarn toys',20,'catcorner','🧶'],
'cat-extra':['Extra illustrated cats',35,'catcorner','🐈'],
'yard-toys':['Play-yard toys',25,'yardview','🎾'],
'yard-agility':['Agility ramp and tunnel',45,'yardview','🦴']
};

// Added Cat Studio cosmetic catalog; art is already present in the repository root.
// Existing legacy item IDs and purchased items remain unchanged.
const catStudioCatalog=[["cat_tower_lavender_vine","Test Batch — Tower Lavender Vine",0,1,"cat_tower_lavender_vine.png","tower"],["cat_tower_sage_cream","Test Batch — Tower Sage Cream",130,4,"cat_tower_sage_cream.png","tower"],["cat_tower_pink_blossom","Test Batch — Tower Pink Blossom",170,5,"cat_tower_pink_blossom.png","tower"],["cat_tower_teal_oasis","Test Batch — Tower Teal Oasis",210,6,"cat_tower_teal_oasis.png","tower"],["cat_tower_rustic_woodland","Test Batch — Tower Rustic Woodland",250,7,"cat_tower_rustic_woodland.png","tower"],["cat_tower_night_sky","Test Batch — Tower Night Sky",290,8,"cat_tower_night_sky.png","tower"],["cat_tower_autumn_harvest","Test Batch — Tower Autumn Harvest",330,9,"cat_tower_autumn_harvest.png","tower"],["cat_tower_rainbow_pride","Test Batch — Tower Rainbow Pride",370,10,"cat_tower_rainbow_pride.png","tower"],["cat_wall_shelves_left","Wall Shelves Left",25,2,"cat_wall_shelves_left.png","wall"],["cat_rope_bridge","Rope Bridge",35,2,"cat_rope_bridge.png","bridge"],["cat_round_cream_bed","Round Cream Bed",45,2,"cat_round_cream_bed.png","bed"],["cat_round_lavender_bed","Round Lavender Bed",55,2,"cat_round_lavender_bed.png","bed"],["cat_lavender_sofa","Lavender Sofa",65,3,"cat_lavender_sofa.png","bed"],["cat_paw_rug","Paw Rug",75,3,"cat_paw_rug.png","rug"],["cat_wand_yarn_toy","Wand Yarn Toy",85,3,"cat_wand_yarn_toy.png","toy"],["cat_wall_shelves","Wall Shelves",95,3,"cat_wall_shelves.png","wall"],["cat_round_window_perch","Round Window Perch",105,4,"cat_round_window_perch.png","perch"],["cat_window_seat","Window Seat",115,4,"cat_window_seat.png","bed"],["cat_pink_tunnel","Pink Tunnel",125,4,"cat_pink_tunnel.png","tunnel"],["cat_pink_cube","Pink Cube",135,4,"cat_pink_cube.png","hide"],["cat_water_feeder","Water Feeder",145,5,"cat_water_feeder.png","feeding"],["cat_rope_scratcher","Rope Scratcher",155,5,"cat_rope_scratcher.png","scratcher"],["cat_yarn_play_toys","Yarn Play Toys",165,5,"cat_yarn_play_toys.png","toy"]];

// Approved Nov 29 Cat Studio crop batches A/B/C; preserve old IDs and saves.
// Each is independently purchasable but occupies a fixed category slot.
const catStudioApprovedBatch=[["cat-approved-a01-wall-shelf-1","Wall Shelf 1 (A01)",70,3,"A01_wall_shelf_1.png","wall"],["cat-approved-a02-wall-shelf-2","Wall Shelf 2 (A02)",70,3,"A02_wall_shelf_2.png","wall"],["cat-approved-a03-wall-shelf-3","Wall Shelf 3 (A03)",70,3,"A03_wall_shelf_3.png","wall"],["cat-approved-a04-wall-shelf-4","Wall Shelf 4 (A04)",70,3,"A04_wall_shelf_4.png","wall"],["cat-approved-a05-wall-shelf-5","Wall Shelf 5 (A05)",70,3,"A05_wall_shelf_5.png","wall"],["cat-approved-a06-rope-bridge","Rope Bridge (A06)",95,4,"A06_rope_bridge.png","bridge"],["cat-approved-a07-stairs","Stairs (A07)",70,3,"A07_stairs.png","wall"],["cat-approved-a08-hex-wall-perch","Hex Wall Perch (A08)",100,4,"A08_hex_wall_perch.png","perch"],["cat-approved-a09-bubble-perch","Bubble Perch (A09)",100,4,"A09_bubble_perch.png","perch"],["cat-approved-a10-flower-wall-perch","Flower Wall Perch (A10)",100,4,"A10_flower_wall_perch.png","perch"],["cat-approved-a11-cat-ear-wall-bed","Cat Ear Wall Bed (A11)",100,4,"A11_cat_ear_wall_bed.png","perch"],["cat-approved-a12-round-wall-bed","Round Wall Bed (A12)",100,4,"A12_round_wall_bed.png","perch"],["cat-approved-a13-window-bed","Window Bed (A13)",100,4,"A13_window_bed.png","perch"],["cat-approved-a14-lavender-hammock","Lavender Hammock (A14)",90,4,"A14_lavender_hammock.png","hammock"],["cat-approved-a15-hanging-flowers-purple","Hanging Flowers Purple (A15)",65,3,"A15_hanging_flowers_purple.png","hanging"],["cat-approved-a16-hanging-flowers-pink","Hanging Flowers Pink (A16)",65,3,"A16_hanging_flowers_pink.png","hanging"],["cat-approved-a17-purple-tunnel","Purple Tunnel (A17)",75,5,"A17_purple_tunnel.png","tunnel"],["cat-approved-a18-green-tunnel","Green Tunnel (A18)",75,5,"A18_green_tunnel.png","tunnel"],["cat-approved-a19-cube-hideaway","Cube Hideaway (A19)",95,5,"A19_cube_hideaway.png","hide"],["cat-approved-a20-wooden-cube-hideaway","Wooden Cube Hideaway (A20)",95,5,"A20_wooden_cube_hideaway.png","hide"],["cat-approved-a21-round-cream-bed","Round Cream Bed (A21)",70,2,"A21_round_cream_bed.png","bed"],["cat-approved-a22-round-lavender-bed","Round Lavender Bed (A22)",70,2,"A22_round_lavender_bed.png","bed"],["cat-approved-a23-paw-bed","Paw Bed (A23)",70,2,"A23_paw_bed.png","bed"],["cat-approved-a24-lavender-sofa","Lavender Sofa (A24)",70,2,"A24_lavender_sofa.png","bed"],["cat-approved-a25-teepee","Teepee (A25)",95,5,"A25_teepee.png","hide"],["cat-approved-a26-round-cat-cave","Round Cat Cave (A26)",95,5,"A26_round_cat_cave.png","hide"],["cat-approved-a27-basket-bed","Basket Bed (A27)",70,2,"A27_basket_bed.png","bed"],["cat-approved-a28-paw-pillows","Paw Pillows (A28)",70,2,"A28_paw_pillows.png","bed"],["cat-approved-a29-leaf-hideaway","Leaf Hideaway (A29)",95,5,"A29_leaf_hideaway.png","hide"],["cat-approved-a30-scratcher-post","Scratcher Post (A30)",65,5,"A30_scratcher_post.png","scratcher"],["cat-approved-a31-mushroom-scratcher","Mushroom Scratcher (A31)",65,5,"A31_mushroom_scratcher.png","scratcher"],["cat-approved-a32-cactus-scratcher","Cactus Scratcher (A32)",65,5,"A32_cactus_scratcher.png","scratcher"],["cat-approved-a33-double-scratcher","Double Scratcher (A33)",65,5,"A33_double_scratcher.png","scratcher"],["cat-approved-a34-wave-scratcher","Wave Scratcher (A34)",65,5,"A34_wave_scratcher.png","scratcher"],["cat-approved-a35-scratch-ramp","Scratch Ramp (A35)",65,5,"A35_scratch_ramp.png","scratcher"],["cat-approved-a36-feeding-bowls","Feeding Bowls (A36)",55,1,"A36_feeding_bowls.png","feeding"],["cat-approved-a37-water-fountain","Water Fountain (A37)",55,1,"A37_water_fountain.png","feeding"],["cat-approved-a38-dry-food-dispenser","Dry Food Dispenser (A38)",55,1,"A38_dry_food_dispenser.png","feeding"],["cat-approved-a39-small-food-bowl","Small Food Bowl (A39)",55,1,"A39_small_food_bowl.png","feeding"],["cat-approved-a40-lavender-paw-rug","Lavender Paw Rug (A40)",55,5,"A40_lavender_paw_rug.png","rug"],["cat-approved-a41-cream-paw-rug","Cream Paw Rug (A41)",55,5,"A41_cream_paw_rug.png","rug"],["cat-approved-a42-flower-hideaway","Flower Hideaway (A42)",95,5,"A42_flower_hideaway.png","hide"],["cat-approved-a43-flower-garland-1","Flower Garland 1 (A43)",65,3,"A43_flower_garland_1.png","hanging"],["cat-approved-a44-flower-garland-2","Flower Garland 2 (A44)",65,3,"A44_flower_garland_2.png","hanging"],["cat-approved-a45-flower-garland-3","Flower Garland 3 (A45)",65,3,"A45_flower_garland_3.png","hanging"],["cat-approved-a46-potted-leafy-plant","Potted Leafy Plant (A46)",55,2,"A46_potted_leafy_plant.png","plant"],["cat-approved-a47-hanging-vines","Hanging Vines (A47)",65,3,"A47_hanging_vines.png","hanging"],["cat-approved-a48-lavender-pot","Lavender Pot (A48)",55,2,"A48_lavender_pot.png","plant"],["cat-approved-a49-flower-pot","Flower Pot (A49)",55,2,"A49_flower_pot.png","plant"],["cat-approved-a50-feather-wand","Feather Wand (A50)",40,1,"A50_feather_wand.png","toy"],["cat-approved-a51-yarn-ball-pink","Yarn Ball Pink (A51)",40,1,"A51_yarn_ball_pink.png","toy"],["cat-approved-a52-yarn-ball-teal","Yarn Ball Teal (A52)",40,1,"A52_yarn_ball_teal.png","toy"],["cat-approved-a53-mouse-toy","Mouse Toy (A53)",40,1,"A53_mouse_toy.png","toy"],["cat-approved-a54-kicker-toy","Kicker Toy (A54)",40,1,"A54_kicker_toy.png","toy"],["cat-approved-b01-shelf-1","Shelf 1 (B01)",70,3,"B01_shelf_1.png","wall"],["cat-approved-b02-shelf-2","Shelf 2 (B02)",70,3,"B02_shelf_2.png","wall"],["cat-approved-b03-shelf-3","Shelf 3 (B03)",70,3,"B03_shelf_3.png","wall"],["cat-approved-b04-shelf-4","Shelf 4 (B04)",70,3,"B04_shelf_4.png","wall"],["cat-approved-b05-hex-perch","Hex Perch (B05)",100,4,"B05_hex_perch.png","perch"],["cat-approved-b06-rope-bridge-long","Rope Bridge Long (B06)",95,4,"B06_rope_bridge_long.png","bridge"],["cat-approved-b07-rope-bridge-short","Rope Bridge Short (B07)",95,4,"B07_rope_bridge_short.png","bridge"],["cat-approved-b08-cat-ear-wall-bed","Cat Ear Wall Bed (B08)",100,4,"B08_cat_ear_wall_bed.png","perch"],["cat-approved-b09-bubble-wall-bed","Bubble Wall Bed (B09)",100,4,"B09_bubble_wall_bed.png","perch"],["cat-approved-b10-arch-wall-bed","Arch Wall Bed (B10)",100,4,"B10_arch_wall_bed.png","perch"],["cat-approved-b11-purple-hammock","Purple Hammock (B11)",90,4,"B11_purple_hammock.png","hammock"],["cat-approved-b12-macrame-hammock","Macrame Hammock (B12)",90,4,"B12_macrame_hammock.png","hammock"],["cat-approved-b13-woven-hanging-hide","Woven Hanging Hide (B13)",95,5,"B13_woven_hanging_hide.png","hide"],["cat-approved-b14-hanging-greenery-basket","Hanging Greenery Basket (B14)",65,3,"B14_hanging_greenery_basket.png","hanging"],["cat-approved-b15-hanging-greenery-vines","Hanging Greenery Vines (B15)",65,3,"B15_hanging_greenery_vines.png","hanging"],["cat-approved-b16-lavender-plant-pot","Lavender Plant Pot (B16)",55,2,"B16_lavender_plant_pot.png","plant"],["cat-approved-b17-green-pot","Green Pot (B17)",55,2,"B17_green_pot.png","plant"],["cat-approved-b18-pink-hydrangea-pot","Pink Hydrangea Pot (B18)",55,2,"B18_pink_hydrangea_pot.png","plant"],["cat-approved-b19-snake-plant-pot","Snake Plant Pot (B19)",55,2,"B19_snake_plant_pot.png","plant"],["cat-approved-b20-monstera-plant","Monstera Plant (B20)",55,2,"B20_monstera_plant.png","plant"],["cat-approved-b21-grass-planter","Grass Planter (B21)",55,2,"B21_grass_planter.png","plant"],["cat-approved-b22-cat-ears-floor-bed","Cat Ears Floor Bed (B22)",70,2,"B22_cat_ears_floor_bed.png","bed"],["cat-approved-b23-flower-hideaway","Flower Hideaway (B23)",95,5,"B23_flower_hideaway.png","hide"],["cat-approved-b24-woven-round-bed","Woven Round Bed (B24)",70,2,"B24_woven_round_bed.png","bed"],["cat-approved-b25-pink-round-bed","Pink Round Bed (B25)",70,2,"B25_pink_round_bed.png","bed"],["cat-approved-b26-purple-round-bed","Purple Round Bed (B26)",70,2,"B26_purple_round_bed.png","bed"],["cat-approved-b27-purple-sofa-bed","Purple Sofa Bed (B27)",70,2,"B27_purple_sofa_bed.png","bed"],["cat-approved-b28-cream-sofa-bed","Cream Sofa Bed (B28)",70,2,"B28_cream_sofa_bed.png","bed"],["cat-approved-b29-three-way-tunnel","Three Way Tunnel (B29)",75,5,"B29_three_way_tunnel.png","tunnel"],["cat-approved-b30-mint-tunnel","Mint Tunnel (B30)",75,5,"B30_mint_tunnel.png","tunnel"],["cat-approved-b31-purple-y-tunnel","Purple Y Tunnel (B31)",75,5,"B31_purple_y_tunnel.png","tunnel"],["cat-approved-b32-folding-tent-cube","Folding Tent Cube (B32)",95,5,"B32_folding_tent_cube.png","hide"],["cat-approved-b33-teepee-hideaway","Teepee Hideaway (B33)",95,5,"B33_teepee_hideaway.png","hide"],["cat-approved-b34-canopy-bed","Canopy Bed (B34)",70,2,"B34_canopy_bed.png","bed"],["cat-approved-b35-mushroom-post","Mushroom Post (B35)",65,5,"B35_mushroom_post.png","scratcher"],["cat-approved-b36-cactus-post","Cactus Post (B36)",65,5,"B36_cactus_post.png","scratcher"],["cat-approved-b37-single-scratcher","Single Scratcher (B37)",65,5,"B37_single_scratcher.png","scratcher"],["cat-approved-b38-scratch-ramp","Scratch Ramp (B38)",65,5,"B38_scratch_ramp.png","scratcher"],["cat-approved-b39-food-bowl","Food Bowl (B39)",55,1,"B39_food_bowl.png","feeding"],["cat-approved-b40-water-bowl","Water Bowl (B40)",55,1,"B40_water_bowl.png","feeding"],["cat-approved-b41-double-bowl-stand","Double Bowl Stand (B41)",55,1,"B41_double_bowl_stand.png","feeding"],["cat-approved-b42-fountain","Fountain (B42)",55,1,"B42_fountain.png","feeding"],["cat-approved-b43-ball-tower","Ball Tower (B43)",40,1,"B43_ball_tower.png","toy"],["cat-approved-b44-puzzle-feeder","Puzzle Feeder (B44)",55,1,"B44_puzzle_feeder.png","feeding"],["cat-approved-b45-interactive-ring","Interactive Ring (B45)",40,1,"B45_interactive_ring.png","toy"],["cat-approved-b46-feather-wand","Feather Wand (B46)",40,1,"B46_feather_wand.png","toy"],["cat-approved-b47-fish-toy","Fish Toy (B47)",40,1,"B47_fish_toy.png","toy"],["cat-approved-b48-mouse-toy","Mouse Toy (B48)",40,1,"B48_mouse_toy.png","toy"],["cat-approved-b49-yarn-ball-purple","Yarn Ball Purple (B49)",40,1,"B49_yarn_ball_purple.png","toy"],["cat-approved-b50-yarn-ball-mint","Yarn Ball Mint (B50)",40,1,"B50_yarn_ball_mint.png","toy"],["cat-approved-b51-yarn-ball-pink","Yarn Ball Pink (B51)",40,1,"B51_yarn_ball_pink.png","toy"],["cat-approved-b52-feather-wand-2","Feather Wand 2 (B52)",40,1,"B52_feather_wand_2.png","toy"],["cat-approved-c01-paw-cave","Paw Cave (C01)",95,5,"C01_paw_cave.png","hide"],["cat-approved-c02-curtain-tent","Curtain Tent (C02)",95,5,"C02_curtain_tent.png","hide"],["cat-approved-c03-wicker-bed","Wicker Bed (C03)",70,2,"C03_wicker_bed.png","bed"],["cat-approved-c04-flower-bed","Flower Bed (C04)",70,2,"C04_flower_bed.png","bed"],["cat-approved-c05-cream-purple-bed","Cream Purple Bed (C05)",70,2,"C05_cream_purple_bed.png","bed"],["cat-approved-c06-flower-cottage","Flower Cottage (C06)",95,5,"C06_flower_cottage.png","hide"],["cat-approved-c07-strawberry-cave","Strawberry Cave (C07)",95,5,"C07_strawberry_cave.png","hide"],["cat-approved-c08-mushroom-cave","Mushroom Cave (C08)",95,5,"C08_mushroom_cave.png","hide"],["cat-approved-c09-shelf-1","Shelf 1 (C09)",70,3,"C09_shelf_1.png","wall"],["cat-approved-c10-shelf-2","Shelf 2 (C10)",70,3,"C10_shelf_2.png","wall"],["cat-approved-c11-shelf-3","Shelf 3 (C11)",70,3,"C11_shelf_3.png","wall"],["cat-approved-c12-shelf-4","Shelf 4 (C12)",70,3,"C12_shelf_4.png","wall"],["cat-approved-c13-shelf-5","Shelf 5 (C13)",70,3,"C13_shelf_5.png","wall"],["cat-approved-c14-stairs","Stairs (C14)",70,3,"C14_stairs.png","wall"],["cat-approved-c15-scratch-ramp","Scratch Ramp (C15)",65,5,"C15_scratch_ramp.png","scratcher"],["cat-approved-c16-rope-bridge","Rope Bridge (C16)",95,4,"C16_rope_bridge.png","bridge"],["cat-approved-c17-lavender-hammock-stand","Lavender Hammock Stand (C17)",100,4,"C17_lavender_hammock_stand.png","perch"],["cat-approved-c18-pink-hammock-stand","Pink Hammock Stand (C18)",100,4,"C18_pink_hammock_stand.png","perch"],["cat-approved-c19-lavender-tunnel","Lavender Tunnel (C19)",75,5,"C19_lavender_tunnel.png","tunnel"],["cat-approved-c20-gold-tunnel","Gold Tunnel (C20)",75,5,"C20_gold_tunnel.png","tunnel"],["cat-approved-c21-cube-hideaway","Cube Hideaway (C21)",95,5,"C21_cube_hideaway.png","hide"],["cat-approved-c22-night-tunnel","Night Tunnel (C22)",75,5,"C22_night_tunnel.png","tunnel"],["cat-approved-c23-arched-scratch-tunnel","Arched Scratch Tunnel (C23)",75,5,"C23_arched_scratch_tunnel.png","tunnel"],["cat-approved-c24-wave-scratcher","Wave Scratcher (C24)",65,5,"C24_wave_scratcher.png","scratcher"],["cat-approved-c25-mini-scratcher","Mini Scratcher (C25)",65,5,"C25_mini_scratcher.png","scratcher"],["cat-approved-c26-cactus-scratcher","Cactus Scratcher (C26)",65,5,"C26_cactus_scratcher.png","scratcher"],["cat-approved-c27-horizontal-scratcher","Horizontal Scratcher (C27)",65,5,"C27_horizontal_scratcher.png","scratcher"],["cat-approved-c28-puzzle-feeder-1","Puzzle Feeder 1 (C28)",55,1,"C28_puzzle_feeder_1.png","feeding"],["cat-approved-c29-puzzle-feeder-2","Puzzle Feeder 2 (C29)",55,1,"C29_puzzle_feeder_2.png","feeding"],["cat-approved-c30-puzzle-feeder-3","Puzzle Feeder 3 (C30)",55,1,"C30_puzzle_feeder_3.png","feeding"],["cat-approved-c31-feather-toy","Feather Toy (C31)",40,1,"C31_feather_toy.png","toy"],["cat-approved-c32-mouse-spring-toy","Mouse Spring Toy (C32)",40,1,"C32_mouse_spring_toy.png","toy"],["cat-approved-c33-stacking-rings","Stacking Rings (C33)",40,1,"C33_stacking_rings.png","toy"],["cat-approved-c34-food-tube-1","Food Tube 1 (C34)",55,1,"C34_food_tube_1.png","feeding"],["cat-approved-c35-food-tube-2","Food Tube 2 (C35)",55,1,"C35_food_tube_2.png","feeding"],["cat-approved-c36-water-fountain","Water Fountain (C36)",55,1,"C36_water_fountain.png","feeding"],["cat-approved-c37-double-food-bowl","Double Food Bowl (C37)",55,1,"C37_double_food_bowl.png","feeding"],["cat-approved-c38-hanging-potted-plant","Hanging Potted Plant (C38)",65,3,"C38_hanging_potted_plant.png","hanging"],["cat-approved-c39-hanging-flower-pot","Hanging Flower Pot (C39)",65,3,"C39_hanging_flower_pot.png","hanging"],["cat-approved-c40-broadleaf-pot","Broadleaf Pot (C40)",55,2,"C40_broadleaf_pot.png","plant"],["cat-approved-c41-snake-plant","Snake Plant (C41)",55,2,"C41_snake_plant.png","plant"],["cat-approved-c42-monstera-basket","Monstera Basket (C42)",55,2,"C42_monstera_basket.png","plant"],["cat-approved-c43-lavender-pot","Lavender Pot (C43)",55,2,"C43_lavender_pot.png","plant"],["cat-approved-c44-pink-flower-pot","Pink Flower Pot (C44)",55,2,"C44_pink_flower_pot.png","plant"],["cat-approved-c45-long-grass-planter","Long Grass Planter (C45)",55,2,"C45_long_grass_planter.png","plant"],["cat-approved-c46-herb-planter","Herb Planter (C46)",55,2,"C46_herb_planter.png","plant"],["cat-approved-c47-grass-pot","Grass Pot (C47)",55,2,"C47_grass_pot.png","plant"]];
catStudioCatalog.push(...catStudioApprovedBatch);
const catStudioById=new Map(catStudioCatalog.map(v=>[v[0],v]));
for(const [id,name,price,level,file,kind] of catStudioCatalog){
 choices[id]=[name,price,'catcorner','🐈',level,file,kind];
}
const catDecorRects={
 tower:[708,241,145,181],wall:[500,112,128,53],bridge:[665,103,124,55],
 bed:[500,342,90,51],rug:[408,390,185,80],toy:[597,408,72,38],
 perch:[773,133,93,66],tunnel:[630,367,106,56],hide:[317,358,97,79],
 feeding:[883,353,65,57],scratcher:[821,332,63,83],hammock:[505,194,126,64],hanging:[385,104,78,92],plant:[220,353,61,70]
};
function catNewDecorArt(){
 const bag=inventory(),placed=bag.placed.filter(id=>catStudioById.has(id));
 const selected=new Map();
 // Latest equipped item in a category wins: no overlapping towers, beds or shelves.
 for(const id of placed){const item=catStudioById.get(id);selected.set(item[5],item);}
 return [...selected.values()].map(item=>{
  const r=catDecorRects[item[5]]||[620,400,70,48];
  return '<image href="'+yardEsc(item[4])+'" x="'+r[0]+'" y="'+r[1]+'" width="'+r[2]+'" height="'+r[3]+'" preserveAspectRatio="xMidYMax meet" pointer-events="none" aria-label="Owned '+yardEsc(item[1])+' decoration"/>';
 }).join('');
}
const frame=(name)=>'<svg class="vpqWingArt" viewBox="0 0 1000 500" preserveAspectRatio="none" role="img" aria-label="'+name+'"><rect width="1000" height="500" fill="#e9dcf3"/><path d="M0 0H1000L935 75H65Z" fill="#fffafc"/><path d="M0 0L65 75V348L0 405ZM1000 0L935 75V348L1000 405Z" fill="#c6bcd8"/><rect x="65" y="75" width="870" height="273" fill="#fff7fd"/><path d="M65 348h870l65 152H0Z" fill="#ddcde4"/><path d="M65 348L0 500M935 348L1000 500M300 348L250 500M500 348v152M700 348L750 500M30 433H970M48 390H952" stroke="#fff" fill="none" stroke-width="3"/><rect x="315" y="91" width="370" height="59" rx="23" fill="#fff" stroke="#b9a2d3" stroke-width="5"/><text x="500" y="129" text-anchor="middle" font-family="Arial" font-size="26" font-weight="900" fill="#8266a2">'+name+'</text>';
const dog=(x,y)=>'<g transform="translate('+x+' '+y+')"><ellipse cx="38" cy="39" rx="42" ry="23" fill="#d6a47b"/><circle cx="10" cy="29" r="24" fill="#e4b489"/><path d="M-6 10l-12 -22 21 14M29 9l18 -16 -5 27" fill="#a6755a"/><ellipse cx="-1" cy="40" rx="17" ry="11" fill="#f9e4d3"/><circle cx="-13" cy="37" r="5" fill="#5d4445"/><circle cx="15" cy="26" r="4" fill="#423943"/><path d="M22 62v16M60 61v17" stroke="#ae7a5e" stroke-width="9"/><path d="M75 39q25 -21 26 -2" stroke="#ad7a5d" stroke-width="9" fill="none"/></g>';
const cat=(x,y,color)=>'<g transform="translate('+x+' '+y+')"><ellipse cx="30" cy="52" rx="29" ry="26" fill="'+color+'"/><path d="M7 33L0 9l23 14 25 -14 11 28" fill="'+color+'" stroke="#9986ac" stroke-width="3"/><circle cx="29" cy="28" r="24" fill="'+color+'"/><circle cx="21" cy="27" r="4" fill="#484351"/><circle cx="39" cy="27" r="4" fill="#484351"/><path d="M24 38h10l-5 6z" fill="#d998b2"/><path d="M59 50q27 -17 20 -39" stroke="'+color+'" stroke-width="8" fill="none"/></g>';
function scene(room){
let s=frame(room==='hallway'?'CLINIC HALLWAY':room==='catcorner'?'CAT CORNER':'DOG PLAY YARD');
if(room==='hallway'){const colors=['#f5dde8','#fbe2e6','#d9efe5','#dfeafb','#eadff8'];slots.hallway.forEach(([name,action],i)=>{const x=25+i*159;s+='<rect x="'+x+'" y="188" width="145" height="181" rx="16" fill="'+colors[i]+'" stroke="#b0a3c8" stroke-width="6"/><rect x="'+(x+13)+'" y="202" width="119" height="149" rx="11" fill="#fff" stroke="#c6b2d1" stroke-width="3"/><text x="'+(x+72)+'" y="280" text-anchor="middle" font-size="52">'+name.slice(0,2)+'</text><text x="'+(x+84)+'" y="312" text-anchor="middle" font-size="14" font-weight="900" fill="#726489">'+name.slice(name.indexOf(' ')+1)+'</text>'});}
if(room==='catcorner'){
 const old=state.receptionHabitats?.placed||[];
 const placed=state.receptionCollection?.placed||[];
 const art=window.VPQ_RECEPTION_MODULAR_ASSETS?.manifest||{};
 const show=(id,x,y,w,h)=>placed.includes(id)&&art[id]?'<image href="'+art[id].src+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid meet" pointer-events="none"/>':'';
 const choose=(ids,x,y,w,h)=>ids.map(id=>show(id,x,y,w,h)).join('');
 // Replace the flat couch with room-scale original art, keeping central avatar path clear.
 s='<svg class="vpqWingArt" viewBox="0 0 1000 500" preserveAspectRatio="none" role="img" aria-label="Cozy feline lounge with separate resting, climbing and play areas">'+"\n<defs>\n<linearGradient id=\"wall\" x2=\"0\" y2=\"1\"><stop stop-color=\"#fff5fa\"/><stop offset=\"1\" stop-color=\"#f1ddec\"/></linearGradient>\n<linearGradient id=\"floor\" x2=\"0\" y2=\"1\"><stop stop-color=\"#ead8e7\"/><stop offset=\"1\" stop-color=\"#cbb2d6\"/></linearGradient>\n<linearGradient id=\"glass\" x2=\"0\" y2=\"1\"><stop stop-color=\"#c0ecfa\"/><stop offset=\"1\" stop-color=\"#f2fce9\"/></linearGradient>\n</defs>\n<rect width=\"1000\" height=\"500\" fill=\"#f3e3f2\"/>\n<polygon points=\"0,0 1000,0 935,67 65,67\" fill=\"#fffaf8\"/>\n<polygon points=\"0,0 65,67 65,344 0,410\" fill=\"#d6bfdf\"/>\n<polygon points=\"1000,0 935,67 935,344 1000,410\" fill=\"#d6bfdf\"/>\n<rect x=\"65\" y=\"67\" width=\"870\" height=\"282\" fill=\"url(#wall)\"/>\n<path d=\"M65 349H935L1000 500H0Z\" fill=\"url(#floor)\"/>\n<path d=\"M65 349L0 500M935 349L1000 500M280 349L235 500M500 349V500M720 349L765 500M35 425H965M49 388H951\" stroke=\"#fff9fc\" stroke-width=\"3\" fill=\"none\" opacity=\".8\"/>\n<path d=\"M65 349H935\" stroke=\"#bd9fca\" stroke-width=\"12\"/>\n<path d=\"M103 90Q499 148 899 90\" stroke=\"#c595be\" stroke-width=\"5\" fill=\"none\"/>\n<g fill=\"#f3bbd3\"><circle cx=\"147\" cy=\"102\" r=\"9\"/><circle cx=\"246\" cy=\"117\" r=\"9\"/><circle cx=\"341\" cy=\"123\" r=\"9\"/><circle cx=\"664\" cy=\"123\" r=\"9\"/><circle cx=\"762\" cy=\"117\" r=\"9\"/><circle cx=\"861\" cy=\"101\" r=\"9\"/></g>\n<g fill=\"#fff2bb\"><circle cx=\"194\" cy=\"112\" r=\"6\"/><circle cx=\"286\" cy=\"122\" r=\"6\"/><circle cx=\"715\" cy=\"121\" r=\"6\"/><circle cx=\"807\" cy=\"111\" r=\"6\"/></g>\n<rect x=\"358\" y=\"75\" width=\"285\" height=\"65\" rx=\"22\" fill=\"#fffdf8\" stroke=\"#ae91c4\" stroke-width=\"6\"/>\n<text x=\"501\" y=\"103\" text-anchor=\"middle\" font-size=\"23\" font-family=\"Arial,sans-serif\" font-weight=\"900\" fill=\"#806198\">THE COZY CAT</text>\n<text x=\"501\" y=\"126\" text-anchor=\"middle\" font-size=\"19\" font-family=\"Arial,sans-serif\" font-weight=\"900\" fill=\"#ad7fa7\">LOUNGE ♡</text>\n<!-- Rest area: alcove with soft cushion, no giant sofa -->\n<path d=\"M104 269Q104 206 170 205H262Q320 205 320 267V345H104Z\" fill=\"#e1bfd6\" stroke=\"#b38dad\" stroke-width=\"7\"/>\n<path d=\"M120 267Q120 220 180 220H246Q305 220 305 267V331H120Z\" fill=\"#fff4ec\"/>\n<path d=\"M137 291Q137 258 171 258H245Q284 258 284 291V334H137Z\" fill=\"#bfa6d6\" stroke=\"#9074b0\" stroke-width=\"6\"/>\n<ellipse cx=\"209\" cy=\"319\" rx=\"56\" ry=\"17\" fill=\"#f8cbde\"/>\n<path d=\"M114 214Q106 193 129 182L153 203M306 214Q321 193 298 182L276 203\" fill=\"#fce8f0\" stroke=\"#ae8cbd\" stroke-width=\"5\"/>\n<path d=\"M108 345h205\" stroke=\"#b78db4\" stroke-width=\"13\" stroke-linecap=\"round\"/>\n<!-- center vertical playground -->\n<ellipse cx=\"500\" cy=\"365\" rx=\"115\" ry=\"19\" fill=\"#9c81b0\" opacity=\".18\"/>\n<path d=\"M422 334H567L556 375H434Z\" fill=\"#c5a7d8\" stroke=\"#9279ad\" stroke-width=\"6\"/>\n<rect x=\"476\" y=\"190\" width=\"42\" height=\"155\" rx=\"12\" fill=\"#d8bb92\" stroke=\"#a68a75\" stroke-width=\"5\"/>\n<path d=\"M484 209v117M497 208v118M510 209v117\" stroke=\"#f3e2bc\" stroke-width=\"3\" stroke-dasharray=\"7 6\"/>\n<path d=\"M408 251H542\" stroke=\"#c29bc9\" stroke-width=\"17\" stroke-linecap=\"round\"/>\n<path d=\"M463 196H604\" stroke=\"#c0a6e0\" stroke-width=\"17\" stroke-linecap=\"round\"/>\n<path d=\"M436 158H557\" stroke=\"#e2b4cf\" stroke-width=\"20\" stroke-linecap=\"round\"/>\n<path d=\"M531 263v34\" stroke=\"#9e85ae\" stroke-width=\"3\"/><circle cx=\"531\" cy=\"309\" r=\"13\" fill=\"#f7c9da\"/>\n<!-- right sunshine window -->\n<rect x=\"741\" y=\"145\" width=\"174\" height=\"126\" rx=\"20\" fill=\"#effbfc\" stroke=\"#a9c7cf\" stroke-width=\"8\"/>\n<rect x=\"756\" y=\"159\" width=\"143\" height=\"95\" rx=\"10\" fill=\"url(#glass)\"/>\n<circle cx=\"865\" cy=\"184\" r=\"15\" fill=\"#ffeb9e\"/>\n<path d=\"M756 225Q822 176 899 224V254H756Z\" fill=\"#a5d6b0\"/>\n<path d=\"M828 159v96M756 207h143\" stroke=\"#fffdf7\" stroke-width=\"5\"/>\n<path d=\"M733 269H924\" stroke=\"#c998c6\" stroke-width=\"18\" stroke-linecap=\"round\"/>\n<rect x=\"760\" y=\"270\" width=\"143\" height=\"16\" rx=\"8\" fill=\"#f7c6dd\"/>\n<!-- tucked right play corner -->\n<path d=\"M711 317Q737 288 765 311Q791 288 812 312Q838 294 863 313Q895 294 916 325V360H711Z\" fill=\"#e9d1e6\" stroke=\"#b99ac6\" stroke-width=\"6\"/>\n<ellipse cx=\"811\" cy=\"352\" rx=\"80\" ry=\"17\" fill=\"#fbecf6\"/>\n<circle cx=\"769\" cy=\"345\" r=\"17\" fill=\"#8ec3de\"/><path d=\"M760 338l17 14M777 338l-16 14\" stroke=\"#fff4ed\" stroke-width=\"3\"/>\n<circle cx=\"855\" cy=\"340\" r=\"13\" fill=\"#e8abc9\"/><path d=\"M849 334l13 12\" stroke=\"#fff4e8\" stroke-width=\"3\"/>\n<!-- small side plant, safely out of the route -->\n<path d=\"M646 279h66\" stroke=\"#ba9bc7\" stroke-width=\"13\" stroke-linecap=\"round\"/>\n<path d=\"M666 272h32l-6 29h-20Z\" fill=\"#e6c3a5\"/>\n<path d=\"M681 270v-43M681 246q-22-21-28-27M683 246q17-24 29-24\" stroke=\"#83af92\" stroke-width=\"6\" fill=\"none\"/>\n<ellipse cx=\"652\" cy=\"220\" rx=\"14\" ry=\"8\" fill=\"#99cba4\"/><ellipse cx=\"714\" cy=\"222\" rx=\"15\" ry=\"8\" fill=\"#9acaa3\"/>\n<!-- central walk zone -->\n<ellipse cx=\"504\" cy=\"444\" rx=\"206\" ry=\"39\" fill=\"#aa91c1\" opacity=\".19\"/>\n<ellipse cx=\"504\" cy=\"444\" rx=\"187\" ry=\"34\" fill=\"#f1d9ec\" stroke=\"#b890c5\" stroke-width=\"6\"/>\n<ellipse cx=\"504\" cy=\"444\" rx=\"161\" ry=\"22\" fill=\"none\" stroke=\"#fff9f1\" stroke-width=\"5\" stroke-dasharray=\"12 7\"/>\n<g fill=\"#b492c9\" opacity=\".78\"><ellipse cx=\"502\" cy=\"447\" rx=\"18\" ry=\"11\"/><circle cx=\"479\" cy=\"436\" r=\"7\"/><circle cx=\"494\" cy=\"432\" r=\"7\"/><circle cx=\"510\" cy=\"432\" r=\"7\"/><circle cx=\"526\" cy=\"436\" r=\"7\"/></g>\n<!-- Area names appear only on interactive buttons, never underneath them. -->\n\n<!-- EXTRA COZY DETAILS: all room furnishings are built-in, not dependent on shopping -->\n<g aria-label=\"Cat lounge extra cozy furniture and decorations\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<!-- left window drapery, cushions and kitty plush on bed -->\n<path d=\"M96 148Q121 133 152 149L148 222Q122 212 103 231Z\" fill=\"#e2b5d8\" stroke=\"#bd8daf\" stroke-width=\"4\"/>\n<path d=\"M98 153q24-19 48-2\" fill=\"none\" stroke=\"#fff2f8\" stroke-width=\"4\"/>\n<path d=\"M273 153Q300 133 325 153L319 227Q289 212 280 224Z\" fill=\"#e2b5d8\" stroke=\"#bd8daf\" stroke-width=\"4\"/>\n<path d=\"M281 153q23-16 39 1\" stroke=\"#fff6f9\" fill=\"none\" stroke-width=\"4\"/>\n<path d=\"M142 302q-8-18 10-29q22-12 35 5l-11 34Z\" fill=\"#f9dce4\" stroke=\"#cd9abc\" stroke-width=\"3\"/>\n<path d=\"M244 304q5-22 23-26q16 0 26 18l-14 24Z\" fill=\"#f9dce4\" stroke=\"#cd9abc\" stroke-width=\"3\"/>\n<path d=\"M172 281l10 4m70-4-8 4\" stroke=\"#fffaf7\" stroke-width=\"4\"/>\n<g transform=\"translate(183 275)\">\n<ellipse cx=\"26\" cy=\"32\" rx=\"35\" ry=\"22\" fill=\"#f3be9c\" stroke=\"#b98984\" stroke-width=\"3\"/>\n<path d=\"M0 13L-3 -5L16 5M32 4L49 -6L49 15\" fill=\"#efb98d\" stroke=\"#b98984\" stroke-width=\"3\"/>\n<circle cx=\"24\" cy=\"14\" r=\"22\" fill=\"#f4c69f\"/>\n<path d=\"M13 14q4 4 9 0m10 0q4 4 9 0\" fill=\"none\" stroke=\"#765f75\" stroke-width=\"2.5\"/>\n<path d=\"M24 24l4 2 4-2\" fill=\"none\" stroke=\"#c38a92\" stroke-width=\"2\"/>\n<path d=\"M49 29q22-14 23 0\" fill=\"none\" stroke=\"#d89e84\" stroke-width=\"7\"/>\n</g>\n<!-- cat-print framed art and warm wall lighting -->\n<g transform=\"translate(103 126)\">\n<rect width=\"72\" height=\"63\" rx=\"9\" fill=\"#fff9ee\" stroke=\"#be9ec7\" stroke-width=\"5\"/>\n<ellipse cx=\"36\" cy=\"37\" rx=\"14\" ry=\"11\" fill=\"#b69ad2\"/>\n<g fill=\"#b69ad2\"><circle cx=\"18\" cy=\"22\" r=\"6\"/><circle cx=\"29\" cy=\"16\" r=\"6\"/><circle cx=\"43\" cy=\"16\" r=\"6\"/><circle cx=\"54\" cy=\"22\" r=\"6\"/></g>\n</g>\n<g transform=\"translate(835 82)\">\n<path d=\"M28 5V30\" stroke=\"#ad8daa\" stroke-width=\"5\"/>\n<path d=\"M7 30H49L59 53H-2Z\" fill=\"#fae2b9\" stroke=\"#b18cba\" stroke-width=\"4\"/>\n<ellipse cx=\"28\" cy=\"55\" rx=\"36\" ry=\"7\" fill=\"#ffdd97\" opacity=\".5\"/>\n</g>\n<!-- secondary wall cat silhouette picture -->\n<g transform=\"translate(662 141)\">\n<rect width=\"68\" height=\"69\" rx=\"9\" fill=\"#fffaf3\" stroke=\"#bda0cc\" stroke-width=\"5\"/>\n<path d=\"M21 48v-20l9-10 9 10 9-10 9 10v20q-12 12-36 0\" fill=\"#d6b6ce\"/>\n<circle cx=\"33\" cy=\"37\" r=\"2.5\" fill=\"#715f8d\"/><circle cx=\"46\" cy=\"37\" r=\"2.5\" fill=\"#715f8d\"/>\n<path d=\"M33 44q7 5 13 0\" fill=\"none\" stroke=\"#866e9d\" stroke-width=\"2\"/>\n</g>\n<!-- Potted mint-toned plants in fixed wall baskets -->\n<g transform=\"translate(327 218)\">\n<path d=\"M0 39h45l-7 32H7Z\" fill=\"#e9c5bb\" stroke=\"#bc9bb8\" stroke-width=\"4\"/>\n<path d=\"M23 40Q10 4-7 0M23 40Q25-3 43-15M23 37Q51 9 64 17\" fill=\"none\" stroke=\"#719c87\" stroke-width=\"6\"/>\n<ellipse cx=\"-5\" cy=\"0\" rx=\"17\" ry=\"9\" fill=\"#91c6a5\" transform=\"rotate(22 -5 0)\"/>\n<ellipse cx=\"43\" cy=\"-12\" rx=\"16\" ry=\"9\" fill=\"#9ccba3\" transform=\"rotate(-27 43 -12)\"/>\n<ellipse cx=\"59\" cy=\"18\" rx=\"17\" ry=\"9\" fill=\"#78b49b\"/>\n</g>\n<!-- Decorative fabric hammock above rest zone -->\n<path d=\"M113 233Q212 261 306 233Q215 290 113 233Z\" fill=\"#f5b6d1\" opacity=\".78\" stroke=\"#d9a3c3\" stroke-width=\"3\"/>\n<!-- fluffier climbing posts: cushions, rope and kitty sleep platform -->\n<path d=\"M407 247q64 -14 132 0\" fill=\"none\" stroke=\"#f3d3e8\" stroke-width=\"6\"/>\n<path d=\"M463 193q63-9 140 1\" fill=\"none\" stroke=\"#e4d6ff\" stroke-width=\"6\"/>\n<path d=\"M437 156q61-10 117 2\" fill=\"none\" stroke=\"#f8e5ec\" stroke-width=\"6\"/>\n<ellipse cx=\"489\" cy=\"145\" rx=\"44\" ry=\"11\" fill=\"#f7dbe8\"/>\n<g transform=\"translate(535 157) scale(.85)\">\n<ellipse cx=\"30\" cy=\"28\" rx=\"32\" ry=\"14\" fill=\"#c4b0df\"/>\n<path d=\"M0 19l-2-19 19 8M41 8L58 0l-4 18\" fill=\"#b8abd8\"/>\n<ellipse cx=\"29\" cy=\"14\" rx=\"28\" ry=\"18\" fill=\"#cec0e8\"/>\n<path d=\"M16 12q4 5 8 0m9 0q4 5 8 0\" stroke=\"#6d6088\" stroke-width=\"2.5\" fill=\"none\"/>\n</g>\n<!-- little string of felt toys -->\n<path d=\"M544 193v43M559 193v57\" stroke=\"#ad8abc\" stroke-width=\"3\"/>\n<path d=\"M536 244q8-14 17 0q-8 14-17 0\" fill=\"#f6b9cb\" stroke=\"#bc91b6\" stroke-width=\"3\"/>\n<circle cx=\"560\" cy=\"258\" r=\"11\" fill=\"#f5d49d\" stroke=\"#cc9aba\" stroke-width=\"3\"/>\n<path d=\"M553 254l14 9M568 254l-14 9\" stroke=\"#fff8fa\" stroke-width=\"2.5\"/>\n<!-- right window cushions, comfy seat and cat watching sky -->\n<ellipse cx=\"823\" cy=\"292\" rx=\"78\" ry=\"14\" fill=\"#f7c4de\"/>\n<path d=\"M769 272q25-12 43 6l-11 20-32-4Z\" fill=\"#fbe8d8\" stroke=\"#cda4b7\" stroke-width=\"3\"/>\n<path d=\"M843 274q24-15 43 4l-4 20-32-8Z\" fill=\"#fbe8d8\" stroke=\"#cda4b7\" stroke-width=\"3\"/>\n<g transform=\"translate(824 216) scale(.83)\">\n<ellipse cx=\"38\" cy=\"33\" rx=\"35\" ry=\"18\" fill=\"#a8a8c9\"/>\n<path d=\"M15 12l-5-19 19 9M51 2L69-7l-4 21\" fill=\"#aaa5c9\" stroke=\"#807a9c\" stroke-width=\"3\"/>\n<circle cx=\"39\" cy=\"15\" r=\"24\" fill=\"#b7b1d6\"/>\n<circle cx=\"31\" cy=\"13\" r=\"3\" fill=\"#565270\"/><circle cx=\"48\" cy=\"13\" r=\"3\" fill=\"#565270\"/>\n<path d=\"M35 24l4 3 4-3\" fill=\"none\" stroke=\"#947c9d\" stroke-width=\"2\"/>\n</g>\n<!-- Low wooden toy chest with handprinted paws -->\n<path d=\"M711 332h164l-14 42H724Z\" fill=\"#dec6b8\" stroke=\"#ac8ca9\" stroke-width=\"5\"/>\n<path d=\"M721 328h145v13H721Z\" fill=\"#f0d9c8\"/>\n<g fill=\"#a585bc\"><ellipse cx=\"794\" cy=\"356\" rx=\"11\" ry=\"8\"/><circle cx=\"780\" cy=\"348\" r=\"4\"/><circle cx=\"790\" cy=\"345\" r=\"4\"/><circle cx=\"801\" cy=\"345\" r=\"4\"/><circle cx=\"811\" cy=\"348\" r=\"4\"/></g>\n<!-- felt toys on crate top -->\n<circle cx=\"741\" cy=\"319\" r=\"18\" fill=\"#b4d6e3\" stroke=\"#8fb2c8\" stroke-width=\"4\"/>\n<path d=\"M730 310l22 18m1-19-23 19\" stroke=\"#fff7ea\" stroke-width=\"3\"/>\n<path d=\"M845 318l12-20 8 21\" fill=\"#eab9d0\" stroke=\"#ae8ca5\" stroke-width=\"3\"/>\n<!-- cute rabbit pillow / kitty blanket in corner -->\n<g transform=\"translate(887 311)\">\n<ellipse cx=\"15\" cy=\"19\" rx=\"23\" ry=\"15\" fill=\"#f9e8da\"/>\n<path d=\"M2 8l-5-19 13 11M18 0l14-13 1 21\" fill=\"#ffe5d9\"/>\n<circle cx=\"8\" cy=\"16\" r=\"2\" fill=\"#9d839a\"/><circle cx=\"22\" cy=\"16\" r=\"2\" fill=\"#9d839a\"/>\n</g>\n<!-- additional wall paw motifs, softly tucked into side walls -->\n<g fill=\"#ab8cbf\" opacity=\".63\">\n<ellipse cx=\"45\" cy=\"192\" rx=\"13\" ry=\"9\"/><circle cx=\"28\" cy=\"180\" r=\"5\"/><circle cx=\"39\" cy=\"173\" r=\"5\"/><circle cx=\"51\" cy=\"173\" r=\"5\"/><circle cx=\"63\" cy=\"180\" r=\"5\"/>\n<ellipse cx=\"954\" cy=\"204\" rx=\"13\" ry=\"9\"/><circle cx=\"937\" cy=\"193\" r=\"5\"/><circle cx=\"949\" cy=\"185\" r=\"5\"/><circle cx=\"961\" cy=\"185\" r=\"5\"/><circle cx=\"973\" cy=\"193\" r=\"5\"/>\n</g>\n</g>\n<!-- Low-profile cozy shelf accents, separated from the walkable floor -->\n<g stroke-linecap=\"round\" stroke-linejoin=\"round\">\n <rect x=\"321\" y=\"154\" width=\"36\" height=\"12\" rx=\"5\" fill=\"#d9a9c7\"/>\n <path d=\"M338 157V141\" stroke=\"#739e82\" stroke-width=\"4\"/>\n <ellipse cx=\"331\" cy=\"139\" rx=\"11\" ry=\"6\" fill=\"#94c4a3\"/><ellipse cx=\"348\" cy=\"138\" rx=\"10\" ry=\"6\" fill=\"#80b597\"/>\n <path d=\"M365 207h59\" stroke=\"#c4a3cc\" stroke-width=\"9\"/>\n <path d=\"M393 205l-13-20 13-15 13 15Z\" fill=\"#f8e0ed\" stroke=\"#b58bab\" stroke-width=\"3\"/>\n <path d=\"M629 170h63\" stroke=\"#c3a0cb\" stroke-width=\"10\"/>\n <path d=\"M641 170v-23m38 23v-18\" stroke=\"#bda1c7\" stroke-width=\"3\"/>\n <path d=\"M629 143h25l-3 22h-19Z\" fill=\"#f3cdb6\"/>\n <path d=\"M641 144v-23\" stroke=\"#79ab91\" stroke-width=\"4\"/><ellipse cx=\"632\" cy=\"123\" rx=\"11\" ry=\"7\" fill=\"#88bca2\"/><ellipse cx=\"649\" cy=\"119\" rx=\"12\" ry=\"7\" fill=\"#8ccaa4\"/>\n <path d=\"M673 140q8-12 17 0\" stroke=\"#e6b5d4\" stroke-width=\"7\" fill=\"none\"/>\n <!-- gentle 3D shadows and woven rug-edge detailing -->\n <path d=\"M327 452Q502 497 678 452\" stroke=\"#d3a8cf\" stroke-width=\"4\" stroke-dasharray=\"4 8\" fill=\"none\" opacity=\".7\"/>\n</g>";
 // Render the approved, denser but navigable 2.5D cat lounge; collection overlays stay layered on top.
 if(typeof window.VPQ_CAT_CORNER_ART==='function')s=window.VPQ_CAT_CORNER_ART();
 
 // Slots are evaluated against the new, wider room illustration, not the
 // original centered climbing-frame art. All purchased inventory IDs remain intact.
 const layeredCatio=!!window.VPQ_CATIO_LIVE_LAYER?.enabled();
 const catSlot=(ids,oldRect,newRect)=>choose(ids,...(layeredCatio?newRect:oldRect));
 s+=catSlot(['cat-room-window'],[763,162,137,94],[573,174,93,72]);
 s+=catSlot(['cat-hide-mushroom','cat-hide-cottage','cat-hide-pumpkin'],[107,247,177,117],[318,359,127,84]);
 s+=catSlot(['cat-enrich-stairs','cat-enrich-ramp','cat-climb-cloudsteps','cat-climb-rainbowladder'],[352,290,98,77],[335,159,107,65]);
 s+=catSlot(['cat-enrich-bridge','cat-climb-flowerbridge','cat-climb-starbridge'],[566,181,158,91],[293,195,119,59]);
 s+=catSlot(['cat-enrich-tunnel'],[825,360,106,75],[855,406,96,55]);
 s+=catSlot(['cat-enrich-puzzle'],[704,371,81,61],[615,430,73,43]);
 s+=catSlot(['cat-enrich-wand'],[639,254,75,102],[650,304,56,75]);
 s+=catSlot(['cat-enrich-hammock','cat-hide-leafpod'],[307,174,121,96],[344,209,114,69]);
 s+=catSlot(['cat-enrich-scratchboard'],[328,360,95,62],[334,422,80,44]);
 s+=catSlot(['cat-room-scratcher'],[608,254,88,115],[692,308,61,88]);
 s+=catSlot(['cat-room-toy'],[711,308,123,66],[565,433,76,38]);
 s+=catSlot(['decor-moon-cat-bed'],[141,273,143,84],[213,406,97,56]);
 s+=catSlot(['cataccent-halloween','cataccent-winter','cataccent-pride','cataccent-spring'],[156,285,132,71],[850,336,89,57]);
 const hasNewTower=inventory().placed.some(id=>catStudioById.get(id)?.[5]==='tower');
 const liveTower=hasNewTower?'':window.VPQ_CATIO_LIVE_LAYER?.treeArt(placed);
 s+=liveTower===null?choose(['decor-cat-tree','decor-cat-tree-cloud','decor-cat-tree-castle','decor-cat-tree-forest','decor-cat-tree-moon'],426,173,147,192):liveTower;
 // Legacy decorative cat stickers stay in inventory; purchased residents are now the visible cats.
 // Purchased cat residents replace preselected decorative cats.
 s+=catNewDecorArt();
 s+=catArt();
 // Removed legacy floating purple placement bars; original wall artwork is preserved.
 if(old.includes('cat-toys'))s+='<text x="725" y="353" font-size="27">🪶</text>';
}
if(room==='yardview'){
 // Approved owner-selected illustrated kennel yard is the authoritative room scene.
 // This file was uploaded to the repository root with the implementation bundle.
 // Do not rebuild extra agility gear or place decorative dog duplicates here.
 s='<svg class="vpqWingArt" viewBox="0 0 1000 660" preserveAspectRatio="none" role="img" aria-label="Approved pastel kennel yard with sensory garden, agility area, dog kennels and quiet seating">'+
   '<image href="approved_dog_yard_background.png?v=20261129-approved" x="0" y="0" width="1000" height="660" preserveAspectRatio="none" pointer-events="none"/>'+
   yardPetArt();
}
return s+'</svg>';
}
window.VPQ_SCENERY.roomArt=k=>slots[k]?scene(k):prior(k);
const style=document.createElement('style');
style.textContent='.stage[data-room="yardview"]{height:clamp(510px,62vw,640px)!important}'+
'.vpqWingArt{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.stage[data-room="hallway"] .prop,.stage[data-room="catcorner"] .prop,.stage[data-room="yardview"] .prop,.stage[data-room="hallway"] .roomBanner,.stage[data-room="catcorner"] .roomBanner,.stage[data-room="yardview"] .roomBanner{display:none!important}'+
'.stage[data-room="yardview"] .vpqWingHit:hover,.stage[data-room="yardview"] .vpqWingHit:focus-visible,.stage[data-room="yardview"] .vpqWingHit.vpqWingNear{border:0;outline:0;background:linear-gradient(to top,#dcf9ed44,transparent 32%);box-shadow:inset 0 -3px 0 #84c5b4}'+
'.vpqYardPlaceBtn{position:absolute;left:76%;top:3%;padding:7px 11px;z-index:12;border:2px solid #8dbbae;border-radius:13px;background:#f9fffbf0;box-shadow:0 2px 6px #577a7740;font-weight:900;color:#4b766e;pointer-events:auto;cursor:pointer}'+
'.vpqYardPlaceBtn:hover,.vpqYardPlaceBtn:focus-visible{background:#e2f8ed;border-color:#62a58e}'+
'#vpqWingHits{position:absolute;inset:0;z-index:5;pointer-events:none}.vpqWingHit{position:absolute;pointer-events:auto;background:transparent;border:2px solid transparent;border-radius:16px;box-shadow:none;transform:none!important;padding:0}.vpqWingHit:hover,.vpqWingHit:focus-visible,.vpqWingHit.vpqWingNear{border:3px solid #ffc768;background:#fff1c42c;box-shadow:0 0 17px #ffdb94;outline:2px solid #fffae4}'+
'.vpqWingHit span{position:absolute;bottom:3%;left:50%;transform:translateX(-50%);font-size:12px;font-weight:900;background:#fff9ff;border:2px solid #b4a2d4;color:#675780;border-radius:14px;padding:6px 8px;white-space:nowrap;box-shadow:0 4px 9px #604e7755}.vpqWingHit.vpqWingNear span{background:#fff2c9;border-color:#e9b15e}.vpqWingHit.vpqWingNear:after{content:"E · INTERACT";position:absolute;top:2%;left:50%;transform:translateX(-50%);background:#fff9df;border:2px solid #ecc16e;border-radius:10px;padding:4px 6px;font-size:10px;font-weight:900;white-space:nowrap}'+
'.stage[data-room="yardview"] .vpqWingHit.vpqWingNear:after{display:none!important}'+
'.stage[data-room="yardview"] #vpqWingHits{display:flex;align-items:flex-end;justify-content:space-evenly;gap:5px;padding:0 10px 7px;pointer-events:none}'+
'.stage[data-room="yardview"] #vpqWingHits>.vpqWingHit{position:relative!important;left:auto!important;top:auto!important;width:auto!important;height:34px!important;flex:1 1 0;min-width:0;display:flex;align-items:center;justify-content:center;background:#fffdf4f2!important;border:2px solid #a7c7bc!important;border-radius:12px!important;box-shadow:0 3px 8px #365b5140!important;pointer-events:auto;transition:background .15s,border-color .15s}'+
'.stage[data-room="yardview"] #vpqWingHits>.vpqWingHit span{position:static;transform:none;bottom:auto;left:auto;max-width:100%;font-size:clamp(9px,1.12vw,13px);line-height:1.12;white-space:nowrap;padding:0 2px;background:transparent;border:0;box-shadow:none;color:#446e68}'+
'.stage[data-room="yardview"] #vpqWingHits>.vpqWingHit:hover,.stage[data-room="yardview"] #vpqWingHits>.vpqWingHit:focus-visible,.stage[data-room="yardview"] #vpqWingHits>.vpqWingHit.vpqWingNear{background:#e8fbf1!important;border-color:#5aaa99!important;outline:2px solid #c8f0e4!important;box-shadow:0 1px 9px #4c927d55!important}'+
'.stage[data-room="yardview"] #vpqWingHits>.vpqWingHit.vpqWingNear:after{display:none!important}'+
'@media(max-width:650px){.stage[data-room="yardview"] #vpqWingHits{gap:2px;padding:0 4px 5px}.stage[data-room="yardview"] #vpqWingHits>.vpqWingHit{height:34px!important;border-radius:8px!important}.stage[data-room="yardview"] #vpqWingHits>.vpqWingHit span{font-size:9px;white-space:normal;text-align:center}}'+
'.stage[data-room="yardview"] #vpqWingHits{justify-content:center!important;gap:12px!important;padding:0 22px 8px!important}'+
'.stage[data-room="yardview"] #vpqWingHits>.vpqWingHit{flex:1 1 0!important;max-width:none!important;height:36px!important;border-radius:12px!important}'+
'.stage[data-room="yardview"] #vpqWingHits>.vpqWingHit span{font-size:clamp(11px,1.2vw,14px)!important}'+
'.stage[data-room="yardview"] #vpqWingHits>.vpqYardHelp{position:absolute;transform:translate(-50%,-50%)!important;display:grid;place-items:center;width:30px;height:30px;min-width:30px;padding:0;z-index:4;pointer-events:auto;background:#fffdf3ef;border:2px solid #77b2a2;border-radius:50%;color:#477c74;font-size:18px;font-weight:900;box-shadow:0 3px 8px #3d6f6250}'+
'.stage[data-room="yardview"] #vpqWingHits>.vpqYardHelp:hover,.stage[data-room="yardview"] #vpqWingHits>.vpqYardHelp:focus-visible{background:#e4f9ed;border-color:#3b9f87;outline:2px solid #ffedb6;box-shadow:0 0 0 4px #c4eee1a8}'+
'@media(max-width:650px){.stage[data-room="yardview"] #vpqWingHits{gap:5px!important;padding:0 7px 6px!important}.stage[data-room="yardview"] #vpqWingHits>.vpqWingHit span{font-size:10px!important}.stage[data-room="yardview"] #vpqWingHits>.vpqYardHelp{width:26px;height:26px;min-width:26px;font-size:16px}}'+
'.stage[data-room="yardview"] #vpqWingHits>.vpqWingHit .vpqYardButtonQuestion{position:static;display:inline-grid;place-items:center;flex:none;transform:none;width:21px;height:21px;min-width:21px;border-radius:50%;border:2px solid #7bb5a6;background:#f0fffa;color:#39796d;font-size:13px;font-weight:1000;line-height:1;box-shadow:none;margin-left:7px}'+
'.stage[data-room="yardview"] #vpqWingHits>.vpqWingHit{gap:4px;white-space:nowrap}'+
'.stage[data-room="yardview"] #vpqWingHits>.vpqWingHit .vpqYardButtonLabel{position:static;transform:none;background:transparent;border:none;box-shadow:none;white-space:nowrap;padding:0}'+
'@media(max-width:650px){.stage[data-room="yardview"] #vpqWingHits>.vpqWingHit .vpqYardButtonQuestion{width:18px;height:18px;min-width:18px;font-size:11px;margin-left:2px}.stage[data-room="yardview"] #vpqWingHits>.vpqWingHit .vpqYardButtonLabel{white-space:normal}}'+
'.vpqYardWindowEntry{left:8.3%!important;top:20.8%!important;width:14.8%!important;height:31%!important;min-width:0!important;padding:0!important;border:2px solid transparent!important;border-radius:9px!important;background:transparent!important;box-shadow:none!important}'+
'.vpqCatGlassEntry{left:83%!important;top:24%!important;width:12.2%!important;height:36%!important;min-width:0!important;padding:0!important;border:2px solid transparent!important;border-radius:9px!important;background:transparent!important;box-shadow:none!important}'+
'.vpqYardWindowEntry span,.vpqCatGlassEntry span{position:absolute;right:3px;top:3px;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;border:1px solid #ad9abe;background:#fffdf6e8;color:#5e537c;font-size:12px;box-shadow:0 2px 5px #51486d33}'+
'.vpqYardWindowEntry:hover,.vpqYardWindowEntry:focus-visible,.vpqCatGlassEntry:hover,.vpqCatGlassEntry:focus-visible{background:#ffffff0d!important;border-color:#aa9cc1!important;box-shadow:0 0 4px #b9a4d560!important;outline:none!important}'+
'#vpqReceptionExtras{position:absolute;inset:0;z-index:6;pointer-events:none}.vpqReceptionExtra{position:absolute;pointer-events:auto;background:#fffaf4f0;border:2px solid #b59bcc;color:#67517e;border-radius:13px;padding:7px 10px;font-size:12px;font-weight:900;box-shadow:0 5px 8px #68547f55}.vpqReceptionExtra:hover,.vpqReceptionExtra:focus-visible{background:#fff3c8;border-color:#e0b056}@media(max-width:650px){.vpqWingHit span{font-size:9px;white-space:normal;padding:4px}.vpqReceptionExtra{font-size:10px;padding:4px}}';
document.head.appendChild(style);
const catDoorStyle=document.createElement('style');
catDoorStyle.textContent='.stage[data-room="catcorner"] #vpqWingHits>.vpqCatReturnDoor{position:absolute!important;left:1.2%!important;top:16%!important;width:19%!important;height:61%!important;z-index:30!important;pointer-events:auto!important;border:2px solid transparent!important;background:transparent!important;box-shadow:none!important;padding:0!important;cursor:pointer!important;transform:none!important}'+
'.stage[data-room="catcorner"] #vpqWingHits>.vpqCatReturnDoor span{display:none;position:absolute;bottom:1%;left:12%;color:#563a75;font-size:12px;font-weight:900;background:#fff8f5ed;border:1px solid #bd9acb;border-radius:10px;padding:5px 8px;white-space:nowrap}'+
'.stage[data-room="catcorner"] #vpqWingHits>.vpqCatReturnDoor:hover span,.stage[data-room="catcorner"] #vpqWingHits>.vpqCatReturnDoor:focus-visible span{display:block}'+
'.stage[data-room="catcorner"] #vpqWingHits>.vpqCatReturnDoor:hover,.stage[data-room="catcorner"] #vpqWingHits>.vpqCatReturnDoor:focus-visible{outline:3px solid #ffe6a6!important;background:#fff7d911!important;border-radius:12px!important}';
document.head.appendChild(catDoorStyle);
function refresh(){
 const room=stage.dataset.room,existing=stage.querySelector('#vpqWingHits'),extras=stage.querySelector('#vpqReceptionExtras');
 if(!slots[room]&&room!=='reception'){existing?.remove();extras?.remove();return}
 if(existing?.dataset.room===room && (room!=='reception'||stage.dataset.receptionView!=='isometric'||extras))return;
 existing?.remove();extras?.remove();
 const div=document.createElement('div');div.id='vpqWingHits';div.dataset.room=room;
 if(slots[room])div.innerHTML=slots[room].map(([label,action,x])=>'<button type="button" class="vpqWingHit" data-vpqwingaction="'+action+'" style="left:'+(x-7)+'%;top:'+(room==='catcorner'?42:38)+'%;width:14%;height:'+(room==='catcorner'?35:41)+'%" aria-label="'+(room==='yardview'?'Open '+label+' learning activity':label)+'"><span class="'+(room==='yardview'?'vpqYardButtonLabel':'')+'">'+label+'</span>'+((room==='yardview'||room==='catcorner')?'<span class="vpqYardButtonQuestion" aria-hidden="true">?</span>':'')+'</button>').join('');
 if(room==='catcorner')div.innerHTML+='<button type="button" class="vpqCatReturnDoor" data-vpqwingaction="vpqWingLobby" aria-label="Return to Reception through the Cat Studio doors" title="Return to Reception"><span>← Reception</span></button>';
 if(room==='yardview')div.innerHTML+='<button type="button" class="vpqYardPlaceBtn" data-vpqwingaction="vpqYardPlaceDogs" aria-label="Place owned dog companions in yard">🐕 Place Dogs</button>';
 if(room==='yardview')div.innerHTML+='<button type="button" class="vpqYardDoorHotspot" data-vpqwingaction="vpqWingLobby" aria-label="Enter hospital reception through glass doors" title="Enter hospital"><span aria-hidden="true">Enter Hospital ↗</span></button>';
 if(room==='hallway')div.innerHTML+='<button type="button" class="vpqReceptionExtra" data-vpqwingaction="vpqWingLobby" style="left:2%;top:4%;z-index:8">← Reception Lobby</button>';
 div.addEventListener('click',e=>{const b=e.target.closest('[data-vpqwingaction]');if(b)route(b.dataset.vpqwingaction)});
 stage.appendChild(div);
 if(room==='reception'&&stage.dataset.receptionView==='isometric'){
  const n=document.createElement('div');n.id='vpqReceptionExtras';
  n.innerHTML='<button type="button" class="vpqReceptionExtra vpqYardWindowEntry" data-vpqwingaction="vpqGoYard" aria-label="View dog play yard" title="View dog play yard"><span aria-hidden="true">↗</span></button><button type="button" class="vpqReceptionExtra vpqCatGlassEntry" data-vpqwingaction="vpqGoCat" aria-label="Enter cat corner" title="Enter cat corner"><span aria-hidden="true">↗</span></button><button class="vpqReceptionExtra" data-vpqwingaction="vpqBlueprint" style="left:2%;top:3%">🗺️ Floor plan</button>';
  n.addEventListener('click',e=>{const b=e.target.closest('[data-vpqwingaction]');if(b)route(b.dataset.vpqwingaction)});
  stage.appendChild(n);
 }
}
function near(room,x){
 if(!slots[room])return null;let best=null;
 for(const [label,action,pos] of slots[room]){let d=Math.abs(pos-x);if(d<16&&(!best||d<best.d))best={label,action,d}}
 stage.querySelectorAll('#vpqWingHits .vpqWingHit').forEach(el=>el.classList.toggle('vpqWingNear',!!best&&el.dataset.vpqwingaction===best.action));
 return best;
}
function interact(room,x){const b=near(room,x);if(!b)return false;route(b.action);return true}
const mapRooms=[['🏠 Reception','reception'],['🚪 Clinical Hall','hallway'],['🩺 Exam','exam'],['❤️ Treatment','treatment'],['💊 Pharmacy','pharmacy'],['🔬 Advanced Lab','clinpath'],['🩻 Imaging','imaging'],['🛡️ One Health','isolation'],['📚 Study','study'],['🐈 Cat Corner','catcorner'],['🐕 Dog Yard','yardview'],['🧬 Mechanism Lab','mechanism'],['🧫 Necropsy & Pathology','necropsy'],['🩺 Surgery & Anesthesia','surgery'],['💉 Clinical Skills · Injection & Blood Draw','skills']];
function map(){
 const mapCells=[
  {x:31,y:38,w:145,h:120,bg:'#d8efd7',e:'🐕',name:'DOG YARD'},
  {x:190,y:38,w:145,h:120,bg:'#f5dff0',e:'🐈',name:'CAT CORNER'},
  {x:350,y:38,w:145,h:120,bg:'#f7e9c8',e:'📚',name:'STUDY'},
  {x:510,y:38,w:160,h:120,bg:'#e7e1f5',e:'💊',name:'PHARMACY'},
  {x:685,y:38,w:172,h:120,bg:'#e2f0f8',e:'🩻',name:'IMAGING'},
  {x:31,y:238,w:162,h:140,bg:'#f4dfe8',e:'🏠',name:'RECEPTION'},
  {x:209,y:238,w:122,h:140,bg:'#e0eff9',e:'🩺',name:'EXAM'},
  {x:347,y:238,w:122,h:140,bg:'#f8e0e5',e:'❤️',name:'TREATMENT'},
  {x:485,y:238,w:122,h:140,bg:'#f5ddeb',e:'🩺',name:'SURGERY'},
  {x:623,y:238,w:122,h:140,bg:'#dff1e7',e:'🛡️',name:'ONE HEALTH'},
  {x:760,y:238,w:109,h:140,bg:'#e7e1f7',e:'🔬',name:'ADV LAB'}
 ];
 const blueprint='<svg viewBox="0 0 900 410" role="img" aria-label="Cute illustrated bird-eye view of veterinary hospital rooms branching from the connected reception hallway" style="display:block;width:100%;max-height:440px;background:#e8f2e6;border:3px solid #bda7d3;border-radius:20px">'+
 '<defs><pattern id="vpqBlueprintTiles" width="23" height="23" patternUnits="userSpaceOnUse"><path d="M23 0H0V23" fill="none" stroke="#e5ddf3" stroke-width="2"/></pattern></defs>'+
 '<rect x="12" y="13" width="875" height="384" rx="22" fill="#fff9fd" stroke="#bbafd0" stroke-width="6"/>'+
 '<path d="M123 188H853" stroke="#c6accd" stroke-width="43" stroke-linecap="round"/>'+
 '<path d="M123 188H853" stroke="#efdef4" stroke-width="34" stroke-linecap="round"/>'+
 '<text x="485" y="194" text-anchor="middle" font-family="Arial" font-size="17" font-weight="900" fill="#7b6297">CONTINUOUS CLINIC HALLWAY</text>'+
 mapCells.map(v=>'<g><rect x="'+v.x+'" y="'+v.y+'" width="'+v.w+'" height="'+v.h+'" rx="13" fill="'+v.bg+'" stroke="#b59fc2" stroke-width="4"/>'+
 '<rect x="'+(v.x+8)+'" y="'+(v.y+10)+'" width="'+(v.w-16)+'" height="'+(v.h-29)+'" rx="9" fill="url(#vpqBlueprintTiles)" opacity=".65"/>'+
 '<text x="'+(v.x+v.w/2)+'" y="'+(v.y+v.h/2+3)+'" text-anchor="middle" font-size="34">'+v.e+'</text>'+
 '<text x="'+(v.x+v.w/2)+'" y="'+(v.y+v.h-11)+'" text-anchor="middle" font-family="Arial" font-size="12" font-weight="900" fill="#65547e">'+v.name+'</text></g>').join('')+
 '<path d="M74 29q18 -18 36 0M803 389q24 -14 48 0" stroke="#a7c5aa" stroke-width="8" fill="none"/>'+
 '<text x="26" y="398" font-size="23">🐾</text><text x="840" y="32" font-size="23">🐾</text></svg>';
 api.showModal('🗺️ Vet Pharm Quest · Building Blueprint','<p>Illustrated navigation plan (not to scale). Choose any room below to enter it. Imaging, Mechanism Lab and Necropsy can also be reached from the buttons.</p>'+blueprint+'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(155px,1fr));gap:8px">'+mapRooms.filter(([n,k])=>rooms[k]).map(([n,k])=>'<button data-vpqwingmap="'+k+'" style="border:2px solid #cfb6dd;background:#f9f1fd;border-radius:14px;padding:14px;text-align:left;font-weight:900">'+n+'</button>').join('')+'</div>');
}
function inventory(){if(!state.receptionHabitats)state.receptionHabitats={owned:[],placed:[]};const v=state.receptionHabitats;if(!Array.isArray(v.owned))v.owned=[];if(!Array.isArray(v.placed))v.placed=[];return v}
function preview(id){
 if(catStudioById.has(id))return '<img src="'+yardEsc(catStudioById.get(id)[4])+'" alt="'+yardEsc(choices[id][0])+' preview" loading="lazy" style="display:block;width:100%;height:105px;object-fit:contain;background:#f9ecfb;border-radius:11px">';
 const bg='<svg viewBox="0 0 170 105" role="img" aria-label="Cute illustrated preview of '+choices[id][0]+'" style="display:block;width:100%;height:105px;border-radius:11px;background:#f5e9fa">';
 const close='</svg>';
 if(id==='cat-tree')return bg+'<rect x="82" y="21" width="13" height="72" fill="#b79882"/><rect x="39" y="42" width="105" height="12" rx="6" fill="#cba0ca"/><rect x="65" y="21" width="65" height="10" rx="5" fill="#b6a5df"/><ellipse cx="101" cy="15" rx="21" ry="10" fill="#e3b6ce"/><text x="31" y="80" font-size="32">🐈</text>'+close;
 if(id==='cat-wall')return bg+'<path d="M12 80h55M57 56h60M108 31h49" stroke="#cda0c7" stroke-width="11"/><text x="77" y="54" font-size="31">🐈</text><text x="122" y="28" font-size="28">🐾</text>'+close;
 if(id==='cat-toys')return bg+'<text x="22" y="69" font-size="49">🧶</text><text x="95" y="69" font-size="49">🪶</text>'+close;
 if(id==='cat-extra')return bg+'<text x="12" y="74" font-size="52">🐈</text><text x="94" y="74" font-size="52">🐈</text>'+close;
 if(id==='yard-toys')return bg+'<text x="18" y="69" font-size="48">🎾</text><text x="93" y="70" font-size="49">🦴</text>'+close;
 return bg+'<path d="M18 73L78 20L135 73" fill="none" stroke="#dfa98b" stroke-width="10"/><rect x="102" y="54" width="50" height="27" rx="13" fill="#8dc4e1"/><ellipse cx="118" cy="70" rx="13" ry="17" fill="#b2d6ec"/><text x="24" y="95" font-size="14" fill="#8e6f95">AGILITY</text>'+close;
}
function shop(room){
 const bag=inventory();
 api.showModal(room==='catcorner'?'🐈 Decorate the Cat Corner':'🐕 Decorate the Dog Yard','<p>Each illustrated item has a matching placement spot in this room. Buy once, then switch between displaying or storing it whenever you like. Your main Reception Studio inventory stays separate and unchanged.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px">'+Object.entries(choices).filter(([id,v])=>v[2]===room).map(([id,v])=>'<section style="border:2px solid #d6bedd;border-radius:14px;padding:12px;background:#fff9fe">'+preview(id)+'<b>'+v[3]+' '+v[0]+'</b><p>'+ (bag.owned.includes(id)?bag.placed.includes(id)?'Owned · displayed':'Owned · stored':v[1]+' coins'+(v[4]?' · Level '+v[4]:''))+'</p><button data-vpqwingbuy="'+id+'">'+(bag.owned.includes(id)?bag.placed.includes(id)?'Store item':'Place item':'Purchase')+'</button></section>').join('')+'</div><p class="tiny">Cosmetic upgrades only. Study activities never require purchases.</p>');
}
function buy(id){
 const c=choices[id];if(!c)return;const bag=inventory();
 if(!bag.owned.includes(id)){
  const level=Math.floor((Number(state.xp)||0)/130)+1;
  if(c[4]&&level<c[4])return api.showModal('Cosmetic unlock','<p>Unlock this decoration at level '+c[4]+'. All learning activities remain available now.</p>');
  if((Number(state.coins)||0)<c[1])return api.showModal('Not enough coins','<p>Earn coins by studying. Learning activities remain available.</p>');
  state.coins-=c[1];bag.owned.push(id);
 }
 if(bag.placed.includes(id))bag.placed=bag.placed.filter(x=>x!==id);
 else {
  // Exactly one selected design per category; ownership of all variants is retained.
  const kind=catStudioById.get(id)?.[5];
  if(kind)bag.placed=bag.placed.filter(other=>catStudioById.get(other)?.[5]!==kind);
  bag.placed.push(id);
 }
 api.persist();api.updateHUD();if(stage.dataset.room===c[2])api.renderRoom();shop(c[2]);
}
const dogPrompts={
 sniff:{title:'🌸 Sniff & Sensory Enrichment',intro:'A bored dog prefers sniffing to repeated fetch. Which plan provides rewarding mental stimulation while keeping the sensory garden safe?',choices:['Let the dog search for a suitable hidden toy in a washable snuffle mat, with supervision and rest breaks','Scatter loose toy pieces and scented oils throughout the plants to intensify the search','Make the dog sprint repeatedly around the entire yard until tired'],correct:0,why:'Self-paced scent searching and foraging support species-typical exploratory behavior and mental enrichment. Start with easily found toys, increase difficulty gradually, supervise chewing and prevent ingestion of small parts. Keep planting borders separate from the search area; check exact plant identity and avoid pesticides or essential oils. Match enrichment to the individual dog and offer choice and rest.'},
 move:{title:'🦴 Move & Explore',intro:'A recovering senior dog has mild mobility limitations. Which equipment is the safest starting point?',choices:['Require high jumps across several obstacles','Choose low non-slip steps or a gentle supported ramp','Force a sprint through an agility tunnel'],correct:1,why:'Accessible low-impact options accommodate pain or weakness. Mobility activities must suit individual orthopedic and cardiovascular status; avoid forced high-impact exercise.'},
 open:{title:'🐕 Open Play & Safe Groups',intro:'The new yard includes an open running area and separate calm spaces. How should a new kennel dog be introduced to a compatible play group?',choices:['Immediately release all dogs together with shared high-value toys','Assess individual temperament and health, supervise closely, and introduce compatible dogs gradually','Let dogs decide the hierarchy without supervision'],correct:1,why:'Supervised, gradual introductions and appropriate group selection reduce conflict. Not every dog benefits from group play, and separating resources and offering retreat spaces protects welfare.'},
 rest:{title:'💧 Rest & Recover',intro:'Two dogs are becoming tense, showing stiff bodies and prolonged staring. What is the best next step?',choices:['Keep them together until they sort it out','Encourage rough play with a high-value toy','Separate calmly, provide water and quiet resting areas'],correct:2,why:'Stiff posture and hard staring can precede conflict. Separate safely and allow decompression; never assume dogs must play together. Provide water, shade and individual choice.'}
};
function dogLesson(id){
 const p=dogPrompts[id];if(!p)return;
 api.showModal(p.title,'<p>'+p.intro+'</p><div style="display:grid;gap:9px">'+p.choices.map((v,i)=>'<button data-vpqdoganswer="'+id+':'+i+'" style="text-align:left;white-space:normal;padding:12px;background:#fff9fa;border:2px solid #dbc0db;border-radius:12px">'+String.fromCharCode(65+i)+'. '+v+'</button>').join('')+'</div><p class="tiny">Choose the best dog-specific enrichment or safety decision. First correct answer earns 15 EXP and 3 coins.</p>');
}
function dogResult(id,index){
 const p=dogPrompts[id];if(!p)return;const correct=index===p.correct;
 if(!state.dogYardMastery||typeof state.dogYardMastery!=='object')state.dogYardMastery={};
 const earned=correct&&!state.dogYardMastery[id];
 if(earned){state.dogYardMastery[id]=true;state.xp=(Number(state.xp)||0)+15;state.coins=(Number(state.coins)||0)+3;api.persist();api.updateHUD()}
 api.showModal(correct?'🐾 Happy paws!':'🐕 Think about the dog\'s needs','<p><b>'+(correct?'Good choice!':'Better choice: '+p.choices[p.correct])+'</b></p><p>'+p.why+'</p><p>'+(earned?'Earned +15 EXP and +3 coins.':'No extra reward this time; replay anytime.')+'</p><button data-vpqdogretry="'+id+'">Try again</button><button data-vpqdogback="1">Back to Dog Yard</button>');
}
function route(cmd){
 if(cmd==='vpqCatCare'){
  api.showModal('🐈 Cat Care & Enrichment',
   '<p>All original feline learning stations are still here. Choose an activity:</p>'+
   '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-top:12px">'+
   '<button type="button" data-vpqcatcustom="vpqCatRest">🛏️ Rest & Hide</button>'+
   '<button type="button" data-vpqcatcustom="vpqCatClimb">🌳 Climb & Perch</button>'+
   '<button type="button" data-vpqcatcustom="vpqCatPlay">🧶 Play & Enrich</button></div>');
  return true;
 }

 if(cmd==='vpqCatCustomize'){
  api.showModal('🎨 Customize Your Cat Studio',
   '<p>Choose what you want to change in your Cat Studio. Your existing purchases and saved cats are preserved.</p>'+
   '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin:14px 0">'+
   '<button type="button" data-vpqcatcustom="vpqCatShop" style="padding:16px;min-height:80px">🧸 Decorations & furniture shop</button>'+
   '<button type="button" data-vpqcatcustom="vpqCatPlacePets" style="padding:16px;min-height:80px">🐈 Place owned cats</button>'+
   '<button type="button" data-vpqcatcustom="vpqCatDecor" style="padding:16px;min-height:80px">🪴 Previous collection</button></div>'+
   '<p class="tiny">Cosmetic towers and furniture can now be purchased with coins and level unlocks. Existing cat collection remains available.</p>');
  return true;
 }

 if(destinations[cmd]){api.changeRoom(destinations[cmd]);return true}
 if(cmd==='vpqBlueprint'){map();return true}
 if(cmd==='vpqCatRest'){api.showModal('🛏️ Hide & Rest','<p>Cozy hiding space, soft bedding and low-stress feline care. Customize resting places with your owned cat beds and seasonal nook items.</p><button data-vpqcatstudio="1">🎨 Decorate this area</button>');return true}
 if(cmd==='vpqCatClimb'){api.showModal('🌳 Climb & Perch','<p>Cats benefit from elevated perches, scratching opportunities and multiple escape routes. Swap your owned climbing tower or use previous cat upgrades.</p><button data-vpqcatstudio="1">🎨 Decorate Cat Studio</button><button data-vpqcatlegacy="1">🌳 Earlier upgrades</button>');return true}
 if(cmd==='vpqCatPlay'){if(catEnrichment)return catEnrichment.menu();return true}
 if(cmd==='vpqCatLounge'){return route('vpqCatDecor')}
 if(cmd==='vpqCatShop'){shop('catcorner');return true}
 if(cmd==='vpqCatTowerSkins'){
  const layer=window.VPQ_CATIO_LIVE_LAYER;
  if(!layer?.enabled())return true;
  const current=layer.previewSkin();
  const grid=layer.skins.map(([name,src])=>'<button type="button" data-vpqcat-towerskin="'+yardEsc(src)+'" style="display:grid;gap:5px;justify-items:center;background:#fff9ff;color:#654b7b;border:2px solid '+(current===src?'#8053ad':'#dbc4e3')+';border-radius:13px;padding:8px"><img src="'+yardEsc(src)+'" alt="" loading="lazy" style="width:115px;height:120px;object-fit:contain"><strong style="font-size:12px">'+yardEsc(name)+'</strong></button>').join('');
  api.showModal('🎨 Cat Tower Design Test','<p>Try any of the eight new tower looks <b>without purchasing or spending coins</b>. This affects only the catio visual preview on this device; owned shop items and coins stay unchanged.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:10px">'+grid+'</div><p><button type="button" data-vpqcat-towerskin="">Reset to owned tower</button></p><p class="tiny">Once we approve the placement and scale, these designs can be mapped into the real collection as appropriate.</p>');
  return true;
 }
 if(cmd==='vpqCatDecor'){if(typeof window.vpqReceptionV1?.catLounge==='function')window.vpqReceptionV1.catLounge();else api.showModal('Cat Studio decorations','Open Reception Studio → Cat Lounge while the decoration module loads.');return true}
 if(cmd==='vpqCatPlacePets'){catPlaceModal();return true}
 if(cmd==='vpqYardPlaceDogs'){yardPlaceModal();return true}
 if(cmd==='vpqYardShop'){shop('yardview');return true}
 if(cmd==='vpqCatView'){if(catBehavior)return catBehavior.menu();return true}
 if(cmd==='vpqDogSniff')return dogLesson('sniff');
 if(cmd==='vpqDogMove')return dogLesson('move');
 if(cmd==='vpqDogOpen')return dogLesson('open');
 if(cmd==='vpqDogRest')return dogLesson('rest');
 if(cmd==='vpqYardView'){api.showModal('🐕 Dog Play Yard','<p>See the play yard from the reception window. Dogs shown are part of the scenery, not unassigned patients. Safe play requires supervision, secure fencing and compatible groups.</p>');return true}
 return false;
}
const observer=new MutationObserver(()=>{const room=stage.dataset.room,el=stage.querySelector('#vpqWingHits'),extra=stage.querySelector('#vpqReceptionExtras');if(((!!slots[room]||room==='reception')!==!!el)||(el&&el.dataset.room!==room)||(room==='reception'&&stage.dataset.receptionView==='isometric'&&!extra))refresh()});
observer.observe(stage,{childList:true,attributes:true,attributeFilter:['data-room','data-reception-view']});
api.modalBody.addEventListener('change',e=>{const dog=e.target.closest('[data-vpqyardselect]');if(dog)yardUpdatePreview(dog);const cat=e.target.closest('[data-vpqcatselect]');if(cat)catUpdatePreview(cat)});
api.modalBody.addEventListener('click',e=>{const choice=e.target.closest('[data-vpqcatcustom]');if(choice){route(choice.dataset.vpqcatcustom);return;}const yardSpotBtn=e.target.closest('[data-vpqyardspotfocus]');if(yardSpotBtn){const select=Array.from(api.modalBody.querySelectorAll('[data-vpqyardselect]')).find(el=>el.dataset.vpqyardselect===yardSpotBtn.dataset.vpqyardspotfocus);if(select){select.scrollIntoView({block:'center',behavior:'smooth'});select.focus({preventScroll:true})}return;} const spotBtn=e.target.closest('[data-vpqcatspotfocus]');if(spotBtn){const select=Array.from(api.modalBody.querySelectorAll('[data-vpqcatselect]')).find(el=>el.dataset.vpqcatselect===spotBtn.dataset.vpqcatspotfocus);if(select){select.scrollIntoView({block:'center',behavior:'smooth'});select.focus({preventScroll:true})}return;}const skin=e.target.closest('[data-vpqcat-towerskin]');if(skin){const layer=window.VPQ_CATIO_LIVE_LAYER;if(layer?.setPreview(skin.dataset.vpqcatTowerskin||'')){api.renderRoom();route('vpqCatTowerSkins')}return;}const catButton=e.target.closest('[data-vpqcatassign]');if(catButton){const slot=catButton.dataset.vpqcatassign;const selected=Array.from(api.modalBody.querySelectorAll('[data-vpqcatselect]')).find(el=>el.dataset.vpqcatselect===slot);return catAssign(slot,selected?.value||'');}const yardAssignButton=e.target.closest('[data-vpqyardassign]');if(yardAssignButton){const slot=yardAssignButton.dataset.vpqyardassign;const selected=Array.from(api.modalBody.querySelectorAll('[data-vpqyardselect]')).find(el=>el.dataset.vpqyardselect===slot);return yardAssign(slot,selected?.value||'');}const dogAnswer=e.target.closest('[data-vpqdoganswer]');if(dogAnswer){const [id,n]=dogAnswer.dataset.vpqdoganswer.split(':');return dogResult(id,Number(n))}const dogRetry=e.target.closest('[data-vpqdogretry]');if(dogRetry)return dogLesson(dogRetry.dataset.vpqdogretry);if(e.target.closest('[data-vpqdogback]'))return api.closeModal();if(e.target.closest('[data-vpqcatstudio]'))return route('vpqCatLounge');if(e.target.closest('[data-vpqcatlegacy]'))return route('vpqCatShop');const el=e.target.closest('[data-vpqwingmap],[data-vpqwingbuy]');if(!el)return;if(el.dataset.vpqwingmap){api.closeModal();api.changeRoom(el.dataset.vpqwingmap)}else if(el.dataset.vpqwingbuy)buy(el.dataset.vpqwingbuy)});
refresh();return {route,refresh,near,interact,map};
};