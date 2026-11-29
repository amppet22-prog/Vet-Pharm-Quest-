/* Read-only owner catalog QA gallery; auth is enforced by existing GitHub-owner verification before open. */
window.VPQ_OWNER_COLLECTION_QA=function(api){
'use strict';
const {state,showModal,escapeHtml,originals,rewards,loungeItems}=api;
const body=document.getElementById('modalBody');
let filter='all',query='',page=0;
const h=x=>escapeHtml(String(x??''));
const rooms={all:'Everything',reception:'Reception',catcorner:'Cat Studio',yardview:'Dog Yard',treatment:'Treatment',study:'Lounge',plants:'All plants',flags:'Flags',review:'Artwork to review'};
const wallpapers={
 'wall-floral':'wallpaper-spring-approved.webp','wall-halloween':'wallpaper-halloween-approved.webp','wall-pride':'wallpaper-pride-approved.webp','wall-winter':'wallpaper-winter-approved.webp',
 'wall-christmas':'wallpaper-christmas-theme.svg','wall-hanukkah':'wallpaper-hanukkah-theme.svg','wall-kwanzaa':'wallpaper-kwanzaa-theme.svg','wall-snowglow':'wallpaper-snowglow-theme.svg',
 'wall-valentines':'wallpaper-valentines-theme.svg','wall-stpatricks':'wallpaper-stpatricks-theme.svg','wall-midnight':'wallpaper-midnight-theme.svg','wall-unicorn':'wallpaper-unicorn-theme.svg',
 'wall-boho':'wallpaper-boho-theme.svg','wall-coffee':'wallpaper-coffee-theme.svg','wall-scifi':'wallpaper-scifi-theme.svg'
};
function inventory(){
 const base=originals().map(x=>({x,origin:'Reception Studio',room:x.id.startsWith('lounge-')?'study':(x.type==='dogBed'||x.id.startsWith('yard-'))?'yardview':(x.type==='catBed'||x.type?.startsWith('cat'))?'catcorner':'reception',owned:(state.receptionCollection?.owned||[]).includes(x.id)}));
 const level=rewards().map(x=>({x,origin:'Level Rewards',room:x.levelRoom||'reception',owned:(state.upgrades||[]).includes(x.id)}));
 return [...base,...level];
}
function art(row){
 const x=row.x,manifest=window.VPQ_RECEPTION_MODULAR_ASSETS?.manifest?.[x.id]?.src;
 if(x.id.startsWith('lounge-'))return {preview:window.VPQ_STUDY_LOUNGE_THUMB?.(x)||'',kind:'Lounge original SVG'};
 if(x.type==='wall'&&x.id.startsWith('paint-')&&x.color)return {preview:'<span class="vpqQASwatch" style="background:'+h(x.color)+'"></span>',kind:'Basic paint swatch'};
 const path=wallpapers[x.id]?('assets/reception/'+wallpapers[x.id]):x.type==='plantFloor'?('assets/reception/'+x.id+'.svg'):manifest;
 if(path)return {preview:'<img loading="lazy" src="'+h(path)+'" alt="">',kind:'Source artwork'};
 if(row.origin==='Level Rewards')return {preview:window.VPQ_REWARD_ART?.art?.(x)||'',kind:x.furnitureKind?'Procedural SVG · assess uniqueness':'Classic SVG · verify silhouette'};
 return {preview:'<span class="vpqQANeedsArt">No mapped item thumbnail</span>',kind:'Review artwork mapping'};
}
function open(){
 const all=inventory();
 // Read-only position audit: same coordinate is a review flag, not a claim of
 // visually overlapping artwork; only a live screenshot can confirm a collision.
 const positions=state.furniturePositions||{},locations=new Map();
 for(const row of all){
  const pos=positions[row.x.id];
  if(!row.owned||!pos||!Number.isFinite(Number(pos.x))||!Number.isFinite(Number(pos.y)))continue;
  const key=row.room+':'+Math.round(Number(pos.x))+':'+Math.round(Number(pos.y));
  const group=locations.get(key)||[];group.push(row.x.id);locations.set(key,group);
 }
 const placement=row=>{
  const pos=positions[row.x.id];if(!pos||!Number.isFinite(Number(pos.x))||!Number.isFinite(Number(pos.y)))return '';
  const key=row.room+':'+Math.round(Number(pos.x))+':'+Math.round(Number(pos.y));
  const group=locations.get(key)||[];
  return 'Fixed position '+Math.round(Number(pos.x))+', '+Math.round(Number(pos.y))+(group.length>1?' · ⚠ Shared coordinate: '+group.length+' items':'');
 };
 const shown=all.filter(row=>{
  const x=row.x;
  const found=(x.name||x.label||'').toLowerCase().includes(query)||x.id.toLowerCase().includes(query)||(x.themeGroup||'').toLowerCase().includes(query);
  const k=art(row).kind;
  return found&&(filter==='all'||row.room===filter||filter==='plants'&&(x.type==='plantFloor'||x.furnitureKind==='plant'||/plant|fern|orchid|pothos|lavender|flower|botanic|cactus|succulent/i.test(x.name||x.label||''))||filter==='flags'&&x.furnitureKind==='flag'||filter==='review'&&(/Review artwork/.test(k)||!art(row).preview));
 });
 const per=24,max=Math.max(1,Math.ceil(shown.length/per));page=Math.min(max-1,Math.max(0,page));
 const tabs=Object.entries(rooms).map(([key,label])=>'<button data-vpqqa-filter="'+key+'" class="'+(filter===key?'selected':'')+'">'+label+'</button>').join('');
 const cards=shown.slice(page*per,page*per+per).map(row=>{
  const x=row.x,a=art(row);
  return '<article class="vpqQACard"><div class="vpqQAArt">'+a.preview+'</div><b>'+h(x.name||x.label||x.id)+'</b><small>'+h(x.id)+'</small><small>'+h(row.origin)+' · '+h(row.room)+' · '+h(x.type||x.furnitureKind||'decor')+'</small>'+
  '<small>'+h(x.themeGroup||'Original catalog')+' · Level '+(x.levelRequired||1)+' · '+(x.price||0)+' coins</small>'+
  '<strong class="'+(row.owned?'owned':'')+'">'+(row.owned?'✓ Owned':'Unowned')+'</strong><em>'+h(a.kind)+'</em>'+(placement(row)?'<small>'+h(placement(row))+'</small>':'')+'</article>';
 }).join('');
 showModal('🔐 Owner · Master Collection QA','<p class="vpqQAInfo">Read-only source catalog. No purchases, moves or save changes here. Review all original and themed item illustrations, room assignments, prices, levels and artwork mappings.</p>'+
 '<div class="vpqQATools"><input id="vpqQASearch" value="'+h(query)+'" placeholder="Search item ID, title, or theme" aria-label="Search catalog"><button data-vpqqa-search="1">Search</button><button data-vpqqa-collection="1">← My Collection</button></div>'+
 '<div class="vpqQATabs">'+tabs+'</div><p>'+shown.length+' / '+all.length+' items · Page '+(page+1)+' of '+max+' · 24 per page</p>'+
 '<div class="vpqQAGrid">'+cards+'</div>'+
 '<div class="vpqQATools"><button data-vpqqa-page="'+(page-1)+'" '+(page===0?'disabled':'')+'>← Previous</button><button data-vpqqa-page="'+(page+1)+'" '+(page>=max-1?'disabled':'')+'>Next →</button></div>');
}
body.addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn)return;
 const d=btn.dataset;
 if(d.vpqqaFilter!==undefined){e.preventDefault();e.stopImmediatePropagation();filter=d.vpqqaFilter;page=0;open()}
 else if(d.vpqqaPage!==undefined){e.preventDefault();e.stopImmediatePropagation();page=Number(d.vpqqaPage)||0;open()}
 else if(d.vpqqaSearch!==undefined){e.preventDefault();e.stopImmediatePropagation();query=(body.querySelector('#vpqQASearch')?.value||'').trim().toLowerCase();page=0;open()}
 else if(d.vpqqaCollection!==undefined){e.preventDefault();e.stopImmediatePropagation();window.VPQ_OPEN_MY_COLLECTION?.()}
},true);
body.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='vpqQASearch'){e.preventDefault();query=(e.target.value||'').trim().toLowerCase();page=0;open()}});
const css=document.createElement('style');css.textContent='.vpqQAInfo{background:#f1f6fe;border-radius:12px;padding:12px;font-size:12px}.vpqQATools,.vpqQATabs{display:flex;flex-wrap:wrap;gap:7px;margin:11px 0}.vpqQATools input{flex:1 1 220px;border-radius:9px;padding:8px;border:1px solid #b4c7db}.vpqQATabs button.selected{background:#e4f3ed;border-color:#78b19b}.vpqQAGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:10px}.vpqQACard{display:flex;flex-direction:column;gap:5px;border:1px solid #d5c9e4;border-radius:13px;background:#fff;padding:9px;min-width:0}.vpqQAArt{display:grid;place-items:center;min-height:110px;background:#f7f5fc;border-radius:10px;overflow:hidden}.vpqQAArt img,.vpqQAArt svg{max-width:100%;max-height:110px;object-fit:contain}.vpqQACard b{font-size:12px}.vpqQACard small{font-size:10px;overflow-wrap:anywhere;color:#607287}.vpqQACard strong{font-size:11px;color:#957086}.vpqQACard strong.owned{color:#31774e}.vpqQACard em{font-style:normal;font-size:10px;color:#766d90}.vpqQANeedsArt{font-size:11px;color:#ad6077}.vpqQASwatch{height:65px;width:80%;border:3px solid #dccbe5;border-radius:9px}';document.head.appendChild(css);
return {open};
};