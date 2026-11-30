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
 '#vpqPastelRoom .vpqPastelDirectory{position:absolute;left:23.1%;top:28%;width:9.7%;height:29.5%;box-sizing:border-box;overflow:hidden;border-radius:9px;border:2px solid #a888b0;background:#fff6f2;box-shadow:0 3px 8px #654c6333;pointer-events:auto;display:flex;flex-direction:column;font-family:Arial,sans-serif}'+
 '#vpqPastelRoom .vpqPastelDirTitle{display:flex;align-items:center;justify-content:center;min-height:16%;padding:1px 2px;background:#77518e;color:white;text-align:center;font:bold clamp(7px,.7vw,11px)/1.02 Arial,sans-serif}'+
 '#vpqPastelRoom .vpqPastelDirRows{display:grid;flex:1;min-height:0;grid-template-rows:repeat(9,minmax(0,1fr))}'+
 '#vpqPastelRoom .vpqPastelDirectory button{display:flex;align-items:center;justify-content:flex-start;gap:2px;width:100%;min-width:0;min-height:0;padding:0 2px;border:0;border-bottom:1px solid #e5dbe5;border-radius:0;background:transparent;color:#4a3b5d;white-space:nowrap;overflow:hidden;text-align:left;font:600 clamp(6px,.55vw,9px)/1 Arial,sans-serif;cursor:pointer}'+
 '#vpqPastelRoom .vpqPastelDirectory button:hover{background:#f2e5f6}'+
 '#vpqPastelRoom .vpqPastelDirectory button:focus-visible{outline:2px solid #7654a9;outline-offset:-2px;background:#f4e4f5}'+
 '#vpqPastelRoom .vpqPastelTag{position:absolute;color:#3c3553;text-align:center;font:bold clamp(7px,.9vw,13px)/1.1 Arial,sans-serif;pointer-events:none;display:flex;justify-content:center;align-items:center;overflow:hidden}'+
 '#vpqPastelRoom .vpqPastelCat{left:78.1%;top:25.8%;width:11.6%;height:5.6%;font-size:clamp(8px,.89vw,14px)}'+
 '#vpqPastelRoom .vpqPastelRetail{left:91.8%;top:30.8%;width:5.6%;height:9%;font-size:clamp(7px,.68vw,11px)}'+
 '#vpqPastelRoom .vpqPastelDog{left:4.9%;top:38.2%;width:7.7%;height:10%;font-size:clamp(8px,.9vw,14px)}'+
 '#vpqPastelRoom .vpqPastelKids{left:74.7%;top:65.9%;width:6%;height:10%;font-size:clamp(6px,.7vw,11px)}'+
 '#vpqPastelRoom .vpqPastelCoffee{left:92.8%;top:63.2%;width:4.9%;height:10%;color:#fff8ef;font-size:clamp(6px,.65vw,11px);transform:rotate(2deg)}';
 document.head.appendChild(style);
 function build(){
  const root=document.createElement('div');root.id='vpqPastelRoom';
  const art=document.createElement('img');art.src=imageSource;art.alt='Vet Pharm Quest pastel Reception';art.draggable=false;root.appendChild(art);
  const dir=document.createElement('div');dir.className='vpqPastelDirectory';
  dir.setAttribute('role','group');dir.setAttribute('aria-label','Hospital directory');
  const title=document.createElement('div');title.className='vpqPastelDirTitle';title.textContent='🐾 Hospital Directory';dir.appendChild(title);
  const rows=document.createElement('div');rows.className='vpqPastelDirRows';
  destinations.forEach(([label,room])=>{
   const button=document.createElement('button');button.type='button';button.textContent='› '+label;
   button.setAttribute('aria-label','Go to '+label);button.title='Go to '+label;
   button.addEventListener('click',ev=>{ev.stopPropagation();changeRoom(room)});
   rows.appendChild(button);
  });
  dir.appendChild(rows);root.appendChild(dir);
  [['Cat Waiting','vpqPastelCat'],['Treats & Pet Supplies','vpqPastelRetail'],['Dog Waiting','vpqPastelDog'],['Kids Waiting','vpqPastelKids'],['Coffee & Study Fuel','vpqPastelCoffee']].forEach(([label,cl])=>{
   const node=document.createElement('div');node.className='vpqPastelTag '+cl;node.textContent=label;root.appendChild(node);
  });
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