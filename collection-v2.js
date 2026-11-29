/* Vet Pharm Quest Collection v2 — stable unified UI; original purchase records untouched. */
window.VPQ_COLLECTION_V2=function(api){
'use strict';
const {state,persist,updateHUD,renderRoom,showModal,originals,rewards,escapeHtml,slotMatch,slotsFor,resolvedSlots}=api;
const body=document.getElementById('modalBody');
let room='all';
const esc=x=>escapeHtml(String(x??''));
const roomNames={all:'All owned',reception:'Reception',catcorner:'Cat Studio',yardview:'Dog Yard',treatment:'Treatment',study:'Student Lounge'};
const loungeSlots={'lounge-coffee-deluxe':'coffee','lounge-microwave':'microwave','lounge-snack-bin':'snack','lounge-egg-chair':'seating','lounge-hanging-chair':'seating','lounge-stools':'stools','lounge-vines':'vines','lounge-planter-pack':'plants','lounge-reptile-deluxe':'habitat','lounge-magazines':'magazines','lounge-coffee-table':'table'};
const sourceRoom=x=>x.id.startsWith('lounge-')?'study':
 x.type==='dogBed'||x.id.startsWith('yard-')?'yardview':
 x.type==='catBed'||x.type?.startsWith('cat')?'catcorner':'reception';
const stock=()=>[...originals().filter(x=>(state.receptionCollection?.owned||[]).includes(x.id)).map(x=>({x,original:true,room:sourceRoom(x)})),...rewards().filter(x=>(state.upgrades||[]).includes(x.id)).map(x=>({x,original:false,room:x.levelRoom||'reception'}))];
function active(x,original){
 const bag=state.receptionCollection||{};
 if(original){if(x.id.startsWith('lounge-'))return state.studyLoungeDecor?.[loungeSlots[x.id]]===x.id;return x.type==='wall'?bag.equippedWall===x.id:(bag.placed||[]).includes(x.id)}
 if(x.furnitureKind==='flag')return state.activeFlag===x.id;
 if(x.furnitureKind==='sofa'&&x.levelRoom==='reception')return state.activeReceptionLevelSofa===x.id;
 if(x.theme)return state.activeTheme===x.theme;
 if(!x.furnitureKind)return !(state.classicRewardHidden||[]).includes(x.id);
 return !(state.furnitureHidden||[]).includes(x.id)&&!!slotMatch(x);
}
function visual(x,original){
 if(x.id.startsWith('lounge-'))return window.VPQ_STUDY_LOUNGE_THUMB?.(x)||'<span class="vpqV2Pending">Lounge illustration loading</span>';
 if(x.type==='wall'&&x.id.startsWith('paint-')&&x.color)return '<span class="vpqV2Swatch" style="background:'+esc(x.color)+'"></span>';
 const previewFiles={
  'wall-floral':'wallpaper-spring-approved.webp','wall-halloween':'wallpaper-halloween-approved.webp',
  'wall-pride':'wallpaper-pride-approved.webp','wall-winter':'wallpaper-winter-approved.webp',
  'wall-christmas':'wallpaper-christmas-theme.svg','wall-hanukkah':'wallpaper-hanukkah-theme.svg',
  'wall-kwanzaa':'wallpaper-kwanzaa-theme.svg','wall-snowglow':'wallpaper-snowglow-theme.svg',
  'wall-valentines':'wallpaper-valentines-theme.svg','wall-stpatricks':'wallpaper-stpatricks-theme.svg',
  'wall-midnight':'wallpaper-midnight-theme.svg','wall-unicorn':'wallpaper-unicorn-theme.svg',
  'wall-boho':'wallpaper-boho-theme.svg','wall-coffee':'wallpaper-coffee-theme.svg',
  'wall-scifi':'wallpaper-scifi-theme.svg'
 };
 const file=previewFiles[x.id]||(x.type==='plantFloor'?'plant-'+x.id.replace(/^plant-/,'')+'.svg':null);
 if(file)return '<img loading="lazy" src="assets/reception/'+esc(file)+'" alt="">';
 const src=window.VPQ_RECEPTION_MODULAR_ASSETS?.manifest?.[x.id]?.src;
 if(src)return '<img loading="lazy" src="'+esc(src)+'" alt="">';
 if(!original){
  const out=window.VPQ_REWARD_ART?.art?.(x);
  if(out)return out;
 }
 return '<span class="vpqV2Pending">Artwork needed</span>';
}
function placeControl(x,original){
 if(original||!x.furnitureKind||x.furnitureKind==='flag')return '';
 const roomId=x.levelRoom||'reception',available=slotsFor(roomId)||[];
 if(!available.length)return '';
 const occupied=resolvedSlots(roomId),current=occupied.get(x.id);
 const used=new Set([...occupied.entries()].filter(([id])=>id!==x.id).map(([,slot])=>slot.id));
 return '<label class="vpqV2PlaceLabel">Place at <select data-vpqv2-place="'+esc(x.id)+'" aria-label="Placement for '+esc(x.name||x.label||x.id)+'" '+(!active(x,false)?'disabled title="Equip this item before moving it"':'')+'>'+
 '<option value="">Choose position</option>'+
 available.map(slot=>'<option value="'+esc(slot.id)+'" '+(current?.id===slot.id?'selected ':'')+(used.has(slot.id)?'disabled ':'')+'>'+esc(slot.label)+(used.has(slot.id)?' · occupied':'')+'</option>').join('')+
 '</select></label>';
}
function moveItem(id,slotId){
 const item=rewards().find(v=>v.id===id);
 if(!item||!(state.upgrades||[]).includes(id)||!active(item,false))return;
 const roomId=item.levelRoom||'reception',slots=slotsFor(roomId)||[],spot=slots.find(v=>v.id===slotId);
 if(!spot)return;
 const occupied=resolvedSlots(roomId);
 if([...occupied.entries()].some(([other,assigned])=>other!==id&&assigned.id===spot.id))return;
 state.furniturePositions=state.furniturePositions||{};
 state.furniturePositions[id]={x:spot.x,y:spot.y};
 persist();renderRoom();updateHUD();
 // Refresh only placement selectors to preserve the player's current catalog view.
 body.querySelectorAll('[data-vpqv2-place]').forEach(select=>{
  const piece=rewards().find(v=>v.id===select.dataset.vpqv2Place);
  if(!piece)return;
  const usedSlots=resolvedSlots(piece.levelRoom||'reception'),mine=usedSlots.get(piece.id);
  const occupiedIds=new Set([...usedSlots.entries()].filter(([key])=>key!==piece.id).map(([,v])=>v.id));
  [...select.options].forEach(o=>{if(!o.value)return;o.disabled=occupiedIds.has(o.value);o.selected=mine?.id===o.value});
 });
}
function open(){
 const all=stock(),shown=all.filter(v=>room==='all'||v.room===room||(room==='study'&&v.x.id.startsWith('lounge-')));
 const tabs=Object.entries(roomNames).map(([id,label])=>'<button data-vpqv2-room="'+id+'" class="'+(id===room?'selected':'')+'">'+label+'</button>').join('');
 const cards=shown.map(({x,original,room:r})=>{
  const yes=active(x,original),name=x.name||x.label||x.id;
  const desc=original?(x.type==='wall'?'Wall color':x.type||'Decor'):x.themeGroup||x.furnitureKind||'Classic reward';
  const available=original||x.furnitureKind||x.theme||x.deco||['garden','pharmDeco','wardDeco','certificate'].includes(x.id);
  return '<article class="vpqV2Card" data-vpqv2-name="'+esc(name.toLowerCase())+'"><div class="vpqV2Art">'+visual(x,original)+'</div><b>'+esc(name)+'</b><small>'+esc(desc)+' · '+esc(roomNames[r]||r)+'</small>'+(available?'<button data-vpqv2-toggle="'+esc(x.id)+'" data-vpqv2-original="'+(original?'1':'0')+'" class="'+(yes?'active':'')+'">'+(yes&&x.id==='paint-peach'?'✓ Default':yes?'✓ Unequip':'Equip')+'</button>':'<span class="vpqV2Pending">Owned · display mapping pending</span>')+placeControl(x,original)+'</article>';
 }).join('');
 showModal('💝 My Collection · Clinic Inventory','<p class="vpqV2Hint"><b>'+all.length+' owned items.</b> Equip or unequip directly. Fixed room positions only—no dragging, fake preview, or bouncing into another menu.</p><div class="vpqV2Toolbar"><input type="search" data-vpqv2-search="1" placeholder="Search owned items" aria-label="Search owned items"><button data-vpqv2-rewards="1">⭐ Reward boutique</button><button data-vpqv2-lounge="1">🌿 Lounge Studio</button><button data-vpqv2-owner="1">🔒 Owner Catalog QA</button></div><div class="vpqV2Tabs">'+tabs+'</div><div class="vpqV2Grid">'+(cards||'<p>No owned items in this room yet.</p>')+'</div>');
}
function toggle(id,original){
 const x=(original?originals():rewards()).find(v=>v.id===id);
 if(!x)return;
 if(original){
  const bag=state.receptionCollection;
  if(!bag||(bag.owned||[]).indexOf(id)<0)return;
  if(x.id.startsWith('lounge-')){const slot=loungeSlots[id];if(!slot)return;state.studyLoungeDecor=state.studyLoungeDecor||{};const defaults={coffee:'basic',habitat:'basic',vines:'basic',plants:'basic'};state.studyLoungeDecor[slot]=state.studyLoungeDecor[slot]===id?(defaults[slot]||'none'):id;}
  else if(x.type==='wall')bag.equippedWall=bag.equippedWall===id?'paint-peach':id;
  else{
   bag.placed=Array.isArray(bag.placed)?bag.placed:[];
   if(bag.placed.includes(id))bag.placed=bag.placed.filter(v=>v!==id);
   else{
    const unique=new Set(['furniture','rug','coffeeTable','floorLamp','tableLamp','ottoman','catHide','catAccess','catBridge','catTunnel','catPuzzle','catWand','catHammock','catScratch','catCompanion','catRoomToy','catRoomWindow','catRoomBasket','dogBed','catBed','themeDisplay','deskAccent','hanging','catAccent','plantFloor','tableTop']);
    const variants=originals().filter(v=>(v.type===x.type&&unique.has(x.type))||(x.type==='plantFloor'&&v.id==='decor-planter')||(id==='decor-planter'&&v.type==='plantFloor')).map(v=>v.id);
    const families=[['decor-cat-tree','decor-cat-tree-cloud','decor-cat-tree-castle','decor-cat-tree-forest','decor-cat-tree-moon'],['decor-carrier','decor-cat-carrier-cozy']];
    const family=families.find(v=>v.includes(id))||[];
    bag.placed=bag.placed.filter(v=>!variants.includes(v)&&!family.includes(v));bag.placed.push(id);
   }
  }
 }else{
  if(!(state.upgrades||[]).includes(id))return;
  state.furnitureHidden=Array.isArray(state.furnitureHidden)?state.furnitureHidden:[];
  if(x.furnitureKind==='flag')state.activeFlag=state.activeFlag===id?'':id;
  else if(x.furnitureKind==='sofa'&&x.levelRoom==='reception')state.activeReceptionLevelSofa=state.activeReceptionLevelSofa===id?'':id;
  else if(x.theme)state.activeTheme=state.activeTheme===x.theme?'default':x.theme;
  else if(!x.furnitureKind){state.classicRewardHidden=Array.isArray(state.classicRewardHidden)?state.classicRewardHidden:[];state.classicRewardHidden=state.classicRewardHidden.includes(id)?state.classicRewardHidden.filter(v=>v!==id):[...state.classicRewardHidden,id];}
  else if(active(x,false))state.furnitureHidden.push(id);
  else {
   state.furnitureHidden=state.furnitureHidden.filter(v=>v!==id);
   if(x.furnitureKind){
    // Each specific item category replaces other styles in its room; no stacking.
    for(const other of rewards())if(other.id!==id&&other.levelRoom===x.levelRoom&&other.furnitureKind===x.furnitureKind&&(state.upgrades||[]).includes(other.id)&&!state.furnitureHidden.includes(other.id))state.furnitureHidden.push(other.id);
    const used=resolvedSlots(x.levelRoom),has=used.has(id);
    if(!has){
     const occupied=new Set([...used.values()].map(v=>v.id)),slot=slotsFor(x.levelRoom).find(v=>!occupied.has(v.id));
     if(!slot){state.furnitureHidden.push(id);return}
     state.furniturePositions=state.furniturePositions||{};
     state.furniturePositions[id]={x:slot.x,y:slot.y};
    }
   }
  }
 }
 persist();updateHUD();renderRoom();
 // Never rebuild or scroll the collection modal after an Equip/Unequip click.
 // Update every visible button in place, preserving search, room filter and scroll position.
 body.querySelectorAll('[data-vpqv2-toggle]').forEach(button=>{
  const isOriginal=button.dataset.vpqv2Original==='1',key=button.dataset.vpqv2Toggle;
  const item=(isOriginal?originals():rewards()).find(v=>v.id===key);
  if(!item)return;
  const on=active(item,isOriginal);
  button.textContent=on&&key==='paint-peach'?'✓ Default':on?'✓ Unequip':'Equip';
  button.classList.toggle('active',on);
  button.setAttribute('aria-pressed',on?'true':'false');
  const placement=button.closest('.vpqV2Card')?.querySelector('[data-vpqv2-place]');
  if(placement)placement.disabled=!on;
 });
}
body.addEventListener('change',e=>{if(!e.target.matches('[data-vpqv2-place]'))return;moveItem(e.target.dataset.vpqv2Place,e.target.value)});
body.addEventListener('input',e=>{if(!e.target.matches('[data-vpqv2-search]'))return;const q=e.target.value.toLowerCase().trim();body.querySelectorAll('.vpqV2Card').forEach(c=>{c.hidden=!c.dataset.vpqv2Name.includes(q)})});
body.addEventListener('click',e=>{
 const roomButton=e.target.closest('[data-vpqv2-room]'),equip=e.target.closest('[data-vpqv2-toggle]');
 if(roomButton){e.preventDefault();e.stopImmediatePropagation();room=roomButton.dataset.vpqv2Room;open()}
 if(equip){e.preventDefault();e.stopImmediatePropagation();toggle(equip.dataset.vpqv2Toggle,equip.dataset.vpqv2Original==='1')}
 const shop=e.target.closest('[data-vpqv2-rewards]');if(shop){e.preventDefault();e.stopImmediatePropagation();window.VPQ_OPEN_LEVEL_REWARDS?.()}
 const lounge=e.target.closest('[data-vpqv2-lounge]');if(lounge){e.preventDefault();e.stopImmediatePropagation();window.VPQ_OPEN_LOUNGE_DECOR?.()}
 const owner=e.target.closest('[data-vpqv2-owner]');if(owner){e.preventDefault();e.stopImmediatePropagation();window.VPQ_OPEN_OWNER_COLLECTION_AUDIT?.()}
},true);
const css=document.createElement('style');
css.textContent='.vpqV2Hint{background:#f2f1fc;border-radius:12px;padding:11px 13px;font-size:12px}.vpqV2Toolbar,.vpqV2Tabs{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0}.vpqV2Toolbar input{flex:1 1 200px;min-height:39px;padding:8px;border:1px solid #bdcce1;border-radius:9px}.vpqV2Toolbar button,.vpqV2Tabs button{font-size:12px;padding:8px;border-radius:9px}.vpqV2Tabs .selected{background:#dbf0e8;border:2px solid #7eb69c}.vpqV2Grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(155px,1fr));gap:10px}.vpqV2Card{display:flex;flex-direction:column;gap:5px;min-width:0;padding:10px;border:1px solid #d5cae8;border-radius:13px;background:#fff}.vpqV2Card[hidden]{display:none}.vpqV2Card b{font-size:12px;line-height:1.35}.vpqV2Card small{font-size:11px;color:#687a8b}.vpqV2Art{height:106px;display:grid;place-items:center;overflow:hidden;background:#f7f5fc;border-radius:10px}.vpqV2Art img,.vpqV2Art svg{max-width:100%;max-height:100%;object-fit:contain}.vpqV2Card button{margin-top:auto;padding:9px;border-radius:9px}.vpqV2Card button.active{background:#e3f4ea;border-color:#91bc9e;color:#315e45}.vpqV2Swatch{height:62px;width:75%;border-radius:9px;border:3px solid #d8cde4}.vpqV2Pending{font-size:11px;color:#8c7892}';
css.textContent+=' .vpqV2PlaceLabel{display:grid;gap:4px;font-size:11px;color:#4b6271;font-weight:800}.vpqV2PlaceLabel select{width:100%;max-width:100%;min-height:36px;font:inherit;border:1px solid #afc6c3;border-radius:8px;background:#fff;padding:4px}.vpqV2Art .vpqV2Pending{display:block;text-align:center;padding:9px;color:#786f82}';
document.head.appendChild(css);
return {open,toggle};
};