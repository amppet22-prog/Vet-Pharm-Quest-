/* Pastel Reception adapter. Never show old foreground cutouts over this art. */
window.VPQ_PASTEL_RECEPTION=function({state,changeRoom}){
 'use strict';
 const stage=document.getElementById('stage'),scene=document.getElementById('scene');
 if(!stage||!scene)return null;
 const asset='assets/reception/pastel-reception-approved.png';
 let ready=false,host=null,imageSource=asset;
 const destinations=[['Exam Rooms','exam'],['Treatment Ward','treatment'],['Imaging','imaging'],['Surgery','surgery'],['Necropsy Lab','necropsy'],['One Health','isolation'],['Large Animal','farm'],['Exotics / Zoo','hallway'],['Emergency','treatment']];
 const style=document.createElement('style');style.textContent=
 '#stage[data-room="reception"][data-pastel-ready="yes"]{height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:1799/874!important}'+
 '#stage[data-room="reception"][data-pastel-ready="yes"] .vpqApprovedReceptionDirect,#stage[data-room="reception"][data-pastel-ready="yes"] .vpqShadowboxArt{opacity:0!important}'+
 '#stage[data-room="reception"][data-pastel-ready="yes"] #vpqShadowHotspots .vpqShadow-directory{pointer-events:none!important}'+
 '#vpqPastelRoom{position:absolute;inset:0;z-index:3;pointer-events:none}'+
 '#vpqPastelRoom>img{width:100%;height:100%;display:block;object-fit:fill;filter:none!important}'+
 '#vpqPastelRoom .vpqPastelDirectory{position:absolute;left:23.1%;top:36.8%;width:7.8%;height:19.5%;display:flex;flex-direction:column;pointer-events:auto}'+
 '#vpqPastelRoom .vpqPastelDirectory button{display:block;flex:1;min-height:0;padding:0 1px;border:0;background:transparent;text-align:left;color:#443863;font:bold clamp(5px,.78vw,10px)/1 Arial,sans-serif;cursor:pointer}'+
 '#vpqPastelRoom .vpqPastelDirectory button:hover,#vpqPastelRoom .vpqPastelDirectory button:focus-visible{background:#fff8e4d9;outline:1px solid #a88cc9}'+
 '#vpqPastelRoom .vpqPastelTag{position:absolute;color:#493e61;text-align:center;font:bold clamp(7px,1vw,14px)/1.1 Arial,sans-serif}'+
 '#vpqPastelRoom .vpqPastelCat{left:78.1%;top:26.1%;width:11.5%}'+
 '#vpqPastelRoom .vpqPastelRetail{left:92.3%;top:33%;width:5.2%;font-size:clamp(6px,.84vw,11px)}'+
 '#vpqPastelRoom .vpqPastelDog{left:4.4%;top:38.9%;width:9.3%}'+
 '#vpqPastelRoom .vpqPastelKids{left:75%;top:65.9%;width:6.2%;font-size:clamp(6px,.8vw,11px)}';
 document.head.appendChild(style);
 function build(){
  const root=document.createElement('div');root.id='vpqPastelRoom';
  const art=document.createElement('img');art.src=imageSource;art.alt='Vet Pharm Quest pastel Reception';art.draggable=false;root.appendChild(art);
  const dir=document.createElement('div');dir.className='vpqPastelDirectory';dir.setAttribute('aria-label','Hospital directory');
  destinations.forEach(([label,room])=>{const b=document.createElement('button');b.type='button';b.textContent='› '+label;b.title='Go to '+label;b.addEventListener('click',e=>{e.stopPropagation();changeRoom(room)});dir.appendChild(b)});
  root.appendChild(dir);
  [['Cat Waiting','vpqPastelCat'],['Treats & Pet Supplies','vpqPastelRetail'],['Dog Waiting','vpqPastelDog'],['Kids Waiting','vpqPastelKids']].forEach(([label,cl])=>{const node=document.createElement('div');node.className='vpqPastelTag '+cl;node.textContent=label;root.appendChild(node)});
  return root;
 }
 function refresh(){
  const active=ready&&stage.dataset.room==='reception'&&state.receptionView==='isometric';
  stage.dataset.pastelReady=active?'yes':'no';
  if(!active){host?.remove();host=null;return}
  if(!host||!scene.contains(host)){host=build();scene.appendChild(host)}
 }
 const sources=[asset,'pastel-reception-approved.png'];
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