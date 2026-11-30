/* Pastel reception color-swap pilot: per-object transparent masks, never whole-room filters. */
window.VPQ_PASTEL_RECEPTION_COLORS=function({state,persist}){
 const stage=document.getElementById('stage'),scene=document.getElementById('scene');
 const bar=document.querySelector('.stageframe .controls');
 if(!stage||!scene||!bar)return null;
 // Temporary safe recolor pilot: only larger upholstery and counter panels.
 // Rug and banner masks are intentionally excluded: color-mode staining
 // produced ugly flat fills on their small patterns.
 const slots=[['chair-left','Left waiting chair'],['chair-right','Right waiting chair'],['counter-front','Reception counter front']];
 const colors={default:null,sage:'#a3b8a0',lavender:'#bf9bcf',babyblue:'#a8cce8',navy:'#536b9b',maroon:'#9c657a',pink:'#e6a6c8',orange:'#dfaa80',cream:'#e9ddd0',charcoal:'#888c92'};
 if(!state.receptionPastelColors||typeof state.receptionPastelColors!=='object')state.receptionPastelColors={};
 const saved=state.receptionPastelColors;
 const resolved=new Map(),failed=new Set();
 const css=document.createElement('style');css.textContent=
 '#vpqPastelRoom{isolation:isolate}'+
 '#vpqPastelRoom .vpqPastelMask{position:absolute;inset:0;pointer-events:none;mix-blend-mode:color;opacity:.32;z-index:1}'+
 '#vpqPastelRoom .vpqPastelDirectory,#vpqPastelRoom .vpqPastelTag{z-index:3}'+
 '#vpqPastelColorDialog{max-width:min(94vw,470px);max-height:85vh;overflow:auto;border:2px solid #c6afd8;border-radius:16px;padding:18px;background:#fffafc;color:#463a5a;box-shadow:0 12px 45px #2b254855}'+
 '#vpqPastelColorDialog::backdrop{background:#26213888}'+
 '#vpqPastelColorDialog .vpqColorRow{display:flex;gap:10px;align-items:center;justify-content:space-between;margin:9px 0;font-size:14px}'+
 '#vpqPastelColorDialog select{min-width:145px;border:1px solid #bea3cc;border-radius:8px;padding:7px;background:white}'+
 '#vpqPastelColorDialog button{margin-top:12px;padding:8px 14px;border-radius:8px;background:#eee1f7;border:1px solid #b9a5cc}';
 document.head.appendChild(css);
 const btn=document.createElement('button');btn.type='button';btn.textContent='🎨 Color accents (test)';btn.title='Change independently masked Reception colors';btn.hidden=true;bar.appendChild(btn);
 const dlg=document.createElement('dialog');dlg.id='vpqPastelColorDialog';
 const heading=document.createElement('h3');heading.textContent='Reception · Individual colors';dlg.appendChild(heading);
 const note=document.createElement('p');note.textContent='Subtle preview for chair upholstery and the counter. Rug, banner and furniture-set swaps are paused until their transparent artwork is aligned.';dlg.appendChild(note);
 for(const [id,label] of slots){
  const row=document.createElement('label');row.className='vpqColorRow';row.append(document.createTextNode(label));
  const select=document.createElement('select');select.dataset.slot=id;
  for(const [key,value] of Object.entries(colors)){
   const opt=document.createElement('option');opt.value=key;opt.textContent=key==='default'?'Original pastel':key==='babyblue'?'Light blue':key[0].toUpperCase()+key.slice(1);select.appendChild(opt);
  }
  select.value=colors[saved[id]]!==undefined?saved[id]:'default';
  select.addEventListener('change',()=>{saved[id]=select.value;persist();render()});
  row.appendChild(select);dlg.appendChild(row);
 }
 const close=document.createElement('button');close.type='button';close.textContent='Close';close.onclick=()=>dlg.close();dlg.appendChild(close);document.body.appendChild(dlg);
 btn.addEventListener('click',()=>{if(!dlg.open)dlg.showModal()});
 function resolve(id,index=0){
  const urls=['pastel-mask-'+id+'.png','assets/reception/color-masks/'+({ 'chair-left':'waiting-chair-left','chair-right':'waiting-chair-right','counter-front':'reception-counter-front'}[id]||id)+'.png'];
  if(index>=urls.length){failed.add(id);render();return}
  const test=new Image();test.onload=()=>{resolved.set(id,urls[index]);render()};test.onerror=()=>resolve(id,index+1);test.src=urls[index];
 }
 function render(){
  const host=scene.querySelector('#vpqPastelRoom');
  const active=!!host&&stage.dataset.room==='reception'&&stage.dataset.pastelReady==='yes';
  btn.hidden=!active||resolved.size===0;
  if(!active)return;
  for(const [id] of slots){
   const previous=host.querySelector('[data-vpq-pastel-color="'+id+'"]');
   const color=colors[saved[id]||'default'],src=resolved.get(id);
   if(!src||!color){previous?.remove();continue}
   const el=previous||document.createElement('div');el.className='vpqPastelMask';el.dataset.vpqPastelColor=id;el.style.backgroundColor=color;
   el.style.maskImage='url("'+src+'")';el.style.webkitMaskImage='url("'+src+'")';
   el.style.maskSize='100% 100%';el.style.webkitMaskSize='100% 100%';
   el.style.maskRepeat='no-repeat';el.style.webkitMaskRepeat='no-repeat';
   if(!previous)host.appendChild(el);
  }
 }
 slots.forEach(([id])=>resolve(id));
 let queued=false;const observer=new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;render()})});
 observer.observe(scene,{childList:true});observer.observe(stage,{attributes:true,attributeFilter:['data-room','data-pastel-ready']});
 render();return Object.freeze({render,slots:slots.map(x=>x[0])});
};