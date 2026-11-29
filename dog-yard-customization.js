/* VPQ Dog Yard Customization – standalone additive module (2026-11-29).
   Expects the existing game API, save model, and reception wings.
   Keeps the existing yard/characters/companion roster; no second save system.
 */
window.VPQ_DOG_YARD_CUSTOM_CREATE = function(api){
 'use strict';
 const {state,persist,updateHUD,renderRoom,showModal}=api;
 const stage=document.getElementById('stage');
 if(!stage)return null;
 const root=''; // Uploaded ZIP images currently live at repository root.
 const LEVEL_THRESHOLD=typeof api.levelThreshold==='number'?api.levelThreshold:100;
 const colors=[
  {id:'lavender',name:'Original Lavender',level:1,price:0,file:'agility_overlay_lavender.png'},
  {id:'blush',name:'Strawberry Pink',level:4,price:180,file:'agility_overlay_blush.png'},
  {id:'sky',name:'Baby Blue',level:7,price:260,file:'agility_overlay_sky.png'},
  {id:'mint',name:'Sage Garden',level:10,price:380,file:'agility_overlay_mint.png'},
  {id:'sunflower',name:'Sunshine Yellow',level:14,price:520,file:'agility_overlay_sunflower.png'}
 ];
 const toys=[
  {id:'tennis-ball',name:'Lavender Tennis Ball',level:2,price:35,file:'toy_lavender_tennis_ball.png',width:33},
  {id:'rope',name:'Pastel Rope Toy',level:3,price:60,file:'toy_pastel_rope.png',width:55},
  {id:'bone',name:'Pink Plush Bone',level:5,price:85,file:'toy_pink_plush_bone.png',width:52}
 ];
 const toyMap=new Map(toys.map(t=>[t.id,t]));
 const colorMap=new Map(colors.map(t=>[t.id,t]));
 const slots=[{id:'sniff',x:29,y:84},{id:'agility',x:41,y:81},{id:'open-left',x:52,y:86},{id:'open-right',x:68,y:87},{id:'quiet',x:79,y:82},{id:'front-left',x:33,y:94},{id:'front-right',x:69,y:94}];
 // Percent positions reference the real 1000x660 SVG yard, not the 1000x500 screenshot.
 function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
 function save(){persist();updateHUD();paint();}
 function data(){
  if(!state.vpqYardCustomV1||typeof state.vpqYardCustomV1!=='object'||Array.isArray(state.vpqYardCustomV1))state.vpqYardCustomV1={};
  const s=state.vpqYardCustomV1;
  if(!Array.isArray(s.owned))s.owned=['agility:lavender'];
  if(!s.owned.includes('agility:lavender'))s.owned.push('agility:lavender');
  if(typeof s.color!=='string'||!colorMap.has(s.color))s.color='lavender';
  if(!s.placed||typeof s.placed!=='object'||Array.isArray(s.placed))s.placed={};
  return s;
 }
 function level(){return Math.floor(Math.max(0,Number(state.xp)||0)/LEVEL_THRESHOLD)+1;}
 function has(kind,id){return data().owned.includes(kind+':'+id);}
 function buy(kind,id){
  const entry=(kind==='agility'?colorMap:toyMap).get(id);if(!entry)return;
  if(level()<entry.level){showModal('🔒 Level unlock','<p>Reach level '+entry.level+' to unlock '+esc(entry.name)+'. Learning content remains available at every level.</p>');return;}
  const saved=data(),key=kind+':'+id;
  if(!saved.owned.includes(key)){
   if(Number(state.coins)<entry.price){showModal('🪙 More coins needed','<p>'+esc(entry.name)+' costs '+entry.price+' coins. Earn coins from existing study activities.</p>');return;}
   state.coins-=entry.price;saved.owned.push(key);
  }
  if(kind==='agility')saved.color=id;
  else {
   const occupied=Object.values(saved.placed);
   if(!occupied.includes(id)){
    const available=slots.find(p=>!saved.placed[p.id]);
    if(available)saved.placed[available.id]=id;
   }
  }
  save();menu();
 }
 function place(id,slot){
  const s=data();if(!has('toy',id)||(slot&&!slots.some(t=>t.id===slot)))return;
  for(const k of Object.keys(s.placed))if(s.placed[k]===id)delete s.placed[k];
  if(slot){delete s.placed[slot];s.placed[slot]=id;}
  save();menu();
 }
 function clearSlot(slot){const s=data();delete s.placed[slot];save();menu();}
 function menu(){
  const s=data(),lv=level();
  const header='<p>Customize the existing dog yard with coins and levels. Agility colors change the existing equipment look; toy locations are fixed to safe, non-overlapping spots. Your owned dogs remain in their existing Place Dogs menu.</p>';
  const themes=colors.map(t=>{
   const owned=has('agility',t.id),locked=lv<t.level,chosen=s.color===t.id;
   return '<div class="vpq-yard-card"><img alt="" src="'+root+t.file+'"><b>'+esc(t.name)+'</b><small>'+(locked?'🔒 Level '+t.level:owned?'Owned':t.price+' coins · Level '+t.level)+'</small><button type="button" data-vpq-yard-theme="'+t.id+'" '+(locked?'disabled':'')+'>'+(chosen?'✓ Equipped':owned?'Equip':'Buy & equip')+'</button></div>';
  }).join('');
  const toyCards=toys.map(t=>{
   const owned=has('toy',t.id),locked=lv<t.level;
   const opts='<option value="">Store toy</option>'+slots.map(p=>'<option value="'+p.id+'" '+(s.placed[p.id]===t.id?'selected':'')+'>'+p.id.replaceAll('-',' ')+'</option>').join('');
   return '<div class="vpq-yard-card"><img alt="" src="'+root+t.file+'"><b>'+esc(t.name)+'</b><small>'+(locked?'🔒 Level '+t.level:owned?'Owned':t.price+' coins · Level '+t.level)+'</small>'+
    (owned?'<select data-vpq-yard-slot="'+t.id+'" aria-label="Place '+esc(t.name)+'">'+opts+'</select>':'<button type="button" data-vpq-yard-toy="'+t.id+'" '+(locked?'disabled':'')+'>Buy toy</button>')+'</div>';
  }).join('');
  showModal('🎨 Customize Dog Yard',header+'<h3>Agility color themes</h3><div class="vpq-yard-cards">'+themes+'</div><h3>Placeable toys</h3><div class="vpq-yard-cards">'+toyCards+'</div><p class="tiny">Cosmetics never block studying. Each toy is displayed at most once; purchases are remembered in the existing game state.</p>');
 }
 function paint(){
  const old=stage.querySelector('#vpqYardCustomLayer');if(old)old.remove();
  if(stage.dataset.room!=='yardview')return;
  const s=data();
  const holder=document.createElement('div');holder.id='vpqYardCustomLayer';holder.setAttribute('aria-hidden','true');
  holder.innerHTML='<svg viewBox="0 0 1000 660" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">'+
   (s.color!=='lavender'?'<image href="'+root+colorMap.get(s.color).file+'" x="0" y="0" width="1000" height="660" preserveAspectRatio="none"/>':'')+
   slots.map(p=>{
    const t=toyMap.get(s.placed[p.id]);if(!t||!has('toy',t.id))return '';
    const w=t.width,h=t.id==='tennis-ball'?t.width:t.width*.6;
    return '<image href="'+root+t.file+'" x="'+(p.x*10-w/2)+'" y="'+(p.y*6.6-h)+'" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMax meet"/>';
   }).join('')+'</svg>';
  stage.appendChild(holder);
 }
 const css=document.createElement('style');css.id='vpq-yard-custom-style';
 css.textContent='#vpqYardCustomLayer{position:absolute;inset:0;pointer-events:none;z-index:7}#vpqYardCustomLayer svg{width:100%;height:100%;display:block}'+
  '.vpq-yard-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px}.vpq-yard-card{display:grid;gap:7px;padding:10px;border:1px solid #d6b9dd;border-radius:14px;background:#fff8fe}.vpq-yard-card img{width:100%;height:95px;object-fit:contain}.vpq-yard-card small{color:#695778}.vpq-yard-card button,.vpq-yard-card select{min-height:35px}'+
  '.stage[data-room="yardview"] #vpqYardCustomButton{position:absolute;top:8px;right:12px;z-index:15;border-radius:12px;background:#fff8fdee;border:2px solid #b991cd;color:#5e4a7a;font-weight:800;padding:7px 11px}';
 document.head.appendChild(css);
 function addButton(){
  if(stage.dataset.room!=='yardview')return;
  if(!stage.querySelector('#vpqYardCustomButton')){
   const b=document.createElement('button');b.type='button';b.id='vpqYardCustomButton';b.textContent='🎨 Customize';b.addEventListener('click',menu);stage.appendChild(b);
  }
 }
 function refresh(){if(stage.dataset.room!=='yardview')return;addButton();if(!stage.querySelector('#vpqYardCustomLayer'))paint();}
 const observer=new MutationObserver(()=>refresh());observer.observe(stage,{childList:true,attributes:true,attributeFilter:['data-room']});
 const modal=document.getElementById('modalBody');
 modal?.addEventListener('click',e=>{
  const theme=e.target.closest('[data-vpq-yard-theme]');if(theme){buy('agility',theme.dataset.vpqYardTheme);return;}
  const toy=e.target.closest('[data-vpq-yard-toy]');if(toy)buy('toy',toy.dataset.vpqYardToy);
 });
 modal?.addEventListener('change',e=>{
  const el=e.target.closest('[data-vpq-yard-slot]');if(!el)return;
  if(!el.value){const slot=Object.keys(data().placed).find(k=>data().placed[k]===el.dataset.vpqYardSlot);if(slot)clearSlot(slot);}
  else place(el.dataset.vpqYardSlot,el.value);
 });
 refresh();
 return {menu,refresh,paint};
};
