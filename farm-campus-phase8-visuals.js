/* Phase 8 farm-campus illustration pass.
 * Reference direction: campus hierarchy, distinct species facilities, wall-mounted
 * equipment and readable pathways; no reference picture is used as an asset.
 * Drawings are non-interactive. Existing SVG hit targets, cases and patient saves stay intact.
 */
(function(){
'use strict';
const campus=window.VPQ_FARM_CAMPUS;
if(!campus||campus.phase8Visuals)return;
const original=campus.roomArt;
const path=(d,stroke='#765c54',w=4,fill='none')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const rect=(x,y,w,h,fill,stroke='#95766e',r=6)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="3"/>';
const txt=(x,y,t,size=13,color='#4c5964')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="middle" font-family="Trebuchet MS,Arial" font-weight="900" fill="'+color+'">'+t+'</text>';
const group=(t,body)=>'<g pointer-events="none" role="presentation" aria-label="'+t+'">'+body+'</g>';
function flower(x,y,c){return '<g transform="translate('+x+' '+y+')"><path d="M0 7V-13" stroke="#6b9e74" stroke-width="3"/><circle cx="0" cy="-18" r="7" fill="'+c+'"/><circle cx="-6" cy="-18" r="4" fill="#fff2c0"/><circle cx="6" cy="-18" r="4" fill="#fff2c0"/></g>'}
function roof(x,y,w){return path('M'+x+' '+y+'l'+(w/2)+' -41l'+(w/2)+' 41','#634e52',5,'#bd695a')+path('M'+(x+12)+' '+(y-3)+'h'+(w-24),'#e7be94',4)}
function arch(x,y){return path('M'+x+' '+(y+84)+'v-62q70-54 140 0v62','#8f614a',14)+path('M'+(x-5)+' '+(y+85)+'h150','#e9d1a8',9)+txt(x+70,y+20,'FARM CAMPUS',13,'#fff8e7')}
function hubDecor(){
 let a=group('Farm campus landscape',[
   // Distant ridge and pasture fences sit behind recognizable barn facades.
   path('M0 231Q70 197 140 225T280 221T440 221T650 220T820 224T1000 222','#659d79',5),
   path('M0 264H102M890 264H1000M14 238v61m52-62v62m861-60v61m50-62v61','#805e4f',6),
   // Decorated main teaching barn over the central farm entrance.
   roof(365,150,271),
   rect(392,153,216,20,'#f8eacb','#a98168',8),
   txt(500,168,'MAIN TEACHING BARN',13,'#69484d'),
   path('M425 182v139m151-139v139M429 182h145','#ae7357',7),
   rect(458,204,84,106,'#705e56','#f3d8b7',4),
   path('M500 207v101M460 208l80 96M540 208l-80 96','#f3cdad',5),
   // Pedestrian route, farmhouse lanterns and central entrance.
   path('M420 328L361 500M580 328L640 500','#efcfac',7),
   path('M480 328L474 497M518 328L526 497','#f9e4c6',5),
   arch(430,358),
   rect(424,410,13,38,'#957b61','#6d6159'),
   rect(562,410,13,38,'#957b61','#6d6159'),
   // Roofs and stalls distinguish side facilities without changing click regions.
   roof(105,177,242),roof(656,177,249),
   path('M118 260h212M671 260h220','#f8eac7',5),
   path('M136 259v49m64-49v49m64-49v49M703 259v49m66-49v49m66-49v49','#82685a',5),
   // Separate small-yard structures with visible stable doors.
   roof(125,348,190),roof(375,352,242),roof(656,348,196),
   // Gravel and planted edges frame rather than cover room destinations.
   ...[100,166,238,306,685,765,853,910].map((x,i)=>flower(x,440+(i%2)*21,['#e9a3c3','#d6b7e9','#efc48a'][i%3])),
   path('M65 475Q245 451 360 476M640 473Q822 453 937 477','#d7c294',5)
 ].join(''));
 return a;
}
const background={
 equine:group('Equine stalls tack and farrier tools',[
   roof(178,198,630),
   path('M198 262H794M198 318H794','#a17c59',8),
   ...[218,338,458,578,698,787].map(x=>path('M'+x+' 261v82','#986b55',7)),
   ...[232,355,479,602,725].map(x=>rect(x,270,86,48,'#bb8d68','#805d4e',3)),
   rect(232,281,88,11,'#e2c39c'),rect(603,282,90,11,'#e4cbb0'),
   path('M707 196v45M724 196v45','#8f735f',5),
   path('M703 233q19 28 34 0','#b99070',4),
   txt(510,194,'STALLS  •  TACK  •  HOOF CARE',14,'#6a625d')
 ].join('')),
 bovine:group('Bovine handling chute and safe gates',[
   roof(180,192,620),
   ...[284,316,348,380,412].map(x=>path('M'+x+' 265v80','#4f8e70',8)),
   path('M268 267h160M270 315h158','#4c9176',9),
   rect(440,275,74,41,'#c7dfe6','#679b9e',5),
   rect(450,282,54,28,'#355f77','#83b7c1',3),
   path('M535 268v66m39-66v66m39-66v66m39-66v66m39-66v66','#9fae9f',6),
   path('M523 279h182M523 319h182','#bdc7ba',5),
   txt(490,193,'LOW-STRESS HANDLING  •  HERD CARE',13,'#607766')
 ].join('')),
 ruminants:group('Small ruminant pens hay and low handling gates',[
   roof(181,192,620),
   ...[265,363,460,557,654,750].map(x=>path('M'+x+' 269v72','#a28669',6)),
   path('M256 280h510M256 321h510','#e2c39a',7),
   rect(392,285,74,35,'#d3ac78','#b68b63',4),
   path('M399 295l57 17M399 312l57-17','#f6e1a8',3),
   rect(574,283,69,34,'#e2c998','#bc9c6f',4),
   txt(498,193,'GOATS  •  SHEEP  •  HUSBANDRY',14,'#735e56')
 ].join('')),
 swine:group('Swine washdown-ready housing and enrichment',[
   roof(182,192,620),
   rect(250,265,492,69,'#e3d2c5','#b89e9a',5),
   ...[270,380,490,600,720].map(x=>path('M'+x+' 265v71','#a3a9a6',6)),
   path('M260 279h472M260 316h472','#c6cbca',5),
   rect(440,282,110,29,'#f7eef0','#cba4a7',7),
   path('M460 292h72','#b98d98',5),
   txt(497,195,'CLEANABLE PENS  •  ENRICHMENT',14,'#795e67')
 ].join('')),
 poultry:group('Poultry perches nest boxes and feed areas',[
   roof(181,193,620),
   ...[286,354,422,490,558,626].map(x=>rect(x,265,59,55,'#deb987','#9d7957',5)),
   ...[300,368,436,504,572,640].map(x=>path('M'+x+' 299q14-24 31 0','#846a59',4)),
   path('M260 330h469','#9f805f',8),
   path('M270 330v15m150-15v15m150-15v15m150-15v15','#8d7159',6),
   txt(501,192,'NEST BOXES  •  ROOSTS  •  FLOCK HEALTH',14,'#735b48')
 ].join('')),
 pasture:group('Pasture water trough turnouts and fencing',[
   path('M189 285Q380 249 581 284T824 279','#82b889',5),
   path('M236 275v69m92-69v69m92-69v69m92-69v69m92-69v69m92-69v69','#a28c69',7),
   path('M228 287h472M228 320h472','#e5d5a7',7),
   rect(445,283,130,34,'#a2cfd3','#729ca3',8),
   path('M455 292h111','#e1f9fb',4),
   txt(506,195,'FENCING  •  WATER  •  FORAGE',14,'#598268')
 ].join('')),
 clinical:group('Barn clinical procedure equipment and hygiene',[
   roof(182,195,620),
   rect(238,269,143,61,'#bdd9d6','#7eaaa5',5),
   path('M249 294h120M310 270v60','#f1fafa',5),
   rect(412,271,167,58,'#e5edef','#8eb2b9',4),
   path('M419 290h153M448 328v22M542 328v22','#9fb9ba',5),
   rect(608,264,111,62,'#f0f4f7','#9cbbc3',4),
   rect(619,272,90,28,'#476f85','#85b4bd',2),
   path('M640 287l12-8 10 11 12-13 14 7','#9ae0ca',3),
   txt(495,195,'CLINICAL PROCEDURES  •  PATIENT RECORDS',13,'#5b7180')
 ].join(''))
};
function draw(room){
 const originalSvg=original(room);
 if(!originalSvg||!originalSvg.includes('</svg>'))return originalSvg;
 const overlay=room==='farm'?hubDecor():background[room.replace(/^farm_/,'')];
 return overlay?originalSvg.replace('</svg>',overlay+'</svg>'):originalSvg;
}
campus.roomArt=draw;
campus.phase8Visuals=true;
})();