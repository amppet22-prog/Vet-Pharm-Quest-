/* Vet Pharm Quest — approved OR mockup inspired, original scalable surgery-room artwork.
 * Background only. Existing interactive stations / avatar / staff / save remain authoritative.
 */
(function(){
'use strict';
window.VPQ_SURGERY_ROOM_ART=function(){
 const f=(n)=>Number(n).toFixed(1);
 const rect=(x,y,w,h,fill,stroke='',r=0,sw=2)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"'+(stroke?' stroke="'+stroke+'" stroke-width="'+sw+'"':'')+'/>';
 const path=(d,stroke,sw=2,fill='none')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'" stroke-linecap="round" stroke-linejoin="round"/>';
 const txt=(x,y,t,size=13,color='#3b5b76',weight=800)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" font-weight="'+weight+'" font-family="Arial,sans-serif" text-anchor="middle">'+t+'</text>';
 const label=(x,y,w,caption)=>rect(x,y,w,22,'#fffaf1','#deb995',11,2)+txt(x+w/2,y+15,caption,10,'#694c71',900);
 const cabinet=(x,y,w,h,glass=false)=>rect(x,y,w,h,glass?'url(#sCabGlass)':'#faf3ef','#b8b5c9',5,2)+path('M'+(x+w/2)+' '+(y+4)+'v'+(h-8),'#d8d1d4',2)+rect(x+w/2-12,y+h/2-7,3,15,'#9c9ba8','',2)+rect(x+w/2+9,y+h/2-7,3,15,'#9c9ba8','',2);
 let s='<svg class="vpqSpecArt" viewBox="0 0 1000 500" preserveAspectRatio="none" role="img" aria-label="Vet Pharm Quest veterinary operating theatre; clean prep area left, operating table center, anesthesia machine, and separate recovery ward behind a glass door on the right"><defs>'+
 '<linearGradient id="sWall" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d5eaf1"/><stop offset="1" stop-color="#c4e2e1"/></linearGradient>'+
 '<linearGradient id="sFloor" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#eaf5fa"/><stop offset="1" stop-color="#bfd5e6"/></linearGradient>'+
 '<linearGradient id="sSteel" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#faffff"/><stop offset=".48" stop-color="#9ab6c2"/><stop offset="1" stop-color="#e5f4f7"/></linearGradient>'+
 '<linearGradient id="sCabGlass" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#9fc5d6"/><stop offset=".5" stop-color="#f5f7fa"/><stop offset="1" stop-color="#b1d3e1"/></linearGradient>'+
 '<linearGradient id="sGlass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e8fbff" stop-opacity=".65"/><stop offset="1" stop-color="#aac7e2" stop-opacity=".20"/></linearGradient>'+
 '<radialGradient id="sLight"><stop stop-color="#fffbea"/><stop offset=".6" stop-color="#ffefb9"/><stop offset="1" stop-color="#b9a7a8"/></radialGradient>'+
 '<filter id="sSh"><feDropShadow dx="1" dy="4" stdDeviation="4" flood-color="#46637c" flood-opacity=".25"/></filter>'+
 '</defs>';
 // Perspective theatre architecture.
 s+=rect(0,0,1000,500,'#f7fcff')+rect(0,32,1000,307,'url(#sWall)');
 s+='<polygon points="0,0 1000,0 944,60 63,60" fill="#f9fbfc"/><polygon points="0,0 63,60 63,344 0,408" fill="#a9c8d2"/><polygon points="1000,0 944,60 944,344 1000,408" fill="#a9c2d1"/>';
 s+=path('M63 60H944M63 337H944','#ecfbff',5)+path('M0 408L63 344H944L1000 408V500H0Z','#c7dce9',0,'url(#sFloor)');
 s+='<path d="M63 344L0 500M944 344L1000 500M286 344L250 500M540 344V500M771 344L801 500M0 412H1000" stroke="#fff" stroke-width="2.5" opacity=".5" fill="none"/>';
 s+='<path d="M63 343H944" stroke="#86b8c5" stroke-width="6" opacity=".5"/>';
 // Ceiling tile geometry.
 for(let x=70;x<=930;x+=140)s+=path('M'+x+' 2L'+(x+13)+' 59','#cbd8df',1);
 for(let x of [148,372,617,846])s+='<ellipse cx="'+x+'" cy="29" rx="28" ry="9" fill="#fffbe6" stroke="#fff" stroke-width="4"/>';
 s+=rect(64,61,877,9,'#f4fdff');
 // Supply and scrub side: clear wall bands and explicit non-overlapping equipment zones.
 s+=rect(101,88,284,252,'#d5e9ed')+rect(101,95,281,7,'#f6fcfb')+label(179,77,180,'CLEAN PREP &amp; SUPPLIES');
 // Two vertically stacked fixtures on the LEFT angled wall: tools above, smaller ET tube rack below.
 s+='<polygon points="0,46 99,91 99,351 0,407" fill="#aecbd5" stroke="#91b1c1" stroke-width="3"/>';
 // Tool board recessed into the angled wall; small silhouettes support the interactive overview.
 s+='<polygon points="22,109 88,132 88,226 22,240" fill="#f8fcff" stroke="#88aabe" stroke-width="3"/>';
 s+=txt(55,146,'SURGICAL',8,'#4a718e',900)+txt(55,158,'TOOLS',10,'#4a718e',900);
 s+=path('M33 169l15 16M48 169l-15 16M60 169l15 16M75 169l-15 16','#779cb0',2.4);
 s+='<circle cx="41" cy="194" r="4" fill="none" stroke="#7299ac" stroke-width="2"/><circle cx="52" cy="194" r="4" fill="none" stroke="#7299ac" stroke-width="2"/>';
 s+=path('M41 194l19 15M52 194l14 15M73 196v14','#779cb0',2);
 s+=txt(55,221,'TAP TO LEARN',7,'#7295aa',800);
 // ET rack reduced and deliberately located directly BELOW the tools board.
 s+='<polygon points="26,248 83,241 83,314 26,334" fill="#f6fcff" stroke="#91b2c1" stroke-width="3"/>';
 s+=txt(54,261,'ET TUBES',8,'#5b829b',900);
 for(let i=0;i<4;i++){let x=35+i*12;s+=rect(x,269,6,7,'#e9faff','#91b9c5',1,1)+path('M'+(x+3)+' 277v24q0 5 3 5','#86b8c4',1.7);}
 s+=path('M33 265h45','#a4c8d0',1.5);
 // One coherent sterile-supply cabinet, avoiding overlapping shelves and duplicate pack layers.
 s+=rect(181,107,188,89,'#f9fcff','#a8bdce',6,3);
 s+=path('M188 145h174M188 184h174','#a5c0ca',2.5);
 const supplyTop=[
  {x:190,w:40,label:'GAUZE',fill:'#d5eaf5'},
  {x:234,w:40,label:'GLOVES',fill:'#d8c9eb'},
  {x:278,w:40,label:'DRAPES',fill:'#c9e7de'},
  {x:322,w:39,label:'PACKS',fill:'#d2ddf2'}
 ];
 for(const u of supplyTop){
  s+=rect(u.x,115,u.w,22,u.fill,'#e9f9fc',3,1);
  s+=path('M'+(u.x+5)+' 120h'+(u.w-10),'#ffffff',1.5);
  s+=txt(u.x+u.w/2,142,u.label,7.5,'#536e87',800);
 }
 // Low second shelf: sealed labeled packages and tiny clip-hooks rather than unlabeled blocks.
 for(let i=0;i<4;i++){
  let x=190+i*44;
  s+=rect(x,154,36,24,['#c1dce8','#d6e7e4','#e0d8ee','#cddfe9'][i],'#a1c4cc',3,1.2);
  s+=rect(x+11,161,14,7,'#fffdfa','#afcdd5',2,1);
  s+=path('M'+(x+4)+' 177h28','#f7ffff',1.3);
 }
 // Closed-side cabinet is visually attached to the wall and stays clear of scrub sink.
 s+=path('M181 197h188','#9bafbd',3);
 // Floor-standing scrub sink with wall taps, deep twin basins and grounded cabinets.
 s+='<ellipse cx="185" cy="350" rx="85" ry="10" fill="#769aa4" opacity=".18"/>';
 s+=rect(112,268,144,76,'#e9f2f4','#a3bbc5',6,3);
 s+=cabinet(119,274,62,66)+cabinet(187,274,62,66);
 s+=rect(115,341,138,8,'#89abb7','#7299a8',3,2);
 s+='<polygon points="112,261 248,261 258,272 108,272" fill="url(#sSteel)" stroke="#90b0bc" stroke-width="3"/>';
 s+=rect(118,243,128,20,'#b5d0d6','#8badbb',6,3);
 s+=rect(122,247,54,13,'#799eae','#ecf9fa',8,2)+rect(184,247,54,13,'#799eae','#ecf9fa',8,2);
 for(let x of [144,206])s+=path('M'+x+' 241v-22q0 -7 7 -7h9v20','#7199aa',4);
 s+=path('M118 271h131','#f7ffff',2);
  // Wall-mounted PPE cabinet: subtle deep shelving and individually wrapped supply packs.
 // Leave lower floor area clear for the existing sink and sterilizer.
 s+='<path d="M182 109l-9 9v80l9 -3M369 109l8 9v76l-8 3" fill="#d8eaf1" stroke="#a9c3d0" stroke-width="2.5"/>';
 s+='<path d="M182 198h187" stroke="#88a7b3" stroke-width="3" opacity=".45"/>';
 // Surgical gown hanging rack to the side of the storage cabinet, above worktop height.
 s+=path('M376 137h20','#91aab8',3);
 s+='<path d="M379 150l9-11 9 11 -4 6v28h-11v-28Z" fill="#b4dce8" stroke="#8fb5c6" stroke-width="2"/>';
  // Dedicated vertical autoclave footprint, no supply trolley drawn underneath.
 s+=rect(261,210,109,116,'url(#sSteel)','#8aa9bb',7,4)+rect(270,220,91,78,'#e8f4f8','#8ea8b8',6,2);
 s+='<circle cx="315" cy="257" r="30" fill="#86a8b7" stroke="#edfaff" stroke-width="5"/><circle cx="315" cy="257" r="22" fill="#d5e9f0" stroke="#90b2bd" stroke-width="3"/>';
 s+=rect(272,305,12,7,'#79c7ac','',2)+txt(315,340,'AUTOCLAVE',10,'#577f99',900);
 // Antiseptic and scrub dispensers mounted above the basins.
 s+=rect(132,190,23,29,'#f5fbff','#8dabb9',4,2)+rect(138,195,11,13,'#a5dfcf','',3);
 s+=rect(164,190,23,29,'#f5fbff','#8dabb9',4,2)+rect(170,195,11,13,'#c9b6e4','',3);
 s+=path('M142 209v6M175 209v6','#789eac',2);
  // Autoclave control bezel and door handle.
 s+='<circle cx="345" cy="307" r="4" fill="#a1c9d6" stroke="#edfaff" stroke-width="1"/>';
 s+=path('M335 301h17','#709ca9',2);
  // Sterile prep is anchored into the room: splashback, drain, plinth and low-side shadows.
 s+='<path d="M113 267H253" stroke="#fff" stroke-width="3" opacity=".85"/>';
 s+='<path d="M112 341h144" stroke="#6f9eaa" stroke-width="3"/>';
 s+='<ellipse cx="316" cy="347" rx="50" ry="8" fill="#7094a8" opacity=".15"/>';
 s+=rect(271,326,89,15,'#d6e8ee','#9aafbe',4,2);
 s+=path('M275 337h80','#f4fcfc',2);

  // Physical partition / doorway.
 // Partial glass partition with framed pass-through between clean prep and OR.
 s+='<polygon points="382,55 402,67 402,350 382,363" fill="url(#sSteel)" stroke="#799bac" stroke-width="3"/>';
 s+='<polygon points="403,88 426,95 426,333 403,339" fill="url(#sGlass)" stroke="#a8c5d4" stroke-width="3"/>';
 s+=path('M405 107L424 129M405 165L424 190M405 229L424 254','#ffffff',3);
 s+=path('M400 80v272M429 99v229','#90b4c4',2);
 s+='<polygon points="383,353 425,341 435,349 394,365" fill="#95b5c3" stroke="#6f9da9" stroke-width="2"/>';
 s+=rect(381,343,40,8,'#9bb9c6');
 // Transparent architectural half-wall frame; floor anchoring and parallax edge.
 s+='<polygon points="401,115 425,121 425,325 401,332" fill="#f1ffff" opacity=".10"/>';
 s+=path('M398 342l28 -9M391 355l35 -12','#6d9eaa',2);
 s+='<ellipse cx="412" cy="360" rx="26" ry="7" fill="#678fa1" opacity=".14"/>';
 // The prep/OR boundary now reads as a framed, cleanable pass-through with a handle.
 s+='<path d="M402 93L429 101V335L402 342Z" fill="none" stroke="#7298a8" stroke-width="3"/>'+
 '<path d="M406 103L424 108V328L406 333Z" fill="#dff6f5" opacity=".18"/>'+
 '<path d="M419 250v27" stroke="#648b9a" stroke-width="5" stroke-linecap="round"/>'+
 '<circle cx="417" cy="261" r="4" fill="#f4fbfa" stroke="#7197a5" stroke-width="1.5"/>'+
 '<path d="M391 358L429 345" stroke="#e9f9f5" stroke-width="3"/>';
  // Header over OR area kept high, not over devices.
 // The page header already names this suite. A small theatre plaque avoids the lamp arms.
 s+=rect(472,80,146,25,'#f8fbff','#8bb5c8',11,2)+txt(545,97,'OPERATING ROOM',12,'#426b91',900);
 // Storage behind anesthesia machine is deliberately minimal.
 s+=rect(430,145,105,60,'#d9ecf3','#9eb8c6',5,2);
 for(let i=0;i<4;i++)s+=rect(438+i*23,156,17,28,['#c2d9e5','#d4c5e5','#bcd8d2','#c7cee8'][i],'#eef9fc',3,1);
 // Anesthesia machine central-left with cylinders and breathing bag.
 s+='<g filter="url(#sSh)">'+rect(429,225,109,103,'#ecf4f7','#8caab7',9,4)+rect(441,175,91,51,'#e3f0f5','#7d9fb0',6,3)+rect(450,183,64,32,'#304e66','#9bb8c4',4,2)+path('M457 201h10l5 -10 6 16 5 -7h12l6 -7 7 10','#9cdebc',2.5)+rect(450,242,75,13,'#f8fcfe','#a0bbcb',4);
 for(let x of [458,483,508])s+=rect(x,265,16,33,x===483?'#e4c4e7':'#b7d9e2','#8daebd',4);
 s+=path('M437 328v16M528 328v16','#7c9aa9',6)+'<circle cx="440" cy="348" r="6" fill="#6c8ea1"/><circle cx="525" cy="348" r="6" fill="#6c8ea1"/>';
 s+=path('M510 225q65 -25 64 40','#a5c8cf',5)+ '<ellipse cx="571" cy="273" rx="13" ry="31" fill="#69bbaa" stroke="#3d9994" stroke-width="3"/>';
 // Airway machine flowmeters, vaporizer knob and breathing circuit.
 for(let k=0;k<3;k++){let x=444+k*15;s+=rect(x,231,11,31,'#c9e9ee','#8ab5bb',4,2)+rect(x+3,240+k*3,5,12,'#77c3c2','',2);}
 s+=rect(501,230,21,24,'#e6e5f0','#a4b8ca',5,2)+'<circle cx="512" cy="242" r="6" fill="#90a6c2" stroke="#eefaff" stroke-width="2"/>';
 s+=path('M541 255q20 -17 35 7','#c3dce0',5);
 s+='</g>'; // no floating station label
 // Dedicated vaporizers, pressure gauges, flowmeters and switches are recognizable at teaching scale.
 s+=rect(443,232,82,10,'#f8fcff','#8eacba',3,2);
 for(let k=0;k<3;k++){
  let x=448+16*k;
  s+=rect(x,245,9,29,'#cdeff0','#85acb9',4,1.5);
  s+=path('M'+(x+4)+' 250v16','#79c1bf',2);
 }
 for(let k=0;k<2;k++){
  let x=496+k*18;
  s+=rect(x,244,16,29,k?'#f3d4e7':'#e8d2ed','#a6a8c5',3,1.5);
  s+='<circle cx="'+(x+8)+'" cy="256" r="5" fill="#f8fbff" stroke="#8e9aaf" stroke-width="1.5"/>';
 }

  // Pressure gauge, adjustable control knobs, and machine-mounted tubing bracket.
 s+='<circle cx="504" cy="218" r="10" fill="#eef9ff" stroke="#9cb7c5" stroke-width="2.5"/>';
 s+=path('M504 218l5 -5','#7395aa',2.5);
 s+=path('M526 220v24M526 221h13','#99bbc9',3);
 s+='<circle cx="452" cy="281" r="4" fill="#76b3b4"/><circle cx="479" cy="281" r="4" fill="#78aac9"/><circle cx="511" cy="281" r="4" fill="#b9a2ce"/>';
 // Separate labeled vaporizer knobs are visibly attached to the machine's front panel.
 s+=rect(494,287,35,16,'#f7f2fb','#9fa9c3',4,1.5);
 s+=txt(511,298,'VAP',8,'#647d9b',800);

 // Main anesthesia screen now has a recognizable airway pressure dial and device face.
 // Use unobtrusive marks rather than floating labels on top of the equipment.
 s+='<circle cx="518" cy="199" r="7" fill="#f3fcff" stroke="#92b0c1" stroke-width="2"/>';
 s+=path('M518 199l4 -4','#738ca8',2);
 s+=path('M438 314h92','#a3bfca',2.5);
 s+=rect(450,313,68,8,'#ecf4f8','#9db6c0',3,1);
 // Make the cylinder transparent and textured with granular absorbent.
  // Anesthesia bedside accessory: calibrated absorber canister and organized looped hoses.
 s+='<ellipse cx="546" cy="315" rx="17" ry="7" fill="#547d91" opacity=".12"/>';
 s+=rect(535,255,20,52,'#e1f2f4','#90b5bd',6,3);
 s+='<circle cx="545" cy="267" r="5" fill="#b0d5d6"/>';
 s+=path('M535 274q-12 -9 -17 -19','#8fbcc3',3);
  // Small integrated wheels and breathing apparatus controls, not another free-standing box.
 for(let x of [447,473,501])s+='<circle cx="'+x+'" cy="326" r="4.5" fill="#718f9f" stroke="#d3e6ed" stroke-width="1.5"/>';
 s+='<path d="M447 323h55" stroke="#93b0ba" stroke-width="2"/>';

  // Absorber transparent canister with granules and a looped reservoir circuit.
 s+=rect(534,275,20,35,'#dceeee','#8dadb3',5,2);
 for(let i=0;i<4;i++)s+='<circle cx="'+(539+i%2*7)+'" cy="'+(284+i*6)+'" r="2" fill="#e0b78d"/>';
 s+=path('M544 258q-15 -22 -31 -13M553 289q20 -10 23 -26','#9fc3c7',3);
 // Use only the original reservoir bag; otherwise two overlapping bags look like a graphical error.
 s+=path('M548 291q11 -12 19 -3','#9bc6c0',2.5);

  // Separate large patient monitor raised on pole.
 s+='<g filter="url(#sSh)">'+rect(561,180,112,76,'#deeef4','#8ba9bd',8,5)+rect(572,190,90,54,'#263f59','#466b80',4)+path('M579 224h13l5 -11 5 21 7 -16 8 7h8l7 -12 7 17 6 -9h11','#64dcb3',3)+txt(648,207,'98',13,'#c7edb1',900)+txt(646,238,'96',12,'#c4e6f4',900);
 s+=path('M580 236h29l6 -5 10 6h12','#edc78e',2)+txt(581,200,'ECG',8,'#c4dce5',700);
 s+=path('M619 256v17','#8aa8b8',5)+rect(597,273,44,12,'url(#sSteel)','#a7bdc4',3)+'</g>';
 // Monitor display identifies the station without another overlapping label.
 // Multi-lamp articulating LED heads above the surgical field.
 s+=path('M705 0v88l-62 42M705 61l69 62','#91a6b7',9);
 for(let [x,y] of [[633,145],[778,138]]){
 s+='<ellipse cx="'+x+'" cy="'+y+'" rx="36" ry="27" fill="url(#sSteel)" stroke="#8aa4b3" stroke-width="5"/><ellipse cx="'+x+'" cy="'+y+'" rx="27" ry="20" fill="url(#sLight)" stroke="#f8fcff" stroke-width="3"/>';
 for(let k=0;k<7;k++){let a=k*Math.PI*2/7;s+='<circle cx="'+f(x+17*Math.cos(a))+'" cy="'+f(y+12*Math.sin(a))+'" r="4" fill="#fff8dd" stroke="#fff" stroke-width="1"/>'}
 s+='<circle cx="'+x+'" cy="'+y+'" r="5" fill="#fff9d7"/>';
 }
 // Clinical OR headwall details behind table: medical gas and suction wall ports.
 s+=rect(739,197,37,49,'#e6f4f4','#98b9c3',5,2);
 for(let k=0;k<2;k++)s+='<circle cx="'+(751+k*14)+'" cy="211" r="5" fill="'+(k?'#c5dff5':'#b8e5d5')+'" stroke="#7e9fae" stroke-width="2"/>';
 s+=path('M747 229h21','#9bb5bf',2);
  // Under-table floor marking and restrained wall storage make the central OR more legible.
 s+='<ellipse cx="694" cy="383" rx="98" ry="8" fill="#7899a9" opacity=".12"/>';
 s+=rect(745,250,30,24,'#edf6f7','#99b5bd',4,2);
 s+=rect(752,254,15,8,'#d7e7e3','#9dbfb7',2,1);
 s+=path('M750 267h20','#a1b7bc',2);

  // Sculpted 2.5D stainless operating table, thick apron and pedestal.
 s+='<ellipse cx="691" cy="373" rx="114" ry="15" fill="#658fa4" opacity=".16"/>';
 s+='<g filter="url(#sSh)">';
 s+='<polygon points="578,274 756,274 792,290 602,292" fill="#f3fbfe" stroke="#8eafbd" stroke-width="4"/>';
 s+='<polygon points="587,277 753,278 781,289 604,288" fill="#a5d7d7" stroke="#d8f8f7" stroke-width="2"/>';
 s+='<path d="M603 290h177" stroke="#f9ffff" stroke-width="2.5" opacity=".85"/>';
 s+='<polygon points="602,292 792,290 786,308 606,312" fill="url(#sSteel)" stroke="#789cae" stroke-width="3"/>';
 s+=path('M612 288h166M611 302h169','#f7ffff',2);
 s+='<polygon points="650,312 735,310 730,322 654,325" fill="#b0cbd4" stroke="#789bac" stroke-width="3"/>';
 s+='<polygon points="678,323 710,322 708,361 681,362" fill="url(#sSteel)" stroke="#80a4b4" stroke-width="3"/>';
 s+='<polygon points="638,360 750,358 763,373 625,374" fill="url(#sSteel)" stroke="#86a7b6" stroke-width="4"/>';
 s+=path('M663 369h75','#f5feff',3);
 s+='</g>';
 // Mayo stand just beside the table, without obscuring its main surface.
 s+='<g filter="url(#sSh)">';
 s+='<polygon points="549,292 599,289 619,297 561,301" fill="#d7f5eb" stroke="#7baea5" stroke-width="3"/>';
 s+='<polygon points="561,301 619,297 615,309 564,314" fill="#89c9bf" stroke="#6fa89f" stroke-width="2"/>';
 s+=path('M563 311v44M609 308v46','#83a5b2',4)+rect(555,353,62,7,'url(#sSteel)','#8babb9',3);
 for(let x of [560,574,586,598])s+=path('M'+x+' 296l7 -5','#7597a7',2);
 s+='</g>';
 // Rounded instrument tray lip and organized clamps in a single compact visual layer.
 s+='<path d="M552 296l10 -1 10 1M578 295l10 -2 10 2" fill="none" stroke="#e9fcfa" stroke-width="2"/>';
 s+='<circle cx="557" cy="356" r="4" fill="#7798a6"/><circle cx="608" cy="356" r="4" fill="#7798a6"/>';
  // OR equipment drawer cart and supplies.
 s+=rect(791,242,69,111,'url(#sSteel)','#86a8b6',8,3);
 for(let i=0;i<3;i++){s+=rect(798,263+i*27,55,22,'#e3f2f5','#9bbac7',3)+path('M818 '+(275+i*27)+'h16','#8eb2bc',2);}
 s+=rect(789,230,76,11,'#a9c3ca','#fff',3)+rect(808,217,11,13,'#d9f8f8','#8cb8c6',2);
 // Compact warming equipment parked below the wall guide, not across its display.
 s+=rect(821,235,34,21,'#d3e6f1','#98b4c6',4,2)+rect(826,240,20,8,'#3d627c','#afcad3',2,1);
 s+='<path d="M835 259l-18 33h32z" fill="#ffe1a6" opacity=".16"/>';
  // Recovery entrance is added last as an angled RIGHT SIDE WALL doorway, not the back wall.

 // Electrosurgical unit in theatre (no overlaid redundant caption).
 s+=rect(787,192,65,48,'#e9f0f9','#8eabc2',7,3)+rect(797,202,35,20,'#304f69','#8fb8c9',3,2);
 s+=txt(814,216,'ESU',10,'#c6f7f2',900)+rect(839,203,8,14,'#e6c69e','#9fa6b2',2);
 s+=path('M844 218q18 20 6 42','#778baf',3);
 // Portable suction cylinder next to the equipment cart, wholly outside the surgery tabletop.
 s+=rect(762,317,19,37,'#e1f2ef','#9fbdb9',7,2);
 s+=rect(768,311,7,7,'#accfcd','#7ca7a6',2,1);
 s+=path('M771 313q-8 -28 -21 -28','#91b9c0',3);
 s+='<ellipse cx="772" cy="355" rx="9" ry="3" fill="#a3c0c5"/>';
  // Onboard cable rail and wall-mounted instrument holder; no loose instruments on the walkway.
 s+=rect(797,258,45,16,'#e7f6f5','#95bec0',4,2);
 for(let x of [807,819,831])s+=path('M'+x+' 263v7','#8cafb6',2);

 // The upper-right plane is explicitly the side wall. Keep the OR free of recovery beds.
 s+='<polygon points="865,72 1000,0 1000,406 865,342" fill="#bfd4e1" stroke="#96aec1" stroke-width="5"/>';
 // Right wall reserved entirely for a clear passage into the separate recovery ward.
 // Recessed purple jamb, perspective reveals the recovery room behind the RIGHT wall.
 s+='<polygon points="883,101 987,54 987,375 883,329" fill="#9c8cbe" stroke="#8074a7" stroke-width="6"/>';
 s+='<polygon points="892,111 977,74 977,356 892,322" fill="#dae9f4" stroke="#f5f4fe" stroke-width="3"/>';
 s+='<polygon points="900,125 969,97 969,333 900,309" fill="#c5e3ee"/>';
 s+='<polygon points="910,153 964,133 964,144 910,164" fill="#e9faff" opacity=".85"/>';
 s+='<polygon points="905,308 967,291 967,331 905,314" fill="#99bed0" opacity=".45"/>';
 s+='<polygon points="917,173 953,162 953,180 917,192" fill="#f7fbff" stroke="#a2bfd3" stroke-width="2"/>';
 s+='<polygon points="924,177 948,170 948,178 924,185" fill="#4b7389"/>';
 // Behind the glass, a recognisable 2-tier kennel bank set into the recovery ward.
 s+='<polygon points="903,165 966,146 966,301 903,319" fill="#9bb5c5" stroke="#6f98ac" stroke-width="3"/>';
 // Back wall and receding kennel shelf shadows reinforce a separate ward behind glass.
 s+='<polygon points="906,166 961,149 961,157 906,174" fill="#eefaff" opacity=".6"/>';
 s+='<polygon points="906,231 963,213 963,221 906,239" fill="#648aa0" opacity=".22"/>';
 s+='<path d="M908 168l54 -16M908 301l54 -15" stroke="#f7ffff" stroke-width="2" opacity=".6"/>';
 for(let row=0;row<2;row++){
   let o=row*66;
   s+='<polygon points="908,'+(180+o)+' 961,'+(164+o)+' 961,'+(215+o)+' 908,'+(229+o)+'" fill="#d6e7ef" stroke="#80a3b4" stroke-width="2.5"/>';
   s+=path('M910 '+(188+o)+'L959 '+(174+o)+'M911 '+(220+o)+'L959 '+(205+o),'#8aa7b5',2);
   for(let k=0;k<5;k++){let x=914+k*9;s+=path('M'+x+' '+(183+o-k*3)+'v41','#91aab7',1.7);}
   s+=rect(936,209+o,12,7,'#f9f8eb','#adc3c6',2,1);
   s+='<circle cx="953" cy="'+(215+o)+'" r="2.3" fill="#c8acbd"/>';
 }
 s+='<polygon points="910,283 962,270 962,292 910,307" fill="#e6bed7" stroke="#baabc9" stroke-width="2"/>';
 s+='<polygon points="914,289 956,278 956,287 914,301" fill="#f3dce6"/>';
 s+='<polygon points="905,313 966,295 966,329 905,320" fill="#83aabd" opacity=".36"/>';
  // Distinct doors and cage divider rail: recognisable two stacked recovery runs.
 s+=path('M907 232l56 -18M907 297l56 -18','#758fa1',3.5);
 s+='<rect x="905" y="145" width="12" height="11" rx="2" fill="#e9f5f5" stroke="#a4bfc4" stroke-width="1"/>';
 s+='<circle cx="912" cy="151" r="2" fill="#91c8aa"/>';

  // Steel/glass frames and door handle for a real architectural opening.
 s+='<polygon points="885,102 895,108 895,324 885,331" fill="#ddd3ef"/>';
 s+='<polygon points="969,81 978,76 978,352 969,348" fill="#907db4"/>';
 s+=path('M898 117L971 85M897 313L971 338','#f5faff',3);
 s+='<ellipse cx="956" cy="240" rx="4" ry="6" fill="#f6e4b7" stroke="#8e83ab" stroke-width="1"/>';
 s+=rect(892,58,90,22,'#faf7ff','#b2a6cb',7,2)+txt(937,73,'RECOVERY',10,'#6f608f',900);
 s+='<path d="M865 342L835 390L1000 445V408Z" fill="#61879d" opacity=".10"/>';
 // Deliberate warm-cute cues kept in walls, not in the sterile field: subtle paw and sparkle details.
 s+='<circle cx="344" cy="82" r="4" fill="#bd9acb"/><circle cx="355" cy="80" r="4" fill="#bd9acb"/>';
 s+='<circle cx="339" cy="73" r="2.5" fill="#bd9acb"/><circle cx="347" cy="70" r="2.5" fill="#bd9acb"/><circle cx="355" cy="72" r="2.5" fill="#bd9acb"/>';
 s+=path('M771 88l3 -7 3 7 7 3 -7 3 -3 7 -3 -7 -7 -3z','#eed9ac',1.5,'#fff0c7');
  // A few floor reflections indicate depth, leaving foreground walkable for avatars.
 s+='<path d="M71 377H376M429 382H952" stroke="#ffffff" stroke-width="3" opacity=".65"/>';
 s+='<path d="M375 353L339 500M863 353L904 500" stroke="#effcff" stroke-width="2" opacity=".65"/>';
 // Small non-interactive details clarify sterile supplies and equipment condition,
 // leaving the surgical field, player, action hitboxes and recovery cages unchanged.
 s+='<g pointer-events="none" aria-label="Preparation checklist and sterilization indicator">'+
 '<rect x="117" y="110" width="56" height="80" rx="5" fill="#fbfdfd" stroke="#a3baca" stroke-width="3"/>'+
 '<rect x="126" y="116" width="39" height="10" rx="3" fill="#c4dfda"/>'+
 '<path d="M124 140l5 5 8 -12m-13 26 5 5 8 -12m-13 26 5 5 8 -12" fill="none" stroke="#7eafa2" stroke-width="2.6"/>'+
 '<path d="M143 139h19m-19 19h19m-19 19h19" stroke="#c1cad3" stroke-width="2"/>'+
 '<circle cx="353" cy="221" r="5" fill="#a6ceb1" stroke="#6b9a82" stroke-width="1.5"/>'+
 '</g>';
 s+='</svg>';return s;
};
})();