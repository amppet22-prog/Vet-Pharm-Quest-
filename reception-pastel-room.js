/* Pastel Reception adapter. Never show old foreground cutouts over this art. */
window.VPQ_PASTEL_RECEPTION=function({state,changeRoom}){
 const stage=document.getElementById('stage'),scene=document.getElementById('scene');
 if(!stage||!scene)return null;
 const asset='pastel-reception-approved.png?v=20261130-clean-upload-v2';
 let ready=false,host=null,imageSource=asset;
 // The PNG already contains complete signage. Create invisible, accessible
 // hotspot buttons rather than painting any additional letters on the image.
 const destinations=[
  ['Exam Rooms','exam'],['Treatment Ward','treatment'],['Imaging','imaging'],
  ['Surgery','surgery'],['Necropsy Lab','necropsy'],['One Health Center','isolation'],
  ['Large Animal','farm'],['Exotics / Zoo Medicine','hallway'],['Emergency','treatment']
 ];
 const style=document.createElement('style');style.textContent=
 '#stage[data-room="reception"][data-pastel-ready="yes"]{height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:1799/874!important}'+
 '#stage[data-room="reception"][data-pastel-ready="yes"] .vpqApprovedReceptionDirect,#stage[data-room="reception"][data-pastel-ready="yes"] .vpqShadowboxArt{opacity:0!important}'+
 '#stage[data-room="reception"][data-pastel-ready="yes"] #vpqShadowHotspots .vpqShadow-directory{pointer-events:none!important}'+
 '#vpqPastelRoom{position:absolute;inset:0;z-index:3;pointer-events:none}'+
 '#vpqPastelRoom>img{width:100%;height:100%;display:block;object-fit:fill;filter:none!important}'+
 '#vpqPastelRoom .vpqPastelDirectory{position:absolute;left:23.6%;top:35.6%;width:8.7%;height:20.8%;pointer-events:none;display:grid;grid-template-rows:repeat(9,1fr)}'+
 '#vpqPastelRoom .vpqPastelDirectory button{display:block;pointer-events:auto;min-width:0;min-height:0;padding:0;border:0;border-radius:0;background:transparent;color:transparent;font-size:0;cursor:pointer}'+
 '#vpqPastelRoom .vpqPastelDirectory button:hover{background:#fff5bf33;outline:1px solid #d8b76a}'+
 '#vpqPastelRoom .vpqPastelDirectory button:focus-visible{outline:2px solid #7654a9;background:#fff6d866}';
 document.head.appendChild(style);
 function build(){
  const root=document.createElement('div');root.id='vpqPastelRoom';
  const art=document.createElement('img');art.src=imageSource;art.alt='Vet Pharm Quest pastel Reception';art.draggable=false;root.appendChild(art);
  const dir=document.createElement('div');
  dir.className='vpqPastelDirectory';dir.setAttribute('role','group');dir.setAttribute('aria-label','Hospital directory');
  destinations.forEach(([label,room])=>{
   const button=document.createElement('button');button.type='button';
   button.setAttribute('aria-label','Go to '+label);button.title='Go to '+label;
   button.addEventListener('click',ev=>{ev.stopPropagation();changeRoom(room)});
   dir.appendChild(button);
  });
  root.appendChild(dir);
  return root;
 }
 function refresh(){
  const active=ready&&stage.dataset.room==='reception'&&state.receptionView==='isometric';
  stage.dataset.pastelReady=active?'yes':'no';
  if(!active){host?.remove();host=null;return}
  if(!host||!scene.contains(host)){host=build();scene.appendChild(host)}
 }
 const sources=[asset,'assets/reception/pastel-reception-approved.png'];
 function loadCandidate(i){
  if(i>=sources.length){ready=false;refresh();return}
  const probe=new Image();
  probe.onload=()=>{imageSource=sources[i];ready=true;refresh()};
  probe.onerror=()=>loadCandidate(i+1);
  probe.src=sources[i];
 }
 loadCandidate(0);
 let queued=false;const obs=new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;refresh()})});
 obs.observe(scene,{childList:true});obs.observe(stage,{attributes:true,attributeFilter:['data-room','data-reception-view']});
 refresh();
 return Object.freeze({refresh,assetPath:asset,ready:()=>ready});
};