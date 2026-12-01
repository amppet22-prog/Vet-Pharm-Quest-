/* Vet Pharm Quest — uploaded full-body avatar gallery.
 * Replaces legacy mismatched roster/atlas with one file per character.
 * Preserves 'roster-28' Alexandria and 'roster-29' Gary.
 */
window.VPQ_UPLOADED_AVATAR_GALLERY=function(api){
 'use strict';
 const {gallery,getForm,getState,modalBody,applyDefaultAvatar}=api;
 const items=Array.isArray(window.VPQ_UPLOADED_AVATARS)?window.VPQ_UPLOADED_AVATARS:[];
 const byId=new Map(items.map(x=>[x.id,x]));
 const UNSELECTED='avatar-placeholder';
 const placeholderURL='Pick_Your_Avatar.png?v=20261201-gallery-v2';
 const needsAvatar=p=>p?.portraitId===UNSELECTED||p?.vpqAvatarChosen===false;
 const cats=['All Characters','Purple & Lavender','Blue & Navy','Teal & Green','Pink & Burgundy','Rainbow & Patterns','More Colors'];
 const ownerItems=items.filter(x=>x.collection==='Alexandria');
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const url=path=>path.split('/').map(encodeURIComponent).join('/');
 const img=(id,kind)=>{const item=byId.get(id);return item?'<img class="vpq-uploaded-image vpq-uploaded-'+kind+'" src="'+escape(url(item.path))+'" alt="Full-body veterinarian illustration" loading="'+(kind==='walk'?'eager':'lazy')+'" draggable="false">':''};
 const priorWalking=gallery.renderWalking;
 gallery.renderWalking=function(p){
  if(needsAvatar(p)){
   const av=document.getElementById('avatarSprite');if(!av)return;
   av.classList.add('vpq-portrait-walk');av.classList.remove('vpq-storybook-walk');
   const holder=av.querySelector('.vpq-game-avatar')||(()=>{const el=document.createElement('div');el.className='vpq-game-avatar';av.appendChild(el);return el})();
   holder.innerHTML='<img class="vpq-uploaded-image vpq-uploaded-walk vpq-avatar-unselected" src="'+placeholderURL+'" alt="Pick Your Avatar!" draggable="false">';
   return;
  }
  if(!byId.has(p?.portraitId))return priorWalking(p);
  const av=document.getElementById('avatarSprite');if(!av)return;
  av.classList.add('vpq-portrait-walk');av.classList.remove('vpq-storybook-walk');av.style.background='none';
  const holder=av.querySelector('.vpq-game-avatar')||(()=>{const el=document.createElement('div');el.className='vpq-game-avatar';av.appendChild(el);return el})();
  holder.innerHTML=img(p.portraitId,'walk');
 };
 const priorCreator=gallery.creator;
 gallery.creator=function(){
  const f=getForm(),id=f?.elements?.portraitId?.value;
  if(id===UNSELECTED||(!id&&getState()?.vpqAvatarChosen===false)){
   const stage=document.getElementById('vpqPreviewStage');if(!stage)return;
   const pet=stage.querySelector('.vpq-matched-pet,.vpq-preview-pet')?.outerHTML||'';
   stage.innerHTML='<div class="vpq-uploaded-preview vpq-avatar-unselected-preview"><img src="'+placeholderURL+'" alt="Pick Your Avatar!" class="vpq-uploaded-image"></div>'+pet;
   return;
  }
  if(!byId.has(id))return priorCreator();
  const stage=document.getElementById('vpqPreviewStage');if(!stage)return;
  const pet=stage.querySelector('.vpq-preview-pet')?.outerHTML||'';
  stage.innerHTML='<div class="vpq-uploaded-preview">'+img(id,'preview')+'</div><div class="vpq-matched-pet">'+pet+'</div>';
 };
 const priorViewer=gallery.viewer;
 gallery.viewer=function(p){
  if(needsAvatar(p)){
   const root=modalBody()?.querySelector('.vpq-avatar-showcase');if(!root)return;
   const pet=root.querySelector('.vpq-matched-pet,.vpq-preview-pet')?.outerHTML||'';
   root.innerHTML='<div class="vpq-uploaded-viewer vpq-avatar-unselected-viewer"><img src="'+placeholderURL+'" alt="Pick Your Avatar!" class="vpq-uploaded-image"></div>'+pet;
   return;
  }
  if(!byId.has(p?.portraitId))return priorViewer(p);
  const root=modalBody()?.querySelector('.vpq-avatar-showcase');if(!root)return;
  const pet=root.querySelector('.vpq-preview-pet')?.outerHTML||'';
  root.innerHTML='<div class="vpq-uploaded-viewer">'+img(p.portraitId,'viewer')+'</div>'+pet;
 };
 function addGallery(){
  const f=getForm(),section=f?.querySelector('[data-vpqsection="portraits"]');
  if(!section||section.querySelector('#vpqUploadedGallery'))return;
  section.querySelector('.vpq-art-select-wrap')?.remove();
  section.querySelectorAll('.vpq-roster-grid,.vpq-roster-picks,.vpq-portrait-help,.vpq-roster-note,.vpq-avatar-legacy-note').forEach(x=>x.hidden=true);
  const wrap=document.createElement('section');wrap.id='vpqUploadedGallery';wrap.className='vpq-uploaded-gallery';
  wrap.innerHTML='<h3>🐾 Choose Your Veterinarian</h3>'+
   '<p class="tiny">Select a standing character by scrub color. The same illustration appears in the gallery, preview, and hospital. Alexandria and Gary are preserved.</p>'+
   '<div class="vpq-uploaded-special"><button type="button" class="vpq-placeholder-avatar-choice" data-vpq-avatar-default="1"><img src="'+placeholderURL+'" alt="" aria-hidden="true"><span>Pick Your Avatar! · Use as Default</span></button><button type="button" data-vpqportrait="roster-29">🧢 Gary</button></div>'+
   '<div class="vpq-uploaded-filters" role="group" aria-label="Scrub color">'+cats.map((c,i)=>'<button type="button" class="'+(i===0?'active':'')+'" data-vpqcolor="'+escape(c)+'">'+escape(c)+'</button>').join('')+'</div>'+
   '<p class="tiny" id="vpqUploadedCount"></p><div class="vpq-uploaded-grid" id="vpqUploadedGrid"></div>'+
   '<details class="vpq-owner-collection" id="vpqAlexandriaChoices"><summary>🌷 Alexandria · Personal Characters <small>(optional)</small></summary><p class="tiny">Personal character options are tucked away so the full veterinarian roster stays front and center.</p><div class="vpq-uploaded-special"><button type="button" data-vpqportrait="roster-28">Alexandria · Original</button></div>'+
   (ownerItems.length?'<div class="vpq-owner-grid">'+ownerItems.map(v=>'<button type="button" class="vpq-uploaded-card vpq-owner-card" data-vpqportrait="'+escape(v.id)+'" aria-label="Choose '+escape(v.label||'Alexandria character')+'">'+img(v.id,'tile')+'<span>'+escape(v.label||'Alexandria character')+'</span></button>').join('')+'</div>':'')+'</details>';
  section.prepend(wrap);
  // Keep current selections visible for editing, but hide optional personal characters by default.
  if(f.elements.portraitId?.value==='roster-28'||ownerItems.some(v=>v.id===f.elements.portraitId?.value)){wrap.querySelector('#vpqAlexandriaChoices').open=true}
  let currentColor='All Characters';
  const draw=()=>{
   const chosen=f.elements.portraitId?.value;
   const publicItems=items.filter(v=>v.collection!=='Alexandria');
   const filtered=currentColor==='All Characters'?publicItems:publicItems.filter(v=>v.color===currentColor);
   const grid=wrap.querySelector('#vpqUploadedGrid');
   grid.innerHTML=filtered.map((v,i)=>'<button type="button" class="vpq-uploaded-card'+(v.id===chosen?' chosen':'')+'" data-vpqportrait="'+escape(v.id)+'" aria-label="Choose veterinarian '+(i+1)+'">'+img(v.id,'tile')+'<span>Vet '+String(i+1).padStart(3,'0')+'</span><span class="vpq-avatar-zoom" data-vpq-avatar-zoom="'+escape(v.id)+'" role="button" tabindex="0" aria-label="Enlarge Vet '+String(i+1).padStart(3,'0')+'">🔎</span></button>').join('');
   wrap.querySelector('#vpqUploadedCount').textContent=filtered.length+' characters shown';
   wrap.querySelectorAll('[data-vpqcolor]').forEach(b=>b.classList.toggle('active',b.dataset.vpqcolor===currentColor));
   wrap.querySelectorAll('.vpq-uploaded-special [data-vpqportrait],.vpq-owner-collection [data-vpqportrait]').forEach(b=>b.classList.toggle('chosen',b.dataset.vpqportrait===chosen));
  };
  const showZoom=id=>{
    const item=byId.get(id);if(!item)return;
    const dialog=document.createElement('dialog');dialog.className='vpq-avatar-zoom-dialog';
    dialog.setAttribute('aria-label','Enlarged veterinarian portrait');
    dialog.innerHTML='<div class="vpq-avatar-zoom-head"><strong>🔎 Veterinarian portrait</strong><button type="button" data-close-zoom>Close ✕</button></div><img src="'+escape(url(item.path))+'" alt="Enlarged full-body veterinarian illustration"><p>Choose the character from the gallery to use it in the hospital.</p>';
    document.body.appendChild(dialog);
    dialog.addEventListener('click',ev=>{if(ev.target===dialog||ev.target.closest('[data-close-zoom]'))dialog.close()});
    dialog.addEventListener('close',()=>dialog.remove(),{once:true});
    dialog.showModal();
  };
  wrap.addEventListener('keydown',e=>{const zoom=e.target.closest('[data-vpq-avatar-zoom]');if(zoom&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();showZoom(zoom.dataset.vpqAvatarZoom)}});
  wrap.addEventListener('click',e=>{
    const defaultPick=e.target.closest('[data-vpq-avatar-default]');
    if(defaultPick){
      e.preventDefault();e.stopPropagation();
      if(f.elements.portraitId)f.elements.portraitId.value=UNSELECTED;
      applyDefaultAvatar?.();
      gallery.creator();
      draw();
      return;
    }
    const filter=e.target.closest('[data-vpqcolor]');
    if(filter){currentColor=filter.dataset.vpqcolor;draw();return}
    const zoom=e.target.closest('[data-vpq-avatar-zoom]');
    if(zoom){e.preventDefault();e.stopPropagation();showZoom(zoom.dataset.vpqAvatarZoom);return}
    if(e.target.closest('[data-vpqportrait]'))setTimeout(draw,0);
  });
  draw();
 }
 const style=document.createElement('style');
 style.textContent=
'.vpq-uploaded-card{position:relative}.vpq-uploaded-card .vpq-avatar-zoom{position:absolute;top:5px;right:5px;border:1px solid #b39bd1;border-radius:999px;padding:5px;background:#fffcfff2;color:#564785;font-size:14px;line-height:1;box-shadow:0 1px 5px #4b3c6a44}.vpq-avatar-zoom:focus-visible{outline:3px solid #4b6bac}.vpq-avatar-zoom-dialog{border:2px solid #b6a7d4;border-radius:16px;width:min(90vw,480px);max-height:90vh;overflow:auto;text-align:center;padding:12px;background:#fffdfd;color:#344d6b}.vpq-avatar-zoom-dialog::backdrop{background:#24324b99}.vpq-avatar-zoom-head{display:flex;align-items:center;justify-content:space-between}.vpq-avatar-zoom-dialog img{display:block;margin:10px auto;width:auto;max-width:100%;height:min(68vh,630px);object-fit:contain}.vpq-avatar-zoom-dialog p{font-size:13px}' +
 '.vpq-owner-collection summary{cursor:pointer;font-weight:800;font-size:13px;color:#805680;list-style:revert;padding:3px 5px}.vpq-owner-collection summary small{color:#88768e;font-weight:500}.vpq-owner-collection:not([open]){padding:9px 12px;margin:9px 0;background:#fffafd;border:1px dashed #e3cee3}.vpq-owner-collection:not([open]) summary{margin:0}'+
 '.vpq-owner-collection{background:linear-gradient(130deg,#fff7f1,#f6ecff);border:2px solid #e1c6d8;border-radius:14px;padding:12px;margin:12px 0}.vpq-owner-collection h4{margin:0 0 5px;font-size:15px;color:#805680}.vpq-owner-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:9px;margin-top:8px}.vpq-owner-card{background:#fffdfb!important}.vpq-owner-card.chosen{border-color:#b47ab3!important;background:#f8eaff!important}'+
 '.vpq-placeholder-avatar-choice{display:flex!important;gap:7px;align-items:center;text-align:left}.vpq-placeholder-avatar-choice img{height:55px;width:36px;object-fit:contain}.vpq-avatar-unselected-preview img{height:220px!important;object-fit:contain}.vpq-avatar-unselected-viewer img{height:300px!important;object-fit:contain}'+
 '.vpq-uploaded-gallery{background:#fcf8ff;padding:12px;border:1px solid #decce8;border-radius:16px;margin:8px 0 14px}.vpq-uploaded-gallery h3{margin:0 0 7px}.vpq-uploaded-special,.vpq-uploaded-filters{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}.vpq-uploaded-special button,.vpq-uploaded-filters button{border:1px solid #cdb8da;border-radius:999px;background:white;padding:7px 10px;font-size:12px;color:#56416f;font-weight:700}.vpq-uploaded-filters button.active,.vpq-uploaded-special button.chosen{background:#ebd9f7;border-color:#8855ad}.vpq-uploaded-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:9px;max-height:480px;overflow-y:auto;overscroll-behavior:contain;padding:5px}.vpq-uploaded-card{min-width:0;background:white;border:2px solid #ddd0e8;border-radius:12px;padding:6px;display:flex;flex-direction:column;align-items:center;gap:5px}.vpq-uploaded-card.chosen{border-color:#8b5bb6;background:#f4e7ff}.vpq-uploaded-card span{font-size:11px;font-weight:800}.vpq-uploaded-image{display:block;object-fit:contain;object-position:center center;width:100%;height:100%;max-width:100%}.vpq-uploaded-tile{height:135px;width:100%}.vpq-uploaded-preview{min-height:225px;max-height:275px;width:100%;display:flex;justify-content:center}.vpq-uploaded-preview img{height:255px;width:auto;max-width:100%}.vpq-uploaded-viewer{height:330px;display:flex;justify-content:center}.vpq-uploaded-viewer img{height:100%;width:auto;max-width:100%}.vpq-game-avatar .vpq-uploaded-walk{position:absolute;inset:0;height:100%;width:100%;object-fit:contain;object-position:center bottom;pointer-events:none}.vpq-uploaded-gallery [hidden]{display:none!important}@media(max-width:600px){.vpq-uploaded-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.vpq-uploaded-tile{height:108px}.vpq-uploaded-gallery{padding:8px}}';
 document.head.appendChild(style);
 return {addGallery,count:items.length};
};