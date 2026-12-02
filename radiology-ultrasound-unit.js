/* Ultrasound unit (CVM 743 Diagnostic Imaging) — same layout as the radiology exam units.
 *  1) Start here: 12 short lessons, each with a 5-question quick check.
 *  2) Practice by skill: name the artifact · name the organ/plane · probes, knobs & words · normal or abnormal · equine.
 *  3) Cases step by step: Dr. Morris's two class cases (Buddy, Maverick) with the student's handwritten notes as answer keys,
 *     plus three equine cases built from Dr. Pierce's slides.
 * Lectures: Ultrasound Principles I & II (Victoria Morris, DVM), Applications of Ultrasonography in Horses (Rebecca L. Pierce,
 * BVetMed, DACVS-LA), Ultrasound Basics lab info, Guide to Abdominal Ultrasound, Ultrasound Clinical Skills lab handout,
 * Ultrasound Cases (CVM 743). LMU CVM course material used with permission for non-commercial study.
 * Textbook figures (owner-approved): Mattoon, Sellon & Berry, Small Animal Diagnostic Ultrasound, 4th ed. (2021) — credited by figure number.
 * Badges: SLIDE = lecture slide text · SAID = what Dr. Morris said in the recorded lecture (Principles II) · CLASS NOTES = your handwriting
 * · LAB = lab handouts / prior-year notes · TEXTBOOK = Mattoon · STUDY AID = general knowledge added for the game.
 */
(function(){'use strict';
let api=null,back=null;
const NS='ultrasound-unit',STORE='vpq-ultrasound-unit-v1';
const BASE='https://raw.githubusercontent.com/amppet22-prog/Vet-Pharm-Quest-/main/radiology-course-photos/ultrasound/';
const U=p=>/^https?:/.test(p)?p:BASE+p;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function hash(s){let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function store(){try{return JSON.parse(localStorage.getItem(STORE)||'{}')||{}}catch(e){return {}}}
function save(fn){try{const s=store();fn(s);localStorage.setItem(STORE,JSON.stringify(s))}catch(e){}}
function award(id,ok){try{const r=api.awardQuestion?.(NS,id,ok);return r&&r.xp?'+'+r.xp+' study XP':''}catch(e){return ''}}

const fig=(u,c)=>'<figure style="margin:0"><a href="'+E(U(u))+'" target="_blank" rel="noopener"><img loading="lazy" src="'+E(U(u))+'" alt="'+E(c)+'" style="display:block;width:100%;border-radius:10px;background:#1f2838"></a><figcaption style="font-size:11px;color:#6b7a90;margin-top:3px">'+E(c)+'</figcaption></figure>';
const grid=(...f)=>'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:10px;margin:8px 0 12px">'+f.join('')+'</div>';
const box=(t,h,bg='#fff',bd='#e2dcef')=>'<div style="background:'+bg+';border:1px solid '+bd+';border-radius:14px;padding:11px 13px;margin:0 0 11px">'+(t?'<b style="display:block;margin-bottom:4px;color:#3b4b71">'+t+'</b>':'')+h+'</div>';
const tag=(t,bg,fg)=>'<span style="font-size:10px;font-weight:800;background:'+bg+';color:'+fg+';border-radius:5px;padding:1px 5px;margin-left:4px">'+t+'</span>';
const SL=tag('SLIDE','#e8f4ff','#2f5f9a'),SAID=tag('SAID IN LECTURE','#e9f7ff','#1d6a8a'),NT=tag('CLASS NOTES','#e6f6ee','#23744a'),
 LABT=tag('LAB / PRIOR-YEAR NOTES','#fff6d6','#7a5d00'),TB=tag('TEXTBOOK','#fff1dc','#9a5a12'),AID=tag('STUDY AID','#f4ecff','#7d4fb0'),CAU=tag('⚠ CHECK','#ffe9e6','#a33a2a');
const ul=a=>'<ul style="margin:4px 0;padding-left:18px">'+a.map(x=>'<li style="margin:3px 0">'+x+'</li>').join('')+'</ul>';
const table=(head,rows)=>'<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:12.5px"><tr>'+head.map(h=>'<th style="text-align:left;font-size:11px;color:#7d6595;padding:4px 6px">'+h+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map((c,i)=>'<td style="border-top:1px solid #ece7f4;padding:5px 6px;vertical-align:top'+(i===0?';font-weight:700':'')+'">'+c+'</td>').join('')+'</tr>').join('')+'</table></div>';
const TBX=(t,h)=>box('📘 Beyond the slides — '+t+TB,h,'#fff8ec','#f1d9b5');
const cmp=h=>box('🔀 Don\'t confuse with',h,'#fff8ef','#f1dcc0');
const q=(t,a,o,ex)=>({q:t,a,o,ex});
const BK='Mattoon, Sellon & Berry · Small Animal Diagnostic Ultrasound, 4th ed. (2021)';
const P1=(s,c)=>fig('lec/us1-s'+String(s).padStart(2,'0')+'.jpg','Principles I, slide '+s+' (with your notes) — '+c);
const P2=(s,c)=>fig('lec/us2-s'+String(s).padStart(2,'0')+'.jpg','Principles II, slide '+s+' (with your notes) — '+c);
const EQ=(s,c)=>fig('lec/eq-s'+String(s).padStart(2,'0')+'.jpg','Dr. Pierce, slide '+s+' — '+c);
const TBF=(f,n,c)=>fig('tb/'+f,'📘 Mattoon Fig. '+n+' — '+c);
const CF=(p,c)=>fig('case/film-p'+String(p).padStart(2,'0')+'.jpg',c);

/* ================================================================== lessons */
const LESSONS=[
 {id:'physics',icon:'🔊',title:'How the image is made (physics words)',min:6,
  body:()=>box('The chain from electricity to picture'+LABT,ul(['The probe holds <b>piezoelectric crystals</b>: electricity → sound → (echo returns) → electrical signal → image.','Gel removes the air between probe and skin — air ruins ultrasound.']),'linear-gradient(120deg,#e9f7ff,#f4eaff)')+
   box('Four words to know'+SL+NT,table(['Term','Slide definition','Your notes / what it means'],[
    ['Reflection','Sound bounces off a soft-tissue interface and returns to the probe. If the interface is <b>not at 90°</b> to the probe, waves reflect <b>away</b> and that part is missing from the image.','"This is why different views of one structure are so important" → how to get multiple angles.'],
    ['Acoustic impedance','Resistance to transmission. <b>Air = low</b>; <b>bone = high</b> (waves strongly reflected). A bone–soft tissue or gas–soft tissue interface reflects most waves back.','Your note: fluid → low → sound goes straight through.'],
    ['Scatter','Small uneven surfaces (organ parenchyma) scatter the beam; some return on a distorted path or not at all → distorted image.','Your note: "ex: neoplasia may scatter."'],
    ['Attenuation','Loss of acoustic energy as the beam passes through tissue. All tissues attenuate. <b>Higher frequency = more attenuation</b> (better resolution, less depth). <b>Lower frequency = less attenuation</b> (penetrates deeper). Denser tissue attenuates more.','Your note: fluid doesn\'t cause a large loss of energy, but liver will have some.']]))+
   box('The bright line deep to the liver'+SL+SAID+NT,ul(['The hyperechoic curved line deep to the liver is the <b>soft tissue–air interface of the aerated lung</b>, not the diaphragm itself.','Your note: "ALWAYS want this hyperechoic line when scanning the liver — you\'ll miss it otherwise." It tells you that you have imaged the whole liver depth.','Gas-filled bowel reflects the same way, so you can\'t see anything deep to a gas-filled colon.']))+
   grid(P1(9,'liver transverse mid: the bright line is the lung interface'),P1(11,'attenuation'))+
   box('Frequency ↔ depth ↔ resolution'+SL,ul(['Dr. Pierce\'s question: when the transducer\'s MHz increases → <b>decrease depth</b> and <b>increase resolution</b> (answer B & C).','Dr. Morris\'s poll: the best frequency for high detail of superficial structures = <b>12 MHz</b> (your note: that\'s a linear probe; high MHz → more attenuation, so not as much depth because it is losing energy).']))+
   cmp('<b>Attenuation</b> (energy lost along the path) vs <b>impedance</b> (how much an interface reflects). A gas interface has a huge impedance mismatch → bright line + nothing deep to it.')
  ,check:[q('The bright curved line deep to the liver is mostly…','The soft tissue–air interface of the aerated lung',['The soft tissue–air interface of the aerated lung','The diaphragm muscle itself','The liver capsule','A reverberation artifact from the ribs'],'Slide + lecture: it is the soft tissue–air (lung) interface, not the diaphragm itself.'),
   q('When transducer frequency (MHz) increases, you get…','Less depth, more resolution',['Less depth, more resolution','More depth, more resolution','More depth, less resolution','Less depth, less resolution'],'Dr. Pierce slide 10: B & C.'),
   q('Why do we image every structure in more than one view?','Interfaces not at 90° to the probe reflect waves away',['Interfaces not at 90° to the probe reflect waves away','To double the gain on the far field','Because the second view removes all artifacts','So the machine can average the depth'],'Slide 7: reflection.'),
   q('Which interface sends the most sound back to the probe?','Soft tissue–gas',['Soft tissue–gas','Soft tissue–fluid','Liver–spleen','Fat–muscle'],'Largest impedance difference → strongest reflection (same for bone).'),
   q('Which frequency is best for high detail of superficial structures?','12 MHz',['12 MHz','8 MHz','5 MHz','3 MHz'],'Class poll; your note: linear probe.')]},

 {id:'probes',icon:'🎛️',title:'Probes, knobs & probe movements',min:6,
  body:()=>box('Three transducer types'+SL+NT,table(['Probe','Slide','Your notes'],[
    ['Linear','Higher frequency · high superficial detail · can\'t penetrate deep','In a little cat you could evaluate the whole abdomen; in a 90-lb Lab you\'d only see the surface of the liver.'],
    ['Curvilinear','Lower frequency · moderate superficial detail · penetrates deep','Still gets an OK image of small/superficial structures; using a linear in a 90-lb dog you would miss ¾ of the liver because the waves won\'t penetrate deep enough.'],
    ['Phased array (3Sc)','Cardiac · wide field at depth · small footprint for intercostal imaging · better Doppler','"Between rib spaces!" Depth + detail in the middle.']]),'linear-gradient(120deg,#e9f7ff,#f4eaff)')+
   grid(P1(15,'transducer types'),P1(17,'poll: cat with chronic vomiting'))+
   box('Poll: SI of a cat with chronic vomiting'+SL+NT,'<b>Linear 10 MHz</b>. Your note: "What\'s more important — depth or superficial detail? → superficial detail" (curvilinear MHz can be adjusted, but the higher one is the linear).')+
   box('Other probes you saw'+NT,ul(['<b>Butterfly</b> (portable, needs Wi-Fi): functions like a curvilinear but without as much detail.','<b>Rectal (linear) probe</b>: not the best depth. The tip of the scanning surface lines up with the screen marker.','Edge-type units: cordless + waterproof.']))+
   box('Knobology'+SL+SAID,table(['Knob','What it does'],[
    ['Depth','↑ to see deeper tissue; ↓ to isolate superficial structures (looks like "zooming in"). Adjust so you see the <b>whole organ</b>.'],
    ['Gain','Overall brightness. One knob = whole image changes uniformly.'],
    ['TGC (time-gain compensation)','Gain at different depths (sliding scale). Deeper tissue attenuates, so you may need more gain deep. Dr. Pierce: near = superficial, far = deep; makes equally echogenic tissue look the same at all depths.'],
    ['Focus','The white box / marker beside the depth scale — put it in the <b>centre of the organ</b> (Dr. Morris; Dr. Pierce: "focus centred at the area of interest").'],
    ['Freeze & calipers','Freeze (snowflake) → place calipers to measure. Some machines need "set" for each point; some allow measuring after the exam.'],
    ['Storage','Internal memory or a storage server. Images can be JPEG but are standardly <b>DICOM</b>.']]))+
   grid(P1(21,'gain 0% / 50% / 70% (Mattoon Fig. 1.12)'),P1(22,'gain too dark / proper / too bright (Mattoon Fig. 1.13)'),P1(24,'TGC example'))+
   box('Probe movements'+LABT,table(['Movement','How','Why'],[
    ['Sliding / translating','Move the whole probe across the skin','Cover the organ; find adjacent structures'],
    ['Fanning / tilting','Probe stays put, angles side to side (short axis)','Several slices of one structure — "like a flashlight"'],
    ['Rotating','Turn 90°','Switch long axis ↔ short axis (e.g., kidney)'],
    ['Rocking (heel-toe)','One edge lifts, other presses (long axis)','Line the beam up with the structure'],
    ['Compression','Press','Move gas, test compressibility, improve contact']]))+
   box('Can\'t tell which mark is the marker?'+SAID,'Rub a finger across one edge of the scanning surface and watch which side of the screen moves. The side that matches the screen dot is your marker.')+
   cmp('<b>Gain</b> (whole image brighter) vs <b>TGC</b> (brighter at one depth only) vs <b>depth</b> (how far down you see) vs <b>focus</b> (where the beam is sharpest).')
  ,check:[q('Best probe for the small intestine of a cat with chronic vomiting?','Linear 10 MHz',['Linear 10 MHz','Curvilinear 3 MHz','Curvilinear 5 MHz','Phased array'],'Class poll — superficial detail matters most.'),
   q('Which probe has the small footprint for intercostal (between-rib) imaging and is used for the heart?','Phased array',['Phased array','Linear','Curvilinear','Rectal linear'],'Slide 15.'),
   q('The deep half of your image is too dark but the near field looks fine. Adjust…','TGC (far-field gain)',['TGC (far-field gain)','Overall depth','Freeze','Frequency down to 3 MHz only'],'TGC adjusts gain at different depths.'),
   q('Where should the focus marker sit?','In the centre of the organ you are imaging',['In the centre of the organ you are imaging','At the very top of the screen','At the bottom of the screen','It doesn\'t matter on modern machines'],'Lecture + Dr. Pierce.'),
   q('Standard image file format in veterinary imaging?','DICOM',['DICOM','JPEG','PDF','MP4'],'Slide 19: JPEG possible, but DICOM is standard.')]},

 {id:'echo',icon:'🌗',title:'Echogenicity: the words you must use',min:5,
  body:()=>box('Comparative terms'+SL+SAID,table(['Term','Means','Example'],[
    ['Anechoic','No echoes — black. Fluid; transmits sound easily, no attenuation.','Normal gallbladder, urine, cyst, effusion'],
    ['Hypoechoic','Darker than the comparison tissue','Liver vs spleen; lymph nodes; many tumours'],
    ['Hyperechoic','Brighter than the comparison tissue','Spleen vs liver; bone, mineral, fat, fibrosis, gas interfaces'],
    ['Isoechoic','Same brightness (same depth & settings)','Some tumours vs organ — hard to detect']]),'linear-gradient(120deg,#e9f7ff,#f4eaff)')+
   box('Dr. Morris\'s rule of thumb'+SAID+NT,ul(['A <b>hypoechoic</b> nodule in the liver/spleen tends to be <b>more often malignant</b>; a <b>hyperechoic</b> nodule tends to be <b>more benign</b>. A general rule, not an absolute one.','An isoechoic mass blends in — you have to look hard.','Your notes: darker = malignant, lighter nodule = benign, iso = same/blending; a normal gallbladder should be anechoic because it\'s fluid-filled.']))+
   box('Order of echogenicity (dark → bright)'+SL+TB,'Bile/urine → renal medulla → muscle → renal cortex → liver → storage fat → spleen → prostate → renal sinus → structural fat/vessel walls → bone, gas, organ boundaries. <i>Dr. Morris: "I do not expect you to memorize this list."</i>')+
   grid(P1(27,'Box 1.1 order of echogenicity'),P1(28,'liver & gallbladder: anechoic / hypoechoic / hyperechoic'))+
   box('Ultrasound vs X-ray words'+SL+SAID,table(['','Radiograph','Ultrasound'],[
    ['Vocabulary','Opacity: mineral, gas, fat, soft tissue/fluid','Echogenicity: hyper-, hypo-, iso-, anechoic'],
    ['Black','Gas','<b>Fluid</b> (anechoic)'],
    ['White','Mineral (bone, bladder stones)','Strong reflectors (bone, diaphragm–lung, kidney capsule)'],
    ['In between','Soft tissue/fluid & fat opacities','Hypoechoic tissue: soft tissue, fat (depends on density), or gas? — your note: "tones of gas surrounded by soft tissue"']]))+
   box('Why is the colon just a bright line?'+SAID,'Gas reflects the beam at the soft tissue–gas interface, so the hyperechoic line is only the edge of the colon. The waves never reach the contents, so you can only say "gas in the colon."')+
   grid(fig('art/us1-colon-gas.jpg','Colon: hyperechoic gas line, nothing deep to it'),fig('art/us1-kidney-capsule.jpg','Kidney: the capsule is hyperechoic (strong reflector)'))+
   box('OSCE tip'+LABT,'Never say "it\'s dark." Say: "The structure appears <b>hypoechoic relative to</b> the surrounding tissue." Always compare to something.')+
   cmp('<b>Anechoic</b> (no echoes at all, fluid) vs <b>hypoechoic</b> (some echoes, just darker than the comparison).')
  ,check:[q('On ultrasound, black usually means…','Fluid',['Fluid','Gas','Mineral','Fat'],'Opposite of radiographs, where black = gas.'),
   q('Normal liver compared with normal spleen is…','Hypoechoic',['Hypoechoic','Hyperechoic','Isoechoic','Anechoic'],'Liver hypoechoic to spleen; spleen hyperechoic to liver.'),
   q('As a general rule, a hypoechoic liver/spleen nodule is…','More likely malignant than a hyperechoic nodule',['More likely malignant than a hyperechoic nodule','Always benign','Always a cyst','Always an artifact'],'Dr. Morris: a general rule, not absolute.'),
   q('A mass with the same echogenicity as the organ around it is…','Isoechoic',['Isoechoic','Anechoic','Hyperechoic','Hypoechoic'],'Iso = same; hard to see.'),
   q('Why can\'t you see contents deep to a gas-filled colon?','Gas reflects the waves at the soft tissue–gas interface',['Gas reflects the waves at the soft tissue–gas interface','Gas is anechoic and transmits everything','The colon wall absorbs all sound','The TGC is set too high'],'The waves never reach deeper.')]},

 {id:'artifacts',icon:'🪞',title:'The six artifacts',min:7,
  body:()=>box('Rule #1 — your note: "ARTIFACTS DISAPPEAR!"'+NT+SAID,'Change the probe angle. If it goes away, it was an artifact, not pathology.','linear-gradient(120deg,#e9f7ff,#f4eaff)')+
   box('The six'+SL+SAID+NT,table(['Artifact','What you see','Why','Tip / example'],[
    ['Acoustic enhancement','Brightening of tissue <b>below a fluid-filled</b> structure','Fluid barely attenuates, so the waves arrive deep with full energy and reflect strongly','Deep to the gallbladder, bladder, cysts'],
    ['Mirror image','A repeat image on the other side of a strong reflector','Waves bounce at the diaphragm–lung interface and the machine "doubles" the image','<b>The superficial one is the true image</b>; the deep one is the mirror. Disappears when you change angle.'],
    ['Edge shadowing','Black streaks at the <b>lateral margins</b> of a rounded/cystic structure','Waves hit the curved edge and never return','Gallbladder is the biggest culprit. Not pathology.'],
    ['Comet tail / reverberation','Repeating bright lines','Beam bounces between two highly reflective surfaces','Ribs + air in lung. Your note: "occurs between strong reflectors; can say it in terms of pathology" (wet lungs — more in equine; FAST in heart failure).'],
    ['Acoustic shadowing','A <b>blacked-out area deep</b> to a structure','The structure is a strong reflector / highly attenuating — no waves get past','Stones (gallbladder, bladder, sometimes kidney). Stones shadow <b>whatever their composition</b>; organised blood clots let some waves through.'],
    ['Slice thickness','Echoes that look like sediment inside a fluid organ','Objects at the lateral edge of the beam are overlaid into the image','"Taking something outside the bladder and putting it inside."']]))+
   grid(fig('art/us1-enhancement.jpg','Acoustic enhancement'),fig('art/us1-mirror.jpg','Mirror image (gallbladder with a large stone)'),fig('art/us1-edge-shadow.jpg','Edge shadowing (gallbladder)'),fig('art/us1-reverberation.jpg','Comet tail / reverberation'),fig('art/us1-shadowing.jpg','Acoustic shadowing (gallbladder stone)'),fig('art/us1-slice-thickness.jpg','Slice thickness (bladder)'))+
   box('Sediment vs slice-thickness artifact'+SAID+NT,ul(['Your note: if crystals or blood clots settle in the bladder, they can look <b>exactly</b> like slice-thickness artifact.','How to tell: (1) <b>change the angle</b> — if it disappears it isn\'t there; (2) <b>compress</b> the bladder with the probe — real crystals/clots dislodge and "snow-globe."','Near the trigone, think of TCC: if it is truly adhered to the wall, you see it at every angle.']))+
   grid(P1(36,'edge shadowing & comet tail, with your notes'),P1(37,'acoustic shadowing & slice thickness, with your notes'))+
   box('Textbook examples'+TB,grid(TBF('mattoon-f1-42-mirror.jpg','1.42','mirror image of the liver/gallbladder cranial to the diaphragm'),TBF('mattoon-f1-40-reverberation.jpg','1.40','reverberation artifact'),TBF('mattoon-f1-46-shadowing-calculi.jpg','1.46','acoustic shadowing deep to cystic calculi')))+
   TBX('two more artifacts',table(['Artifact','What you see','Example'],[['Propagation speed error','Organ borders slightly displaced or uneven; measurements off','Sound is slower in fat (~1450 m/s) than in spleen (~1540 m/s), so the part of the left kidney deep to fat is drawn slightly deeper → uneven kidney margin (Mattoon Fig. 1.44).'],['Side (grating) lobe','"Ghost" echoes inside a fluid-filled organ','Off-axis beams hit a strong curved reflector (diaphragm, bladder, gallbladder + air) — can mimic sludge, like slice thickness.']]))+
   cmp('<b>Enhancement</b> (bright deep to fluid) vs <b>shadowing</b> (black deep to stone/gas/bone). <b>Edge shadowing</b> = black at the <i>sides</i> of a round structure; <b>acoustic shadowing</b> = black <i>deep</i> to a dense one.')
  ,check:[q('Brightening of tissue deep to the gallbladder is…','Acoustic enhancement',['Acoustic enhancement','Acoustic shadowing','Mirror image','Slice thickness'],'Fluid barely attenuates.'),
   q('In a mirror-image artifact, which copy is real?','The more superficial one',['The more superficial one','The deeper one','Both','Neither — it\'s all artifact'],'Lecture: superficial = true image.'),
   q('Repeating bright lines when imaging between ribs over aerated lung:','Comet tail / reverberation',['Comet tail / reverberation','Edge shadowing','Acoustic enhancement','Mirror image'],'Bouncing between two strong reflectors (bone, air).'),
   q('A bladder stone makes a black band deep to it. Does stone composition change that?','No — stones shadow regardless of composition',['No — stones shadow regardless of composition','Yes — only calcium oxalate shadows','Yes — only struvite shadows','Only if the bladder is empty'],'Slide (P-II urinary bladder): "does not matter the composition."'),
   q('Echoes layered in the bladder disappear when you change the angle. This was…','Slice-thickness artifact',['Slice-thickness artifact','Settled crystals','Transitional cell carcinoma','A blood clot'],'Real sediment stays; compression makes it snow-globe.')]},

 {id:'setup',icon:'🧭',title:'Setting up: positioning, planes & screen orientation',min:6,
  body:()=>box('Patient & screen'+SL+SAID+NT,ul(['Traditionally <b>dorsal recumbency</b>. Some places scan in lateral (the UK videos on Canvas do). Dr. Morris prefers dorsal because flipping the patient mid-exam makes her less efficient — whichever you choose, be consistent. Your note: organ- and pathology-dependent, and it matters when doing an official report.','<b>Top of screen = superficial, bottom = deep.</b>','Screen orientation depends on probe position. The dot on the screen matches the dot (marker) on the probe.']),'linear-gradient(120deg,#e9f7ff,#f4eaff)')+
   box('The two most common planes'+SL+SAID,table(['Plane','Probe marker points…','Screen left shows…'],[
    ['Sagittal','<b>Cranially</b>','<b>Cranial</b> (e.g., left liver: slide the probe left, marker cranial)'],
    ['Transverse','<b>Toward you (the sonographer)</b> — rotate 90°','The patient\'s <b>right</b> side']])+'<p style="margin:6px 0 0;font-size:12.5px">Marker toward you is the industry standard — doing it the other way "is not the end of the world." Equine distal-limb scans sometimes flip-flop the marker to the right (your note: know where your probe is!).</p>')+
   grid(P2(3,'abdominal imaging, with your notes'),P2(7,'probe markers'))+
   box('Room set-up (right-handed scanner)'+SL+SAID,ul(['Patient on the scanner\'s right; facing the patient, the head is to the scanner\'s left.','Machine in front of the scanner, to the left of the patient. Left-handed: flip it.','Either way the machine must be in reach — you need to freeze and measure.']))+
   box('Comfort & sedation'+SL+SAID+NT,ul(['Support the patient: V-trough, head not hanging off the table → less movement.','Sedation is patient-dependent: a calm older dog may need none; <b>butorphanol</b> if you expect a lot of movement; <b>dexmedetomidine + butorphanol</b> for a really rambunctious patient.','<b>If you sedate, the spleen is likely to enlarge.</b>','Fast ~<b>12 hours</b> before an abdominal scan: less gas, smaller stomach, less gallbladder sludge.']))+
   grid(P2(4,'patient positioning, with your notes'))+
   box('A routine (Guide to Abdominal Ultrasound)'+LABT,ul(['Same routine every time so you don\'t skip organs — liver first, then clockwise around the abdomen.','Every organ in <b>sagittal and transverse</b>; fan until the organ edge disappears.','Adjust depth and gain for each organ; label images; measure as you go or afterwards.','Light sedation can help a panting or wiggly patient. "It takes time to master — it gets better the more you practice!"']))+
   box('Writing the report'+LABT,ul(['1. Signalment / history (reason for scan)','2. Technique','3. Findings (organ by organ, using echogenicity words)','4. Assessment / interpretation']))+
   cmp('<b>Sagittal</b> marker → cranial vs <b>transverse</b> marker → toward you. Radiograph views are named for the beam path; ultrasound planes are named for the slice.')
  ,check:[q('In a sagittal plane, the probe marker points…','Cranially',['Cranially','Toward the sonographer','Caudally','Toward the table'],'Cranial appears on the left of the screen.'),
   q('In a transverse plane (standard), the left of the screen shows the patient\'s…','Right side',['Right side','Left side','Cranial end','Dorsal surface'],'Marker toward the sonographer.'),
   q('Which organ is likely to enlarge after sedation?','Spleen',['Spleen','Liver','Kidneys','Adrenal glands'],'Dr. Morris asked this in lecture.'),
   q('Recommended fasting before an abdominal ultrasound:','About 12 hours',['About 12 hours','None','2 hours','48 hours'],'Less gas, smaller stomach, less sludge.'),
   q('Top of the ultrasound screen is…','Superficial (near the probe)',['Superficial (near the probe)','Deep','Cranial','Always the patient\'s right'],'Bottom = deep.')]},

 {id:'howto',icon:'🗺️',title:'How to do a full abdominal scan, step by step',min:8,
  body:()=>box('Before you start'+SL+SAID+LABT,ul(['Fast ~12 h. Clip the ventral abdomen; apply alcohol ± gel (air ruins the image).','Dorsal recumbency in a V-trough, head supported; machine in front of you and within reach.','Sedate only if needed (butorphanol; dexmedetomidine + butorphanol if rambunctious) — and remember the spleen will enlarge.','Probe: <b>curvilinear</b> for the routine abdomen; <b>linear</b> for small cats, the spleen in cats, and gut-wall layers. Your class images were taken with an 8C curved probe on the "Sml_Abd" / "Med_Abd" presets.','Check the marker (rub a finger across one edge if unsure).']),'linear-gradient(120deg,#e9f7ff,#f4eaff)')+
   box('The route — same order every time'+LABT+SAID,table(['#','Organ','How','Don\'t forget'],[
    ['1','Liver + gallbladder','Subxiphoid, beam angled cranially; each lobe sagittal + transverse; fan until it disappears','Bright lung-interface line deep = whole liver seen. Deep-chested → intercostal.'],
    ['2','Spleen','Head (fixed) → body → mobile tail, sagittal + transverse','Re-adjust depth for each part; follow the tail until the rounded edge disappears.'],
    ['3','Left kidney','Sagittal (length; both poles vanish together), transverse (pelvis), dorsal','Decrease depth to centre it.'],
    ['4','Left adrenal','From the kidney, "scoop" medially <i>very slowly</i> in a sagittal/dorsal plane','Cranial: celiac + cranial mesenteric arteries ("snake eyes"); caudal: left renal artery. Measure both poles.'],
    ['5','Urinary bladder','Apex → body → trigone; transverse + sagittal','Sediment? Change angle, compress.'],
    ['6','Prostate (males)','Slide caudally from the trigone; transverse + sagittal; measure','Prostatic duct only if dilated.'],
    ['7','Right kidney','Same three views','More cranial than the left; "hugged by the liver." Intercostal if deep-chested.'],
    ['8','Right adrenal','Between the aorta and caudal vena cava','Hardest structure — may not be found in every animal; Doppler separates it from small nodes.'],
    ['9','GI tract + pancreas','Stomach (if not done); duodenum = last loop before the right body wall → turn transverse and trace it cranially → pancreas in the stomach–duodenum–liver triangle; jejunum in several segments; colon','Linear probe for wall layers. Measure the near wall.'],
    ['10','Lymph nodes & fluid','One sagittal view of nodes as you pass; look for anechoic triangles of free fluid','Doppler to tell a node from a vessel.']]))+
   box('Every organ, every time'+LABT,ul(['Both planes; fan through the whole organ.','Depth so the organ fills the screen; focus in its centre; gain/TGC even top to bottom.','Freeze → measure → <b>label</b> → save (DICOM). Measure as you go or at the end.','Describe with the checklist: location, number, size, shape/margin, echogenicity <i>relative to</i> something, texture, architecture, artifacts, Doppler.']))+
   box('Prostate — what you\'ll see'+TB,table(['Finding','Think'],[
    ['Intact young–middle-aged dog: bilobed (transverse), round–oval (sagittal), smooth, fine and moderately echogenic; urethra = small hypoechoic dot','Normal'],
    ['Neutered dog: small, relatively hypoechoic, may be hard to find','Normal'],
    ['Older intact dog: enlarged (symmetric or not), heterogeneous, small cysts','Benign prostatic hyperplasia'],
    ['Heterogeneous, irregular ± abscess cavities','Prostatitis / abscess'],
    ['Neutered dog with an enlarged, irregular prostate with <b>mineralization</b> (± sublumbar nodes, bone reaction on radiographs)','<b>Neoplasia</b> (carcinoma) — more common in neutered males']]))+
   box('Cystocentesis (handout video)'+LABT+AID+TB+CAU,'Your Ultrasound Basics handout links a cystocentesis video (it\'s in 🛠️ Tools → Fan through → videos). The general steps: find the bladder in two planes, keep the needle in view along the beam, enter the bladder body (not the trigone), aspirate, withdraw. <b>Textbook warning (Mattoon Ch. 2):</b> if there is a <b>bladder or prostate mass</b>, percutaneous needles can seed tumour cells along the needle tract — many clinicians sample these by ultrasound-guided <b>traumatic catheterization</b> instead. Mattoon also advises not aspirating a gallbladder that looks like a mucocele. Check your clinical skills notes for the exact technique taught at LMU.')+
   box('Then write it up'+LABT,'Signalment/history → technique → findings (organ by organ) → assessment. Practise in 🛠️ Tools → Report writer.')
  ,check:[q('After the liver, the Guide says to scan…','Clockwise around the abdomen in the same order every time',['Clockwise around the abdomen in the same order every time','Whatever organ looks abnormal first','Only the organs in the history','The heart'],'Guide to Abdominal Ultrasound.'),
   q('How do you know the kidney is truly lengthened in the sagittal plane?','Both poles disappear at the same time as you fan',['Both poles disappear at the same time as you fan','The pelvis is anechoic','The adrenal is visible','The image is brighter'],'Guide.'),
   q('Easiest way to find the duodenum (and then the pancreas)?','Fan to the right side — it\'s the last loop before the body wall',['Fan to the right side — it\'s the last loop before the body wall','Start at the bladder','Follow the colon from the left kidney','Look between the ribs on the left'],'Guide.'),
   q('Right adrenal landmark:','Between the aorta and the caudal vena cava',['Between the aorta and the caudal vena cava','Snake eyes (celiac + cranial mesenteric)','Lateral to the left kidney','Next to the bladder trigone'],'Guide.'),
   q('Neutered dog: enlarged prostate with mineralization. Top concern?','Prostatic neoplasia',['Prostatic neoplasia','Benign prostatic hyperplasia','Normal prostate','Slice-thickness artifact'],'Mattoon Ch. 17.')]},
 {id:'liver',icon:'🟤',title:'Liver & gallbladder',min:6,
  body:()=>box('How to scan the liver'+SL+SAID+NT,ul(['Image <b>each lobe</b> (3–4 views in a dog, maybe 2 in a small cat), <b>sagittal + transverse</b> each.','Mostly <b>subxiphoid</b>, angling the beam cranially under the ribs. Deep-chested dogs (Great Danes, big Labs, GSDs): go <b>intercostal</b>, especially for the gallbladder (your note: you know there will be artifacts, but you still have to do it).','Fan cranially and caudally until the image disappears. Landmark: the <b>hyperechoic lung-interface line deep</b> — if you don\'t see it, you don\'t have the entire liver.']),'linear-gradient(120deg,#e9f7ff,#f4eaff)')+
   box('Normal liver'+SL+SAID,ul(['<b>Coarse</b> echotexture — from the fibrous tissue around the <b>portal triads</b>.','Homogeneous apart from vessels.','<b>Hypoechoic to the spleen.</b>']))+
   box('Abnormal liver'+SL+SAID,ul(['Masses (often mixed echogenicity)','Congestion with dilated vessels — colour Doppler helps','Diffuse echogenicity change from toxins (e.g., copper)']))+
   TBX('reading diffuse liver change',ul(['Compare at the same depth and gain: normal liver ≈ <b>right kidney cortex</b> (slightly more or less), and <b>less echogenic than spleen</b> in dogs. In cats the renal cortex is often brighter because of fat, and the liver–spleen rule doesn\'t always hold.','Changes must be <b>substantial</b> to call; a normal-looking liver does <b>not</b> rule out disease — cytology/biopsy is usually needed.'])+table(['Pattern','Clues','Main differentials'],[
    ['Diffusely <b>hyperechoic</b>','Liver brighter than the right kidney cortex; portal vein walls fade; deep liver poorly seen (attenuation); often enlarged','<b>Vacuolar hepatopathy</b> — steroid hepatopathy (dog, Cushing\'s), <b>hepatic lipidosis</b> (cat; liver brighter than falciform fat); chronic hepatitis; cirrhosis; mast cell disease; less often lymphoma'],
    ['Diffusely <b>hypoechoic</b>','Portal vein walls look extra bright ("starry")','Acute hepatitis (often looks normal), lymphoma, leukemia, amyloidosis'],
    ['Small, irregular, nodular','Irregular margins, bright fibrous bands, regenerative nodules','<b>Cirrhosis</b> / end-stage chronic hepatitis'],
    ['Mottled','Mixed bright and dark areas','Chronic hepatitis, infiltrative neoplasia'],
    ['<b>Target lesions</b>','Nodule with a hypoechoic rim and an echogenic/isoechoic centre','Often neoplasia (carcinoma, HSA, lymphoma): ≥1 target lesion in liver/spleen → 74% malignant; multiple organs → 81%. Benign nodular hyperplasia and hepatitis can do it too.']]))+
   box('Gallbladder'+SL+SAID+NT,table(['Finding','Meaning'],[
    ['Thin wall, isoechoic to liver','Normal — you won\'t routinely see the wall at all. (Textbook: normal dog wall ≈1 mm, 0.9–1.35 mm; cat &lt;1 mm.'+TB+')'],
    ['Anechoic contents','Normal'],
    ['Some sludge','Common in dogs, especially after a meal (→ fast 12 h). <b>Cats should have minimal</b> — more is abnormal.'],
    ['Organised, "wagon-wheel"/kiwi sludge','<b>Mucocele</b> — an <b>emergency</b>: it can rupture → septic abdomen.'],
    ['Lots of hyperechoic "snow-globe" sludge','Common in <b>Cushing\'s</b> dogs; can also dilate/clog the outflow tract.'],
    ['"Halo" wall edema','<b>Anaphylaxis</b> — treat first; it\'s a clue when the cause is unknown.'],
    ['Distension','Volume or back pressure']]))+
   grid(P2(10,'gallbladder, with your notes'),P2(13,'normal canine gallbladder'),P2(14,'normal liver (square) and stomach (circle)'))+
   box('Textbook comparison'+TB,grid(TBF('mattoon-f9-46-mucocele.jpg','9.46','gallbladder mucocele — radiating echogenic striations, contents don\'t move'),TBF('mattoon-f9-41-sludge.jpg','9.41','gallbladder sediment (sludge)')))+
   TBX('more gallbladder & bile duct',table(['Finding','Think'],[
    ['Layered ("halo") wall thickening','Acute cholecystitis <i>or</i> edema: anaphylaxis, right-sided CHF, hypoproteinemia, portal hypertension, hepatitis/cirrhosis, nearby pancreatitis. Don\'t confuse with peri-gallbladder fluid.'],
    ['Thick, irregular, hyperechoic wall','Chronic cholecystitis'],
    ['Gas in wall/lumen: bright, "dirty" shadowing + reverberation that rises to the non-dependent side','<b>Emphysematous cholecystitis</b> — diabetics, ischemia, mucocele, neoplasia. (Stones/sludge sink; gas floats.)'],
    ['Irregular/discontinuous wall + fluid around the gallbladder','Necrotizing cholecystitis / rupture'],
    ['Dilated common bile duct','<b>Extrahepatic biliary obstruction</b> — pancreatitis, calculi, mucocele, neoplasia. Normal cat bile duct ≤4 mm. In dogs a markedly distended gallbladder is an early sign; less consistent in cats.'],
    ['Safety','Avoid cholecystocentesis if a mucocele or emphysematous cholecystitis is suspected, or with coagulopathy.']]))+
   cmp('<b>Sludge</b> (gravity-dependent, moves) vs <b>mucocele</b> (organised, stellate/kiwi, immobile) vs <b>slice-thickness artifact</b> (disappears with a new angle).')
  ,check:[q('The coarse echotexture of the liver comes from…','Fibrous tissue around the portal triads',['Fibrous tissue around the portal triads','Fat in hepatocytes','The liver capsule','Biliary sludge'],'Lecture.'),
   q('A "wagon-wheel" gallbladder in a dog suggests…','Mucocele — an emergency',['Mucocele — an emergency','Normal post-meal sludge','Anaphylaxis','Edge shadowing'],'Can rupture → septic abdomen.'),
   q('Gallbladder wall "halo" in a collapsed dog suggests…','Anaphylaxis',['Anaphylaxis','Cholelithiasis','Mucocele','Normal fasting'],'Wall edema.'),
   q('Sludge in a cat\'s gallbladder is…','Abnormal if more than minimal',['Abnormal if more than minimal','Always normal','Normal after meals, like dogs','A mirror artifact'],'Cats should have none to very minimal.'),
   q('A deep-chested dog\'s gallbladder is hard to reach subxiphoid. Next?','Scan intercostally',['Scan intercostally','Switch to a phased-array of the heart only','Increase gain only','Give up on the liver'],'Lecture.')]},

 {id:'spleen',icon:'🟣',title:'Spleen',min:4,
  body:()=>box('How to scan'+SL+SAID+LABT,ul(['<b>Head → body → tail</b>, each in sagittal + transverse.','Start at the fixed head; the <b>tail is mobile</b> — follow it wherever it goes until a rounded edge disappears. A dog\'s spleen may cross the abdomen; a cat\'s stays along the <b>left body wall</b>.','Adjust depth for each part (Guide).']),'linear-gradient(120deg,#e9f7ff,#f4eaff)')+
   box('Normal spleen'+SL+SAID,ul(['<b>Fine</b> echotexture (no portal triads) with an echogenic (hyperechoic) capsule.','Homogeneous; the hilus has large vessels (check with colour flow).','<b>Hyperechoic to the liver.</b>']))+
   box('Abnormal'+SL+SAID+NT,ul(['"Lace-like" echotexture → <b>lymphoma</b>.','Nodules: neoplasia (e.g., hemangiosarcoma — tends to be hypoechoic) vs benign nodular change (tends hyperechoic) vs hematoma vs abscess.','They can look very similar — your note: biopsy/histopathology to tell them apart.','Sedation enlarges the spleen.']))+
   box('Feline spleen'+SL+SAID+NT,ul(['Finely textured, echogenic; smaller length, width and thickness than a dog\'s.','Along the left body wall. <b>Linear probe</b> works best (superficial).','<b>Light pressure</b> — too much and it slides out from under the probe.']))+
   grid(P2(16,'spleen, with your notes'),P2(19,'feline spleen'),CF(24,'Normal spleen body, transverse — the curved anechoic band is the splenic hilus (Maverick)'))+
   TBX('reading the spleen',ul(['Ultrasound <b>cannot</b> tell malignant from benign: in one study of dogs with incidental splenic nodules/masses <b>without</b> hemoabdomen, <b>70% were benign</b>. Aspirate or remove.'])+table(['Pattern','Think'],[
    ['Cavitary/complex mass ± free fluid','<b>Hemangiosarcoma</b> (can look solid, complex, hypo- or even isoechoic); hematoma'],
    ['Markedly enlarged, diffusely hypoechoic/anechoic with <b>parallel echogenic lines</b> (dilated vessels); hilus may point the wrong way','<b>Splenic torsion</b> (Great Danes, GSDs; with or without GDV) — confirm absent flow with Doppler'],
    ['Peripheral wedge-shaped hypoechoic areas with no Doppler flow','Infarcts (thrombosis, partial torsion)'],
    ['Enlarged, diffuse change ± hypoechoic nodules','Lymphoma, mast cell tumour (dogs: often diffusely brighter + hypoechoic nodules), EMH, congestion (sedation!)'],
    ['Echogenic material in the splenic vein, no colour flow','Splenic vein thrombus (sluggish flow can mimic one — use Doppler)']]))+
   cmp('<b>Spleen</b>: fine, hyperechoic, no portal triads. <b>Liver</b>: coarse, hypoechoic, portal triads.')
  ,check:[q('Normal spleen vs liver:','Spleen hyperechoic to liver',['Spleen hyperechoic to liver','Spleen hypoechoic to liver','They are isoechoic','Spleen is anechoic'],'Slide.'),
   q('A lacy splenic echotexture suggests…','Lymphoma',['Lymphoma','Normal sedation','Hematoma','Mirror artifact'],'Slide.'),
   q('Which part of the spleen do you start at?','The fixed head',['The fixed head','The mobile tail','The hilus vessels only','Wherever it is biggest'],'Then body → tail.'),
   q('Best probe for a cat spleen?','Linear',['Linear','Phased array','3 MHz curvilinear','Rectal'],'Superficial, small.'),
   q('Can you tell hemangiosarcoma from hematoma on ultrasound alone?','Often not — histopathology',['Often not — histopathology','Yes — hematomas are always anechoic','Yes — tumours always shadow','Yes — with TGC'],'They can look very similar.')]},

 {id:'kidney',icon:'🫘',title:'Kidneys & urinary bladder',min:7,
  body:()=>box('Three cuts of each kidney'+SL+SAID+NT,table(['View','Probe','Looks like'],[
    ['Sagittal','Marker cranial','"Bean" — measure <b>length</b> here'],
    ['Transverse','Rotate 90°, marker toward you','Cross-section; the hyperechoic "horseshoe" is the renal pelvis — measure the <b>pelvis</b> here'],
    ['Dorsal','Slide the probe dorsally','"Oval"']])+'<p style="margin:6px 0 0;font-size:12.5px">Your note: "3 cuts of the kidney — need all of them!" You see the pelvis, pyramids and corticomedullary distinction several times. Dr. Widmer\'s football: sagittal = through the laces; dorsal = 90° to the laces; transverse = cross-section — <i>this does not relate to the body planes</i>.</p>','linear-gradient(120deg,#e9f7ff,#f4eaff)')+
   grid(P2(23,'probe positions A sagittal, B transverse, C dorsal'),P2(24,'football analogy (Dr. Widmer)'),P2(25,'image planes, with your notes'))+
   box('Normal'+SL+SAID+LABT,ul(['Decrease depth so the kidney fills the screen; focus box in the middle; gain less than for the liver.','<b>Cortex hyperechoic to medulla.</b>','Sagittal tip (Guide): the cranial and caudal poles should disappear at the same time as you fan — rotate until they do.','Right kidney sits more cranially, "hugged by the liver."']))+
   box('How big is normal?'+TB+CAU,ul(['Dog: no widely accepted size method — judged subjectively; one study: kidney length ÷ aortic diameter 5.5–9.1.','Cat: about <b>3.0–4.5 cm</b> long.','Your note on Buddy\'s 7.03 cm kidney: "a little big but some conflicting info — cats have set numbers." That matches the textbook.']))+
   box('Abnormal kidneys'+SL+SAID,table(['Finding','Looks like'],[
    ['Hydronephrosis','Dilated renal pelvis ± dilated calyces/pyramids (your note: pelvis can dilate with stones)'],
    ['Nephrolith','Shadowing beneath the stone'],
    ['Pyelonephritis','Kidney more hyperechoic overall'],
    ['Cyst','Round anechoic area, usually at the periphery'],
    ['Tumour','Mixed echogenicity along the border or in cortex/medulla'],
    ['CKD','Smaller kidney, loss of architecture, loss of corticomedullary distinction']]))+
   box('Textbook comparison'+TB,grid(TBF('mattoon-f16-25a-ckd-small-kidney.jpg','16.25A','small hyperechoic kidney, cat with CKD'),TBF('mattoon-f16-25c-hydronephrosis.jpg','16.25C','other kidney: dilated renal pelvis (hydronephrosis)'),TBF('mattoon-f16-8-renal-cyst.jpg','16.8','small cortical renal cyst')))+
   TBX('more kidney patterns',table(['Finding','Think'],[
    ['Renal pelvis 1–3 mm','Can be normal or from IV fluids/diuresis'],
    ['Pelvis <b>&gt;3–4 mm</b>','Diuresis less likely → pyelonephritis, obstruction (urolith), congenital. Male cats with urethral obstruction often have bilateral pelvic dilation.'],
    ['Big kidneys, smooth','Acute injury (e.g., <b>ethylene glycol</b> — very bright cortex), acute nephritis, amyloidosis, glomerulonephritis, infiltrative disease/lymphoma, PSS, hydronephrosis'],
    ['Big kidneys, irregular','Cysts/PKD, abscess, granuloma, neoplasia (FIP and lymphoma can be either)'],
    ['Small, bright, irregular','CKD (also amyloidosis in Shar Peis)'],
    ['Cat: bright cortex ± <b>hypoechoic subcapsular rim</b>','<b>Renal lymphoma</b> (also hypoechoic nodules) — aspirate'],
    ['Cat: anechoic fluid wrapped around the kidney','<b>Perinephric pseudocyst</b> (also urine leak, hemorrhage, abscess)'],
    ['Thin bright line at the corticomedullary junction ("medullary rim sign")','Nonspecific — most dogs with it have no detectable renal dysfunction']]))+
   box('Urinary bladder'+SL+SAID,ul(['Image apex, body and trigone, sliding caudally to the prostate in males. Transverse + sagittal.','Normal: anechoic urine. Measurements add little — it stretches like a balloon.','Hyperechoic material: high USG or proteinuria. Blood clots: mixed echogenicity. <b>TCC</b>: arises from the wall, likely the trigone, fixed. <b>Stones</b>: shadow regardless of composition.']))+
   grid(P2(29,'normal urinary bladder, sagittal'),TBF('mattoon-f16-39-cystolith.jpg','16.39A','large smooth cystolith with strong acoustic shadowing'))+
   TBX('more bladder patterns',table(['Finding','Think'],[
    ['Thick wall + several small polyps, usually <b>cranioventral</b>','Polypoid cystitis'],
    ['Single or broad-based (sessile) mass, often trigone','Neoplasia (TCC/urothelial carcinoma) more likely'],
    ['Bright gas in the wall/lumen with reverberation','<b>Emphysematous cystitis</b> — diabetics, glucose-fermenting <i>E. coli</i>'],
    ['Dependent echoes that swirl on compression','Sediment/crystals/blood — confirm with urinalysis'],
    ['Thin triangle of anechoic fluid next to the bladder or between loops','Small-volume free peritoneal fluid']]))+
   cmp('<b>Stone</b> (bright + shadows) vs <b>blood clot</b> (mixed, lets some sound through, can move) vs <b>TCC</b> (attached to the wall at every angle) vs <b>slice thickness</b> (vanishes with a new angle).')
  ,check:[q('How many views of each kidney?','Three — sagittal, transverse, dorsal',['Three — sagittal, transverse, dorsal','One sagittal','Two — sagittal and transverse','Four, including oblique'],'Need all three.'),
   q('Where do you measure the renal pelvis?','Transverse view',['Transverse view','Sagittal view','Dorsal view','On the bladder image'],'Slide 21.'),
   q('Small kidneys, loss of corticomedullary distinction:','Chronic kidney disease',['Chronic kidney disease','Pyelonephritis','Renal cyst','Normal in old cats'],'Slide 26.'),
   q('Normal cortex vs medulla:','Cortex hyperechoic to medulla',['Cortex hyperechoic to medulla','Medulla hyperechoic to cortex','Isoechoic','Both anechoic'],'Slide 21.'),
   q('A bladder lesion at the trigone seen at every angle, attached to the wall:','Think transitional cell carcinoma',['Think transitional cell carcinoma','Slice-thickness artifact','Normal urine','Mirror image'],'Lecture.')]},

 {id:'gi',icon:'🌀',title:'GI tract, pancreas, adrenals & lymph nodes',min:8,
  body:()=>box('Stomach'+SL+SAID+LABT,ul(['Sagittal + transverse; varies with meal and fasting; mixed contents (food, gas, fluid).','Wall layering needs a <b>linear</b> probe (no depth, but shows defects such as ulcers on a good machine).','Normal empty cat stomach looks like a spoke wheel. Abnormal: outflow obstruction, masses, wall thickening (inflammation/neoplasia), ulceration.']),'linear-gradient(120deg,#e9f7ff,#f4eaff)')+
   box('Small intestine'+SL+SAID,ul(['Sagittal + transverse of <b>several segments</b> — you can\'t follow the jejunum all the way.','Measure overall wall thickness (Dr. Morris: outer wall to lumen) vs layering. A curvilinear probe can\'t show the layers well.','Transverse view = "hamburger."','Abnormal: neoplasia (masses or layer thickening), obstruction (mass, foreign body), inflammation (IBD, enteritis, pancreatitis).']))+
   box('Normal wall thickness'+TB+CAU,'Jejunum (dog): ≤4.1 mm up to 20 kg · ≤4.4 mm at 20–39.9 kg · ≤4.7 mm over 40 kg (one study; another gives means of 3.0–3.8 mm). Cat intestine ≈2–2.5 mm; dog duodenum ≈5 mm. Numbers differ between studies and measuring methods.')+
   grid(P2(37,'jejunum: wall measured outer wall → lumen'),P2(41,'colon: hyperechoic gas line'))+
   TBX('reading the gut wall',ul(['Normal wall = <b>5 alternating layers</b>: echogenic mucosal surface · <b>hypoechoic mucosa</b> (thickest SI layer) · echogenic submucosa · hypoechoic muscularis · echogenic serosa. Measure the <b>near wall</b> (gas hides the far wall).'])+table(['Finding','Think'],[
    ['<b>Loss of wall layering</b>, focal thickening','<b>Neoplasia</b> (lymphoma, adenocarcinoma, etc.) — inflammation usually keeps the layers'],
    ['Cat: thick <b>muscularis</b>','Small-cell lymphoma or IBD (also MCT)'],
    ['Bright curved surface with strong <b>shadowing</b> in the lumen','Foreign body (balls, rocks, pits); fluid proximally helps outline it'],
    ['Bunched, pleated ("accordion") bowel','<b>Plication</b> — linear foreign body'],
    ['Multiple <b>complete</b> concentric rings in transverse (bowel within bowel, separated by fat)','<b>Intussusception</b> (young animals, enteritis; FB/neoplasia). Check several planes; incomplete rings → widen the list.'],
    ['Wavy, corrugated duodenum/SI','Corrugation — pancreatitis, enteritis, peritonitis'],
    ['Fluid-distended loops','Mechanical obstruction (FB, stricture, intussusception, tumour) vs functional ileus (parvo, pancreatitis, peritonitis) — look for motility']]))+
   box('Large intestine'+SL+SAID,ul(['Thin, usually hyperechoic wall; contents decide what you see — feces vary, gas reflects/scatters.','Abnormal: masses, foreign body, colitis.']))+
   box('Pancreas'+SL+SAID+LABT+NT,ul(['Right (duodenal) and left (gastric) limbs. Find it by tracing from the proximal duodenum: start in the right cranial quadrant, find the duodenum (the last loop before the body wall), go transverse and follow it cranially. The pancreas sits in the triangle between the duodenum, stomach and liver; the hyperechoic duct walls run through its middle.','<b>Normally isoechoic to the surrounding fat — you only see it well if it\'s abnormal.</b> Pancreatitis "will jump out and slap you in the face": hyperechoic surrounding fat, intestinal thickening, ileus.','Your note: "should never be able to see the pancreas this well!" "I do not expect you to see a pancreas on the first hundred dogs you scan."']))+
   grid(P2(44,'abnormal pancreas'),P2(45,'normal pancreas (arrows) — high-end machine + linear probe'),TBF('mattoon-f11-7-pancreatitis.jpg','11.7','acute pancreatitis'))+
   TBX('pancreatitis checklist',ul(['Enlarged, <b>hypoechoic</b>, irregular pancreas · <b>hyperechoic</b> surrounding fat (saponification) · local fluid · thick/corrugated duodenum or stomach wall · ± bile duct obstruction.','<b>Cats</b>: signs are subtle (anorexia, lethargy) and the pancreas looks normal more often — a normal scan doesn\'t rule it out. Watch for concurrent IBD, hepatic lipidosis, cholangitis ("triaditis").']))+
   box('Adrenal glands'+SL+SAID+LABT,ul(['Medial and cranial to each kidney; usually found in a <b>dorsal</b> plane by "scooping" medially from the kidney (very slowly).','Hypoechoic "peanut" / "lounge (beach) chair."','<b>Left</b>: lateral to the aorta; cranial landmarks = cranial mesenteric & celiac arteries ("<b>snake eyes</b>"); caudal landmark = left renal artery/vein.','<b>Right</b>: alongside the caudal vena cava, between it and the aorta; harder to find.','Measure <b>cranial and caudal poles</b>; compare to reference charts (cats vs dogs, large vs small breeds). In the lecture images ~0.5 cm was a normal gauge.','Abnormal: bilateral enlargement → <b>hyperadrenocorticism (Cushing\'s)</b>; mass → <b>pheochromocytoma</b>.']))+
   box('Textbook numbers'+TB+CAU,'Classic upper limit for adrenal thickness in dogs: <b>7.4 mm</b>. Weight-based limits are smaller in small dogs (≈5.4–6.2 mm under 10–12 kg; ≈6.8 mm at 10–30 kg; ≈8 mm over 30 kg).')+
   grid(P2(49,'normal left & right adrenals (~0.5 cm gauge)'),TBF('mattoon-f15-6-pdh-adrenal.jpg','15.6','bilateral adrenal enlargement — pituitary-dependent hyperadrenocorticism'))+
   TBX('more adrenal patterns',table(['Finding','Think'],[
    ['Both glands enlarged, symmetric, normal shape','PDH (pituitary-dependent Cushing\'s)'],
    ['One gland mass, other small/normal','Functional adrenal tumour (other gland atrophied) or pheochromocytoma — check the <b>caudal vena cava</b> for tumour invasion'],
    ['Both glands very small and hard to find (e.g., 0.3–0.4 cm)','Hypoadrenocorticism (Addison\'s) — supportive only; confirm with ACTH stimulation'],
    ['Deep-chested dog, right adrenal hidden','Scan from the right side or the right 11th–12th intercostal space']]))+
   box('Lymph nodes'+SL+SAID,ul(['<b>One (sagittal) view only.</b> Found throughout the abdomen; omental nodes during the scan.','Can look like a vessel → use colour Doppler.','Tend to be hypoechoic to surrounding tissue. Main abnormality = <b>enlargement</b>; compare with other nodes. Diffuse enlargement → lymphoma.']))+
   TBX('lymph nodes & free fluid',ul(['<b>Heterogeneous</b> abdominal nodes are often malignant (91% in dogs, 63% in cats in one study). Rounded, enlarged nodes raise suspicion; hyperechoic fat around a node is <b>not</b> a reliable malignancy sign.','Free fluid: anechoic triangles between loops/at the bladder apex. More echogenic or swirling fluid suggests cells/protein/blood (exudate, hemorrhage) — always tap it.','Gallbladder wall edema can mimic fluid around the gallbladder.']))+
   cmp('<b>Lymph node</b> vs <b>vessel</b> (Doppler flow) vs <b>adrenal</b> (peanut by the aorta/CVC) vs <b>intestine in transverse</b> ("hamburger" with layers).')
  ,check:[q('Why is a normal pancreas hard to see?','It is isoechoic to the surrounding fat',['It is isoechoic to the surrounding fat','It is always behind gas','It is anechoic','It shadows'],'Only seen well if abnormal.'),
   q('Hyperechoic fat around a thick, hypoechoic pancreas with ileus suggests…','Pancreatitis',['Pancreatitis','Normal pancreas','Adrenal tumour','Mucocele'],'Lecture.'),
   q('"Snake eyes" cranial to the left adrenal are…','Celiac and cranial mesenteric arteries',['Celiac and cranial mesenteric arteries','Left renal artery and vein','Aorta and caudal vena cava','Portal vein and hepatic artery'],'Guide + slide.'),
   q('Bilateral symmetric adrenal enlargement suggests…','Hyperadrenocorticism',['Hyperadrenocorticism','Pheochromocytoma','Hypoadrenocorticism','Normal for a large dog'],'Slide 48.'),
   q('How many views of a lymph node?','One — sagittal',['One — sagittal','Three','Two — sagittal and transverse','None, use Doppler only'],'Slide 53.')]},

 {id:'eq-msk',icon:'🐎',title:'Equine: tendons, ligaments & soft tissue',min:8,
  body:()=>box('Why ultrasound in the horse'+SL,ul(['Applications: musculoskeletal (tendon & ligament, synovial structures, wounds & trauma), abdomen, thorax, misc (urinary tract, vessels, umbilicus).','MSK: diagnose injuries (after clinical + lameness exam), monitor healing, evaluate synovial structures/bone/muscle, complement other imaging.','Acute tendon injury: heat, swelling, pain on palpation, lameness. Chronic: firm thickening, generally non-painful, ± lameness.']),'linear-gradient(120deg,#e9f7ff,#f4eaff)')+
   box('Equipment & prep'+SL,ul(['Clip or shave → wash with soap and water → gel.','Transducer <b>12–20 MHz</b>, depth 4–8 cm, <b>linear</b>; micro-convex for pastern and stifle.','<b>Standoff pad</b> for superficial structures (fewer artifacts, better image).']))+
   box('Structures of the palmar metacarpus'+SL,'Superficial digital flexor tendon (SDFT) · deep digital flexor tendon (DDFT) · inferior check ligament (accessory ligament of the DDFT, ALDDFT) · suspensory ligament (body, branches).')+
   grid(EQ(13,'metacarpus & metatarsus structures'),EQ(15,'transverse orientation'),EQ(17,'longitudinal orientation'))+
   box('Two views, two jobs'+SL,table(['View','Evaluates'],[['Transverse','Size (cross-sectional area) and echogenicity'],['Longitudinal','Fiber alignment and echogenicity']])+'<p style="margin:6px 0 0;font-size:12.5px"><b>Confirm a lesion in TWO views.</b></p>')+
   box('Describing a lesion'+SL,table(['Item','How'],[
    ['Location','Distance (cm) from the <b>accessory carpal bone</b>, or zones (1A–3C)'],
    ['Echogenicity','Transverse; homogeneous vs heterogeneous; focal vs diffuse; iso-/hypo-/anechoic. Injury = fiber disruption + edema/hemorrhage → <b>increased hypoechogenicity</b> ("core lesion").'],
    ['Cross-sectional area','Transverse. Lesions enlarge the structure (more fluid) → total CSA increased. <b>Compare the contralateral limb!</b> Lesion % of CSA: <b>mild &lt;15%</b>, <b>severe &gt;30%</b>.'],
    ['Fiber pattern (longitudinal)','Score <b>0</b>: ≥75% parallel · <b>1</b>: 50–75% · <b>2</b>: 25–50% · <b>3</b>: ≤25%. Healing: <b>fiber realignment lags behind</b> improvement in echogenicity.']])+'<p style="margin:6px 0 0;font-size:12.5px">Why describe it? Diagnosis & treatment planning, prognosis (return to work), a baseline for rehab rechecks, and clearer communication.</p>')+
   grid(EQ(16,'superficial digital flexor tendonitis'),EQ(19,'lesion location: distance from ACB & zones'),EQ(23,'quantify lesion size: % CSA'),EQ(25,'fiber pattern alignment scoring'))+
   box('Common errors'+SL,ul(['<b>TGC</b>: overcomes attenuation; near = superficial, far = deep.','<b>Focal zone</b> centred at the area of interest.','<b>Depth</b>: region of interest in the centre of the image (not too deep).']))+
   box('Synovial structures & injections'+SL,ul(['US-guided injections (regenerative medicine/orthobiologics: PRP, stem cells; joints).','Sheaths (carpal, tarsal, digital) · joints (ligaments, meniscus, cartilage) · bursae (bicipital, navicular, calcaneal). Septic synovial structures; arthritis.']))+
   box('Wounds & trauma'+SL,ul(['Fracture (bone surface), wound tract, sequestrum, soft-tissue swellings: hematoma, seroma, abscess.']))+
   box('Hematoma vs seroma — Dr. Pierce\'s "test your knowledge"'+TB,'No answer was on the slide; the textbook (Mattoon Ch. 14, soft tissues) says:'+ul(['<b>Seroma</b>: common at surgical sites; well-defined, regular margins; <b>anechoic</b> contents, sometimes thin linear septa; may show a horizontal line where red cells settle with serum on top.','<b>Hematoma</b>: appearance depends on its <b>age</b> and the patient\'s clotting — homogeneous or heterogeneous, mixing liquid and clotted blood (anechoic, hyperechoic and strand-like parts). <b>Pressing with the probe moves the internal echoes</b>, which separates it from a solid mass. A muscle hematoma after a tear is hypoechoic.','<b>Abscess</b>: thick hyperechoic capsule; contents anechoic to very echogenic with debris; bright foci = gas.','The book also warns: hematoma and seroma <b>can look similar</b>, and an organising hematoma can mimic a hemorrhagic tumour — aspirate when unsure.'])+'<p style="margin:4px 0 0;font-size:11.5px;color:#6b7a90">This is small-animal text; Dr. Pierce\'s equine reference (Reef) wasn\'t uploaded.</p>')+
   grid(EQ(37,'hematoma & seroma'),EQ(38,'abscess'))+
   cmp('<b>Transverse</b> = size & echogenicity; <b>longitudinal</b> = fiber alignment. A lesion seen in one view only is not confirmed.')
  ,check:[q('Which view scores fiber alignment?','Longitudinal',['Longitudinal','Transverse','Oblique','Dorsal'],'Slide 25.'),
   q('A lesion occupying 35% of the tendon cross-sectional area is…','Severe (>30%)',['Severe (>30%)','Mild (<15%)','Moderate (15–20%)','Normal'],'Slide 23.'),
   q('Lesion location on the metacarpus is measured from the…','Accessory carpal bone',['Accessory carpal bone','Coronary band','Ergot','Proximal sesamoids'],'Slide 19.'),
   q('During healing, which improves first?','Echogenicity (fiber realignment lags behind)',['Echogenicity (fiber realignment lags behind)','Fiber alignment','Both at the same time','Neither changes'],'Slide 25.'),
   q('Typical transducer for equine tendons:','12–20 MHz linear',['12–20 MHz linear','3.5–6 MHz curvilinear','Phased array 2 MHz','Rectal 5 MHz only'],'Slide 11.')]},

 {id:'eq-body',icon:'🫁',title:'Equine: abdomen, thorax & foals',min:7,
  body:()=>box('Abdomen set-up'+SL,ul(['Transducer <b>3.5–6 MHz curvilinear</b>, depth 6–20 cm.','Prep: ± clip hair, <b>isopropyl alcohol</b>.','FLASH (fast localised abdominal sonography of horses) — left-side windows on the slide.']),'linear-gradient(120deg,#e9f7ff,#f4eaff)')+
   box('Abdominal findings'+SL,table(['Finding','What the slide shows'],[
    ['Small-intestinal distention','Fluid-filled loops: long tubes in long axis, <b>round "circles"</b> in cross-section'],
    ['Small-intestinal thickening','Normal wall <b>&lt;2 mm</b>'],
    ['Gastrosplenic window','<b>10th–15th ICS</b>. Normal: stomach dorsal to spleen, &lt;13th ICS, no visible content'],
    ['Nephrosplenic space','Left kidney deep to the spleen'],
    ['Nephrosplenic entrapment','Large colon (gas) dorsal to the spleen in the nephrosplenic space'],
    ['Peritoneal effusion','Free fluid between loops'],
    ['Hemoabdomen','Hemorrhagic fluid is <b>homogeneously echogenic and may appear to swirl</b>']]))+
   grid(EQ(45,'small-intestinal distention'),EQ(47,'gastrosplenic window'),EQ(49,'nephrosplenic entrapment'),EQ(52,'hemoabdomen'))+
   box('Thorax'+SL,ul(['Curvilinear or linear; ± clip, alcohol.','<b>Comet tails</b>: pleural roughening (reverberation effect), pneumonia (pleural inflammation), or a normal finding (sporadic, aging change).','<b>Pneumonia</b>: lung consolidation — e.g., a foal with <i>Rhodococcus</i> pneumonia.','<b>Pleural fluid</b>: effusion, blood. <b>Pleuropneumonia</b>: fluid cellularity, atelectatic lung, consolidated lung, fibrin.','<b>Pneumothorax</b>: <b>absence of lung glide</b>, "lung point."']))+
   grid(EQ(56,'comet tails'),EQ(57,'pneumonia / foal with Rhodococcus'),EQ(59,'pleuropneumonia'),EQ(60,'pneumothorax'))+
   box('Foals & miscellaneous'+SL,ul(['Umbilical structures: umbilical vein, two umbilical arteries, urachus (to the bladder). Abnormal = enlarged/infected remnants.','<b>Uroperitoneum</b>: bladder rupture or urachal tear (free fluid around the bladder).','Vessels: <b>jugular vein thrombophlebitis</b>.']))+
   grid(EQ(63,'normal umbilical structures'),EQ(65,'uroperitoneum'),EQ(66,'jugular thrombophlebitis'))+
   cmp('<b>Comet tails</b> can be normal (sporadic, aging) or pathology (pleural roughening, pneumonia). <b>Absent lung glide</b> = pneumothorax.')
  ,check:[q('Abdominal transducer for the adult horse:','3.5–6 MHz curvilinear',['3.5–6 MHz curvilinear','12–20 MHz linear','Phased array 10 MHz','Micro-convex 15 MHz'],'Slide 42.'),
   q('Normal equine small-intestinal wall thickness:','< 2 mm',['< 2 mm','< 5 mm','< 1 cm','Any — it varies'],'Slide 46.'),
   q('Homogeneously echogenic, swirling peritoneal fluid suggests…','Hemoabdomen',['Hemoabdomen','Uroperitoneum','Normal fluid','Gas'],'Slide 52.'),
   q('Absence of lung glide with a "lung point":','Pneumothorax',['Pneumothorax','Pleuropneumonia','Normal lung','Comet tails from aging'],'Slide 60.'),
   q('Large colon seen dorsal to the spleen over the left kidney region:','Nephrosplenic entrapment',['Nephrosplenic entrapment','Gastrosplenic window — normal','Hemoabdomen','SI distention'],'Slides 48–49.')]}
];

/* ================================================================== skill banks */
const T=(id,qq,a,o,ex,img,key,src)=>window.VPQ_IMAGING_STUDY_EDITOR?.apply?.('ultrasound',{id:'us:'+id,q:qq,a,o,ex,img:img?[].concat(img):[],key,src})||({id:'us:'+id,q:qq,a,o,ex,img:img?[].concat(img):[],key,src});
const ART=['Acoustic enhancement','Mirror image','Edge shadowing','Comet tail / reverberation','Acoustic shadowing','Slice thickness'];
const ORG=['Liver (with gallbladder)','Liver','Spleen','Kidney','Urinary bladder','Stomach','Small intestine (jejunum)','Adrenal gland','Ileocolic junction'];
const PLANE=['Sagittal','Transverse'];
const DXA=['Gallbladder mucocele','Normal gallbladder','Cystic calculus (bladder stone)','Hydronephrosis','Chronic kidney disease (small kidney)','Renal cyst','Bilateral adrenal enlargement (PDH)','Acute pancreatitis'];
const DXE=['Superficial digital flexor tendonitis (core lesion)','Small-intestinal distention','Hemoabdomen','Comet tails','Lung consolidation (pneumonia)','Pleuropneumonia with fibrin','Uroperitoneum (foal)','Abscess','Nephrosplenic entrapment'];
function skills(){
 const art=[T('a1','Name the artifact.','Acoustic enhancement',ART,'Brightening deep to a fluid-filled structure.',['art/us1-enhancement.jpg'],'lec/us1-s35.jpg','Principles I'),
  T('a2','Name the artifact.','Mirror image',ART,'A gallbladder with a big stone repeated deep to the diaphragm–lung interface. The superficial copy is real.',['art/us1-mirror.jpg'],'lec/us1-s35.jpg','Principles I'),
  T('a3','Name the artifact (look at the sides of the gallbladder).','Edge shadowing',ART,'Black streaks from the curved lateral margins.',['art/us1-edge-shadow.jpg'],'lec/us1-s36.jpg','Principles I'),
  T('a4','Name the artifact (red arrows).','Comet tail / reverberation',ART,'Repeating lines from bouncing between strong reflectors.',['art/us1-reverberation.jpg'],'lec/us1-s36.jpg','Principles I'),
  T('a5','Name the artifact deep to the bright gallbladder object.','Acoustic shadowing',ART,'A stone — black area deep to a strong reflector.',['art/us1-shadowing.jpg'],'lec/us1-s37.jpg','Principles I'),
  T('a6','Name the artifact (arrows, bladder).','Slice thickness',ART,'Beam-edge echoes overlaid into the bladder; change the angle to check.',['art/us1-slice-thickness.jpg'],'lec/us1-s37.jpg','Principles I'),
  T('a7','Textbook film: what makes the black bands deep to the bright objects?','Acoustic shadowing',ART,'Mattoon Fig. 1.46 — multiple cystic calculi.',['tb/mattoon-f1-46-shadowing-calculi.jpg'],null,'Mattoon Fig. 1.46'),
  T('a8','Textbook film: the liver/gallbladder appears on both sides of the bright curved line. Artifact?','Mirror image',ART,'Mattoon Fig. 1.42.',['tb/mattoon-f1-42-mirror.jpg'],null,'Mattoon Fig. 1.42'),
  T('a9','Textbook film: evenly spaced bright lines deep to a gas interface.','Comet tail / reverberation',ART,'Mattoon Fig. 1.40.',['tb/mattoon-f1-40-reverberation.jpg'],null,'Mattoon Fig. 1.40'),
  T('a10','Black streaks at the lateral margins of a round, cystic structure — pathology?','Edge shadowing',ART,'No — artifact; changes with angle.',[],null,'Principles I'),
  T('a11','Bladder echoes vanish when you angle the probe:','Slice thickness',ART,'Real sediment stays and snow-globes on compression.',[],null,'Principles I + lecture'),
  T('a12','Bright tissue directly deep to the urinary bladder:','Acoustic enhancement',ART,'Fluid barely attenuates.',[],null,'Principles I')];
 const C=(id,p,a,ex,o)=>T(id,'Which organ is this? (class case film)',a,o||ORG,ex,['case/film-p'+String(p).padStart(2,'0')+'.jpg'],'case/notes-p'+String(p).padStart(2,'0')+'.jpg','Ultrasound Cases');
 const PL=(id,p,a,ex)=>T(id,'Sagittal or transverse?',a,PLANE,ex,['case/film-p'+String(p).padStart(2,'0')+'.jpg'],'case/notes-p'+String(p).padStart(2,'0')+'.jpg','Ultrasound Cases');
 const organ=[C('o1',4,'Liver (with gallbladder)','Liver transverse cranial — round anechoic gallbladder with edge shadowing (Buddy).'),
  C('o2',6,'Liver','Liver sagittal, right lateral caudal (Buddy).'),
  C('o3',9,'Stomach','Stomach with gas; your notes: normal size, curvilinear probe (curved top).'),
  C('o4',10,'Kidney','Left kidney sagittal — your note: "kidney normal."'),
  C('o5',12,'Adrenal gland','Left adrenal with cranial & caudal pole calipers (0.25 / 0.37 cm).'),
  C('o6',14,'Spleen','Spleen body transverse — your note: normal, but change depth/focus so it is centred.'),
  C('o7',15,'Small intestine (jejunum)','Jejunum wall 0.33 cm (edge → lumen).'),
  C('o8',21,'Spleen','Spleen body sagittal with a vessel; the layered ring is intestine in transverse (Maverick).'),
  C('o9',24,'Spleen','Spleen body transverse — the curved band is the splenic hilus.'),
  C('o10',29,'Kidney','Right kidney transverse; spleen superficial, "hamburger" intestine beside it, renal pelvis marked.'),
  C('o11',30,'Ileocolic junction','ICJ — your note: "ileocolic junction looks ok."'),
  C('o12',31,'Small intestine (jejunum)','Jejunum: sagittal and transverse ("hamburger"), wall 0.43 cm.'),
  C('o13',33,'Urinary bladder','Bladder sagittal; colon to the left; dependent echoes — sediment? thick wall?'),
  C('o14',19,'Liver (with gallbladder)','Liver transverse cranial — normal gallbladder (Maverick).'),
  PL('p1',10,'Sagittal','Left kidney sagittal ("bean," length measured here).'),
  PL('p2',27,'Transverse','Left kidney transverse — your note: if hydronephrosis, look at the pelvis; it will be dilated.'),
  PL('p3',34,'Transverse','Bladder transverse — your note: "better view."'),
  PL('p4',33,'Sagittal','Bladder sagittal.'),
  PL('p5',23,'Sagittal','Spleen head sagittal.'),
  PL('p6',25,'Transverse','Spleen head transverse.')];
 const words=[T('w1','Liver compared with spleen is…','Hypoechoic',['Hypoechoic','Hyperechoic','Isoechoic','Anechoic'],'Liver darker.'),
  T('w2','Renal cortex compared with medulla is…','Hyperechoic',['Hyperechoic','Hypoechoic','Anechoic','Isoechoic'],'Slide 21.'),
  T('w3','A normal gallbladder is…','Anechoic',['Anechoic','Hyperechoic','Isoechoic','Hypoechoic with shadowing'],'Fluid-filled.'),
  T('w4','The probe marker matches which side of the screen?','The left (the screen dot)',['The left (the screen dot)','The right','The bottom','The top'],'Lab handout + lecture.'),
  T('w5','Transverse plane: where does the probe marker point (standard)?','Toward the sonographer',['Toward the sonographer','Cranially','Caudally','Away from you'],'Industry standard.'),
  T('w6','Image is uniformly too dark. First fix?','Increase overall gain',['Increase overall gain','Decrease depth','Freeze','Switch to a phased array'],'Gain = overall brightness.'),
  T('w7','Organ only fills the top third of the screen. Fix?','Decrease depth',['Decrease depth','Increase depth','Increase TGC far field','Lower the frequency'],'Fill the screen with the organ.'),
  T('w8','Probe movement that switches long axis ↔ short axis:','Rotating',['Rotating','Sliding','Fanning','Compression'],'Lab handout.'),
  T('w9','Probe movement that moves gas out of the way:','Compression',['Compression','Rocking','Fanning','Sliding'],'Lab handout.'),
  T('w10','Increasing MHz gives…','Better resolution, less depth',['Better resolution, less depth','More depth, less resolution','More depth and resolution','No change'],'Attenuation rises with frequency.'),
  T('w11','Why apply gel?','Removes air between probe and skin',['Removes air between probe and skin','Cools the crystals','Increases frequency','Adds contrast'],'Air ruins ultrasound.'),
  T('w12','Why is ultrasound "operator dependent"?','Image quality depends on the scanner\'s skill and experience',['Image quality depends on the scanner\'s skill and experience','It needs a radiation badge','It only works with one probe','It needs sedation'],'Lab handout.'),
  T('w13','Standard adrenal measurements:','Cranial and caudal pole thickness',['Cranial and caudal pole thickness','Length only','Volume','Diameter of the vena cava'],'Slide 47.'),
  T('w14','How many views of an abdominal lymph node?','One (sagittal)',['One (sagittal)','Two','Three','Four'],'Slide 53.'),
  T('w15','Spleen likely enlarges after…','Sedation',['Sedation','Fasting','Gel application','Clipping the hair'],'Lecture.')];
 const dx=[T('d1','Dog, elevated liver enzymes. Gallbladder?','Gallbladder mucocele',DXA,'Radiating striations, immobile contents — Mattoon Fig. 9.46. Emergency risk of rupture.',['tb/mattoon-f9-46-mucocele.jpg']),
  T('d2','Bladder: bright structure with a strong black band deep to it.','Cystic calculus (bladder stone)',DXA,'Mattoon Fig. 16.39A.',['tb/mattoon-f16-39-cystolith.jpg']),
  T('d3','Cat kidney: small (2.4 cm), hyperechoic.','Chronic kidney disease (small kidney)',DXA,'Mattoon Fig. 16.25A.',['tb/mattoon-f16-25a-ckd-small-kidney.jpg']),
  T('d4','Same cat, other kidney: anechoic dilated centre.','Hydronephrosis',DXA,'Dilated renal pelvis — Mattoon Fig. 16.25C (ureterolith).',['tb/mattoon-f16-25c-hydronephrosis.jpg']),
  T('d5','Small round anechoic area in the renal cortex:','Renal cyst',DXA,'Mattoon Fig. 16.8.',['tb/mattoon-f16-8-renal-cyst.jpg']),
  T('d6','7-year-old husky, both adrenals ~1.2 cm, symmetric, hypoechoic:','Bilateral adrenal enlargement (PDH)',DXA,'Mattoon Fig. 15.6.',['tb/mattoon-f15-6-pdh-adrenal.jpg']),
  T('d7','Vomiting husky; hypoechoic pancreas, hyperechoic fat around it:','Acute pancreatitis',DXA,'Mattoon Fig. 11.7.',['tb/mattoon-f11-7-pancreatitis.jpg']),
  T('d8','Class case: string-like organised gallbladder contents.','Gallbladder mucocele',DXA,'Your notes: "string-like = bad; ~40% wagon wheel? mucocele?" — a developing mucocele concern (Buddy).',['case/film-p08.jpg'],'case/notes-p08.jpg'),
  T('d9','Class case: liver transverse cranial (Maverick).','Normal gallbladder',DXA,'Your note: "gallbladder normal."',['case/film-p19.jpg'],'case/notes-p19.jpg')];
 const eq=[T('e1','Transverse metacarpus: hypoechoic area inside the SDFT.','Superficial digital flexor tendonitis (core lesion)',DXE,'Dr. Pierce slide 16.',['eqx/eq-sdft-tendonitis.jpg'],'lec/eq-s16.jpg'),
  T('e2','Colic: many round fluid-filled loops.','Small-intestinal distention',DXE,'Slide 45.',['eqx/eq-si-distention.jpg'],'lec/eq-s45.jpg'),
  T('e3','"What do you see?" — echogenic swirling peritoneal fluid.','Hemoabdomen',DXE,'Slides 51–52.',['eqx/eq-hemoabdomen.jpg'],'lec/eq-s52.jpg'),
  T('e4','Thorax: vertical bright lines from the pleural surface.','Comet tails',DXE,'Pleural roughening, pneumonia, or a normal aging finding (slide 56).',['eqx/eq-comet-tails.jpg'],'lec/eq-s56.jpg'),
  T('e5','Foal thorax: tissue-like lung instead of a bright air line.','Lung consolidation (pneumonia)',DXE,'Slide 57 — e.g., Rhodococcus.',['eqx/eq-consolidation.jpg'],'lec/eq-s57.jpg'),
  T('e6','Pleural fluid with frond-like strands.','Pleuropneumonia with fibrin',DXE,'Slide 59.',['eqx/eq-pleuropneumonia-fibrin.jpg'],'lec/eq-s59.jpg'),
  T('e7','Neonatal foal: free fluid around the bladder.','Uroperitoneum (foal)',DXE,'Bladder rupture or urachal tear (slide 65).',['eqx/eq-uroperitoneum.jpg'],'lec/eq-s65.jpg'),
  T('e8','Shoulder swelling: cavity with mixed echogenic contents.','Abscess',DXE,'Slide 38.',['eqx/eq-abscess.jpg'],'lec/eq-s38.jpg'),
  T('e9','Left flank: large colon gas over the spleen where the kidney should be.','Nephrosplenic entrapment',DXE,'Slide 49.',['eqx/eq-nephrosplenic-entrapment.jpg'],'lec/eq-s49.jpg'),
  T('e10','Which view evaluates fiber alignment?','Longitudinal',['Longitudinal','Transverse','Oblique','Skyline'],'Slide 17/25.'),
  T('e11','Fiber score when 50–75% of fibers are parallel:','1',['0','1','2','3'],'0 ≥75 · 1 50–75 · 2 25–50 · 3 ≤25.'),
  T('e12','Lesion = 10% of tendon CSA:','Mild',['Mild','Moderate','Severe','Normal'],'Mild <15%, severe >30%.'),
  T('e13','Gastrosplenic window intercostal spaces:','10th–15th',['10th–15th','3rd–6th','16th–17th','1st–3rd'],'Slide 47.'),
  T('e14','Prep for equine abdominal/thoracic ultrasound when you don\'t clip:','Isopropyl alcohol',['Isopropyl alcohol','Chlorhexidine scrub only','Nothing','Mineral oil'],'Slides 42/54.')];
 const tbq=[T('t1','Liver brighter than the right kidney cortex, faint portal walls, poor far-field penetration in a dog on prednisone:','Steroid (vacuolar) hepatopathy',['Steroid (vacuolar) hepatopathy','Acute hepatitis','Normal liver','Hepatic lymphoma — always hypoechoic'],'Mattoon Ch. 9: diffuse hyperechoic liver = vacuolar hepatopathy, lipidosis, chronic hepatitis, cirrhosis, MCT.',[],null,'Mattoon Ch. 9'),
  T('t2','Obese anorexic cat; liver brighter than the falciform fat:','Hepatic lipidosis',['Hepatic lipidosis','Normal cat liver','Acute hepatitis','Portosystemic shunt'],'Mattoon Ch. 9.',[],null,'Mattoon Ch. 9'),
  T('t3','Liver nodule with a hypoechoic rim and an echogenic centre is a…','Target lesion — often neoplasia',['Target lesion — often neoplasia','Always a benign cyst','Mirror artifact','Normal portal triad'],'≥1 target lesion → 74% malignant; multiple organs → 81%.',[],null,'Mattoon Ch. 9'),
  T('t4','Gallbladder gas: bright, dirty shadowing that rises to the non-dependent wall in a diabetic dog:','Emphysematous cholecystitis',['Emphysematous cholecystitis','Cholelithiasis','Mucocele','Normal sludge'],'Gas floats; stones and sludge sink.',[],null,'Mattoon Ch. 9'),
  T('t5','Upper limit of a normal cat common bile duct:','4 mm',['4 mm','1 mm','10 mm','There is no limit'],'Mattoon Ch. 9.',[],null,'Mattoon Ch. 9'),
  T('t6','Great Dane: huge, diffusely hypoechoic spleen with parallel echogenic lines and no Doppler flow:','Splenic torsion',['Splenic torsion','Normal sedated spleen','Myelolipoma','Splenic lymphoma'],'Mattoon Ch. 10.',[],null,'Mattoon Ch. 10'),
  T('t7','Incidental splenic nodule, no hemoabdomen. In one study, what fraction were benign?','About 70%',['About 70%','About 10%','None','100%'],'Ultrasound can\'t tell benign from malignant — aspirate.',[],null,'Mattoon Ch. 10'),
  T('t8','Renal pelvis 6 mm in a dog not on fluids:','Investigate — pyelonephritis, obstruction or congenital',['Investigate — pyelonephritis, obstruction or congenital','Normal diuresis','Normal for all dogs','Medullary rim sign'],'>3–4 mm makes diuresis alone unlikely.',[],null,'Mattoon Ch. 16'),
  T('t9','Cat: bright renal cortex with a hypoechoic subcapsular rim:','Renal lymphoma',['Renal lymphoma','Normal fat in the cortex','Perinephric pseudocyst','Hydronephrosis'],'Mattoon Ch. 16 — aspirate.',[],null,'Mattoon Ch. 16'),
  T('t10','Cat: anechoic fluid completely surrounding one kidney:','Perinephric pseudocyst',['Perinephric pseudocyst','Hydronephrosis','Renal cyst','Acoustic enhancement'],'Mattoon Ch. 16.',[],null,'Mattoon Ch. 16'),
  T('t11','Several small cranioventral bladder-wall polyps with a thick wall:','Polypoid cystitis',['Polypoid cystitis','Transitional cell carcinoma at the trigone','Emphysematous cystitis','Slice-thickness artifact'],'A single sessile mass favours neoplasia.',[],null,'Mattoon Ch. 16'),
  T('t12','Intestinal mass with loss of wall layering:','Neoplasia (e.g., lymphoma, adenocarcinoma)',['Neoplasia (e.g., lymphoma, adenocarcinoma)','Enteritis — layers always lost','Normal peristalsis','Corrugation'],'Inflammation usually preserves layering.',[],null,'Mattoon Ch. 12'),
  T('t13','Bunched, pleated small intestine:','Linear foreign body (plication)',['Linear foreign body (plication)','Intussusception','Normal jejunum','Pancreatitis'],'Mattoon Ch. 12.',[],null,'Mattoon Ch. 12'),
  T('t14','Multiple complete concentric rings in transverse, bowel within bowel:','Intussusception',['Intussusception','Linear foreign body','Normal "hamburger" jejunum','Lymph node'],'Confirm complete rings in more than one plane.',[],null,'Mattoon Ch. 12'),
  T('t15','Which intestinal layer is thickened in many cats with small-cell lymphoma?','Muscularis',['Muscularis','Serosa','Submucosa','Mucosal surface'],'Mattoon Ch. 12.',[],null,'Mattoon Ch. 12'),
  T('t16','Both adrenals tiny and hard to find in a collapsed, hyperkalemic dog:','Supports hypoadrenocorticism — confirm with ACTH stim',['Supports hypoadrenocorticism — confirm with ACTH stim','Diagnoses Cushing\'s','Pheochromocytoma','Normal — ignore'],'Mattoon Ch. 15.',[],null,'Mattoon Ch. 15'),
  T('t17','Kidney margin looks stepped where it lies deep to fat:','Propagation speed error',['Propagation speed error','Mirror image','Renal infarct','Edge shadowing'],'Sound is slower in fat — Mattoon Fig. 1.44.',[],null,'Mattoon Ch. 1')];
 const imported=(window.VPQ_US_EXAM6_DOCX||[]).map(x=>T(x.id,x.q,x.a,[],x.ex,x.img,null,x.src));
 return {docx:{title:'Exam 6 · Classmate recall',icon:'📖',items:imported},art:{title:'Name the artifact',icon:'🪞',items:art},organ:{title:'Name the organ / plane',icon:'🫘',items:organ},words:{title:'Probes, knobs & words',icon:'🎛️',items:words},dx:{title:'Normal or abnormal? Name it',icon:'🩺',items:dx},eq:{title:'Equine ultrasound',icon:'🐎',items:eq},tb:{title:'📘 Textbook extras (beyond the slides)',icon:'📘',items:tbq}};
}

/* ================================================================== step-by-step cases */
const S=(q,a,o,ex,img)=>({q,a,o:o||[],ex,img});
const CASES=[
 {g:'Class cases (Dr. Morris)',id:'us-buddy',title:'"Buddy" · 12-year-old ML-C Schnauzer',species:'Canine',
  history:'12-year-old male castrated Schnauzer ("30 lb dog" in your notes), no prior medical conditions. PE: TPR normal; slight discomfort on abdominal palpation; slight abdominal distention; thin coat throughout.',
  caution:'The cases lecture was not recorded. Answers come from your handwritten notes on the slides; where they are unclear, the step says so.',
  keys:[4,5,6,7,8,9,11,12,13,14,15,16],
  steps:[S('Thin coat + abdominal distention in an older Schnauzer. Which endocrine disease should you keep in mind while scanning?','Hyperadrenocorticism (Cushing\'s)',['Hyperadrenocorticism (Cushing\'s)','Hypothyroidism only','Hypoadrenocorticism (Addison\'s)','Diabetes insipidus'],'Your summary note: "Cushingoid pt — not full Cushingoid yet but headed that way." So look hard at the gallbladder and adrenals.'),
   S('Liver transverse cranial: the black streaks at the gallbladder\'s lateral margins are…','Edge shadowing (artifact)',['Edge shadowing (artifact)','Acoustic shadowing from a stone','Gallbladder wall rupture','Mirror image'],'Your notes label "edge shadowing"; surrounding liver parenchyma normal; sludge inside the gallbladder.','case/film-p04.jpg'),
   S('Liver transverse mid: the circled tubular structure in the liver and the right-side circle are…','A normal vessel; stomach with gas',['A normal vessel; stomach with gas','A dilated bile duct; spleen','A mass; colon','Gallbladder; kidney'],'Your notes: "vessel normal" and "content: stomach, gas in stomach."','case/film-p05.jpg'),
   S('Gallbladder images: what is the concern with string-like, organised contents?','Developing gallbladder mucocele',['Developing gallbladder mucocele','Normal post-meal sludge','Slice-thickness artifact','Cholelith with shadowing'],'Your notes: "gallbladder abnormal, string-like figures" and "string-like = bad; ~40% wagon wheel? mucocele: wagon wheel?" A mucocele can rupture → emergency.','case/film-p08.jpg'),
   S('Right kidney sagittal, length 7.03 cm. What was wrong with the measurement?','The deep caliper was placed where the kidney border isn\'t visible',['The deep caliper was placed where the kidney border isn\'t visible','It was measured in transverse','The gain was too high','Nothing — it is perfect'],'Your note: "measurement technique is bad b/c \'x\' location not visible — the deep x." Size: "a little big but some conflicting info; cats have set #s."','case/film-p11.jpg'),
   S('Adrenals: left 0.37 / 0.25 cm, right 0.45 / 0.37 cm (caudal / cranial pole). Interpretation?','Within normal size',['Within normal size','Bilateral enlargement — Cushing\'s confirmed','Adrenal mass','Too small — Addison\'s'],'Your notes: "sizes are small but considered normal — she doesn\'t stress about small, only large"; right adrenal "normal size." Lecture gauge ~0.5 cm.','case/film-p12.jpg'),
   S('Spleen body transverse looks normal. What would you fix about the image?','Change depth/focus so the organ is centred',['Change depth/focus so the organ is centred','Switch to a phased-array probe','Add colour Doppler to the whole spleen','Nothing — perfect image'],'Your notes: "change depth, change marker (focus) — it needs to be center."','case/film-p14.jpg'),
   S('Jejunal wall 0.33 cm measured edge → lumen. Interpretation?','Normal',['Normal','Thickened — think lymphoma','Thin — think obstruction','Can\'t measure SI on ultrasound'],'Your note: "edge → lumen w/ measurement, normal."','case/film-p15.jpg'),
   S('Overall plan?','Recheck to make sure no mucocele forms; follow up the adrenals',['Recheck to make sure no mucocele forms; follow up the adrenals','Emergency cholecystectomy today','No follow-up needed','Adrenalectomy'],'Your overall report: gallbladder with most abnormalities; Cushingoid patient; follow up to make sure no mucocele present; follow up on adrenal glands.')],
  findings:'Gallbladder with organised, string-like sludge (mucocele concern); liver, stomach, left kidney, spleen and jejunum normal; adrenals small-normal; right kidney 7.03 cm (measurement technique flawed).',
  interp:'Cushingoid dog with gallbladder changes — monitor for mucocele and recheck the adrenals.'},
 {g:'Class cases (Dr. Morris)',id:'us-maverick',title:'"Maverick" · 5-year-old ML-C mixed breed',species:'Canine',
  history:'5-year-old male castrated mixed breed, 40 lb on the slide ("30 lb dog" in your note). "ADR" (ain\'t doing right) with normal bloodwork. History: hyporexic, intermittent lethargy. PE: normal vitals, BAR, broken toenail right front.',
  caution:'Not recorded. Answers are from your handwritten notes. Your notes list the slide weight as 30 lb; the slide says 40 lb.',
  keys:[19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36],
  steps:[S('Normal bloodwork, vague signs. Why scan?','Screening abdominal ultrasound to look for a cause',['Screening abdominal ultrasound to look for a cause','To measure the toenail','Radiographs are contraindicated','Ultrasound replaces bloodwork'],'ADR with normal bloodwork → look organ by organ.'),
   S('Liver transverse cranial: gallbladder?','Normal',['Normal','Mucocele','Cholelith with shadowing','Wall edema (halo)'],'Your notes: "gallbladder normal," "normal"; hyperechoic around portal triads called normal.','case/film-p19.jpg'),
   S('Spleen body sagittal: the small anechoic circle in the spleen and the layered ring below it are…','A blood vessel; intestine in transverse',['A blood vessel; intestine in transverse','A splenic cyst; the left kidney','Hemangiosarcoma; a lymph node','Gallbladder; stomach'],'Your notes: "normal spleen," "blood vessel," "intestine, transverse view."','case/film-p21.jpg'),
   S('Spleen body transverse: the curved anechoic band is the…','Splenic hilus (vessels)',['Splenic hilus (vessels)','A splenic tear','Free fluid','Edge shadowing'],'Your note: "splenic hilus." Confirm with colour flow.','case/film-p24.jpg'),
   S('Left kidney sagittal, 5.71 cm. Comment?','OK size, but the kidney needs to be centred better',['OK size, but the kidney needs to be centred better','Enlarged — measure again','Small — CKD','Perfect image'],'Your notes: "ok size," "needs to be centered better, guessing here, not great measurement," renal pelvis labelled.','case/film-p26.jpg'),
   S('Left kidney transverse looks normal. If hydronephrosis were present you would see…','A dilated renal pelvis',['A dilated renal pelvis','A smaller cortex only','Shadowing everywhere','Nothing different'],'Your note: "if hydronephrosis then look at pelvis, will be dilated."','case/film-p27.jpg'),
   S('Right kidney transverse: the "hamburger" next to the kidney is…','Small intestine in transverse',['Small intestine in transverse','Adrenal gland','Lymph node','Renal pelvis'],'Your notes: spleen, intestine ("looks like hamburger"), renal pelvis.','case/film-p29.jpg'),
   S('Jejunum wall 0.43 cm (sagittal + transverse). Interpretation in class?','Normal',['Normal','Severely thickened','Obstructed','Can\'t tell'],'Your note: "normal." Textbook caution: one study\'s upper limit is 4.1 mm for dogs up to 20 kg — this is close to that line, so how you measure matters.','case/film-p31.jpg'),
   S('Bladder sagittal: hard to see the wall, maybe thicker at the bottom, with dependent echoes. Next step?','Change angle/compress, then urinalysis if it persists',['Change angle/compress, then urinalysis if it persists','Cystotomy today','Ignore it — always artifact','Radiograph the toenail'],'Your notes: "sediment, thick wall? not sure"; transverse = better view; "still there so test with urinalysis to see if blood/crystals in urine."','case/film-p33.jpg')],
  findings:'Liver, gallbladder, spleen, kidneys, ICJ and jejunum normal (some images need better centring). Bladder: possible sediment and possibly thickened dependent wall.',
  interp:'Mostly normal scan; persistent bladder echoes → urinalysis for blood/crystals.'},
 {g:'Equine (built from Dr. Pierce\'s slides)',id:'us-eq-tendon',title:'Sport horse · acute swelling of the palmar cannon',species:'Equine',
  history:'Acute heat, swelling and pain over the palmar metacarpus with lameness.',
  caution:'Built from lecture slides — not a class case.',slides:[16,19,23,25],
  steps:[S('Which transducer?','12–20 MHz linear (± standoff pad)',['12–20 MHz linear (± standoff pad)','3.5–6 MHz curvilinear','Phased array','Rectal probe'],'Slides 11–12.'),
   S('Transverse image: hypoechoic area inside the SDFT. Term?','Core lesion — tendonitis',['Core lesion — tendonitis','Normal tendon','Mirror image','Seroma'],'Fiber disruption + edema/hemorrhage → increased hypoechogenicity.','eqx/eq-sdft-tendonitis.jpg'),
   S('How do you record where it is?','Distance in cm from the accessory carpal bone (or zone)',['Distance in cm from the accessory carpal bone (or zone)','Distance from the hoof wall','Number of rib spaces','Not needed'],'Slide 19.'),
   S('The lesion is 35% of the total CSA. Grade?','Severe',['Severe','Mild','Normal','Can\'t grade in transverse'],'Mild <15%, severe >30%.'),
   S('At recheck the lesion is brighter but fibers are still disorganised. Expected?','Yes — fiber realignment lags behind echogenicity',['Yes — fiber realignment lags behind echogenicity','No — they improve together','No — means re-injury','Only if it was mild'],'Slide 25.')],
  findings:'SDFT core lesion; % CSA and fiber score recorded as a baseline.',interp:'Superficial digital flexor tendonitis — rehab with serial ultrasound rechecks; ± orthobiologics (US-guided injection).'},
 {g:'Equine (built from Dr. Pierce\'s slides)',id:'us-eq-colic',title:'Colic horse · abdominal ultrasound',species:'Equine',
  history:'Adult horse with colic; abdominal ultrasound (FLASH windows).',caution:'Built from lecture slides — not a class case.',slides:[45,47,49,52],
  steps:[S('Probe & prep?','3.5–6 MHz curvilinear; alcohol ± clipping',['3.5–6 MHz curvilinear; alcohol ± clipping','12–20 MHz linear; standoff pad','Phased array; no prep','Rectal probe only'],'Slide 42.'),
   S('Multiple round fluid-filled loops:','Small-intestinal distention',['Small-intestinal distention','Normal large colon','Hemoabdomen','Gastrosplenic window — normal'],'Slide 45.','eqx/eq-si-distention.jpg'),
   S('Normal small-intestinal wall?','< 2 mm',['< 2 mm','< 5 mm','< 1 cm','Not measurable'],'Slide 46.'),
   S('Left side: large colon dorsal to the spleen, kidney not seen:','Nephrosplenic entrapment',['Nephrosplenic entrapment','Normal nephrosplenic space','Uroperitoneum','Pneumothorax'],'Slides 48–49.','eqx/eq-nephrosplenic-entrapment.jpg'),
   S('Another horse: homogeneously echogenic fluid that swirls:','Hemoabdomen',['Hemoabdomen','Normal peritoneal fluid','Uroperitoneum','Gas'],'Slide 52.','eqx/eq-hemoabdomen.jpg')],
  findings:'Distended small intestine; nephrosplenic entrapment pattern; hemoabdomen in a second horse.',interp:'Ultrasound localises the colic lesion and detects free fluid type.'},
 {g:'Equine (built from Dr. Pierce\'s slides)',id:'us-eq-foal',title:'Foal · fever, cough, abdominal distention',species:'Equine (foal)',
  history:'Foal with respiratory signs; a second neonatal foal straining with abdominal distention.',caution:'Built from lecture slides — not a class case.',slides:[57,59,63,65],
  steps:[S('Lung that looks like tissue instead of a bright air line:','Consolidation (pneumonia)',['Consolidation (pneumonia)','Normal lung','Pneumothorax','Comet tails from aging'],'Slide 57 — e.g., Rhodococcus pneumonia.','eqx/eq-consolidation.jpg'),
   S('Vertical bright lines from the pleura can mean…','Pleural roughening/pneumonia — or a normal sporadic finding',['Pleural roughening/pneumonia — or a normal sporadic finding','Always pneumothorax','Always normal','A rib fracture only'],'Slide 56.','eqx/eq-comet-tails.jpg'),
   S('Pleural fluid with fibrin strands:','Pleuropneumonia',['Pleuropneumonia','Normal pleural fluid','Pneumothorax','Hemoabdomen'],'Slide 59.','eqx/eq-pleuropneumonia-fibrin.jpg'),
   S('Neonate: free abdominal fluid around the bladder/urachus:','Uroperitoneum (bladder rupture or urachal tear)',['Uroperitoneum (bladder rupture or urachal tear)','Normal neonatal fluid','Meconium impaction','Omphalophlebitis only'],'Slide 65.','eqx/eq-uroperitoneum.jpg'),
   S('Absence of lung glide with a lung point would mean…','Pneumothorax',['Pneumothorax','Pneumonia','Normal lung','Pleural effusion'],'Slide 60.')],
  findings:'Consolidation/pleuropneumonia in foal 1; uroperitoneum in foal 2.',interp:'Thoracic and abdominal ultrasound are fast, radiation-free foal screening tools.'},
 {
  "g": "Equine · Additional uploaded cases",
  "id": "us-eq-postfoaling-hemorrhage",
  "title": "Broodmare · Acute discomfort after foaling",
  "species": "Equine",
  "history": "A 17-year-old multiparous Thoroughbred broodmare was admitted at gestation day 333 for high-risk foaling because of prior postfoaling shock-like episodes. Admission ultrasound showed a viable fetus. At day 341 she delivered a healthy colt and passed the fetal membranes uneventfully. About 30 minutes later she repeatedly lay down and rose, watched her flank and displayed flehmen. Mucous membranes were pale pink and tacky; capillary refill was prolonged.",
  "caution": "Adapted from Janine Baker, Periparturient Hemorrhage in a Mare, Today's Veterinary Nurse, Winter 2022, pp. 62–67. Figure references 2–4 correspond to the uploaded article; original images are not republished here. Case management is historical, not a universal treatment protocol.",
  "steps": [
    {
      "q": "A 17-year-old multiparous Thoroughbred mare develops discomfort 30 minutes after delivering a healthy foal. Which imaging study is most useful for rapidly assessing free abdominal fluid?",
      "a": "Transabdominal ultrasonography",
      "o": [
        "Transabdominal ultrasonography",
        "Distal limb ultrasonography",
        "Thoracic radiography",
        "Transrectal fetal viability assessment"
      ],
      "ex": "The report used abdominal ultrasound immediately when postpartum colic signs appeared. Her age, reproductive history and prior postfoaling shock increase concern for a serious complication."
    },
    {
      "q": "The initial scan shows a small volume of free hyperechoic fluid. Repeat scanning reveals abundant heterogeneous fluid with swirling internal echoes. How should you describe this finding?",
      "a": "Increasing complex free peritoneal fluid",
      "o": [
        "Increasing complex free peritoneal fluid",
        "A simple anechoic urinary bladder",
        "A localized intraluminal gas artifact",
        "A stable encapsulated fluid collection"
      ],
      "ex": "Describe location, amount, echogenicity and motion before assigning a cause. Figure 2 (p. 64) shows the free fluid about an hour after delivery; swirling was observed dynamically, not demonstrated by a still image."
    },
    {
      "q": "The mare has pale tacky mucous membranes and prolonged capillary refill. Which cause of the abdominal fluid is most concerning?",
      "a": "Hemoabdomen from reproductive tract hemorrhage",
      "o": [
        "Hemoabdomen from reproductive tract hemorrhage",
        "Uroperitoneum from urinary tract injury",
        "Inflammatory effusion from peritonitis",
        "Incidental physiologic peritoneal fluid"
      ],
      "ex": "The rapid increase in complex fluid plus deteriorating perfusion immediately after foaling strongly supports bleeding. Echogenicity alone does not establish fluid composition or identify the ruptured vessel."
    },
    {
      "q": "Immediately postpartum PCV was 47% and total protein 7.6 g/dL. At workup they are 40% and 6.8 g/dL; lactate is 1.7 mmol/L. What is the best interpretation?",
      "a": "Serial decreases support blood loss despite values now within reference intervals",
      "o": [
        "Serial decreases support blood loss despite values now within reference intervals",
        "Normal-range PCV and protein exclude acute hemorrhage",
        "Normal-range lactate proves perfusion is adequate",
        "The initial high PCV establishes chronic erythrocytosis"
      ],
      "ex": "Report-specific reference intervals: PCV 27–43%, total protein 4.6–6.9 g/dL, lactate 0.5–1.78 mmol/L. Trends and clinical findings matter more than an isolated value; acute hemorrhage cannot be ruled out by a normal PCV or lactate."
    },
    {
      "q": "Which additional test in the report confirmed the nature of the free peritoneal fluid?",
      "a": "Abdominocentesis yielding frank blood",
      "o": [
        "Abdominocentesis yielding frank blood",
        "Transrectal detection of pneumouterus",
        "Repeat mammary secretion pH",
        "Neonatal isoerythrolysis screening"
      ],
      "ex": "Frank blood obtained from the abdomen confirmed hemoabdomen in this patient. It did not independently localize the vessel of origin."
    },
    {
      "q": "Given the postpartum timing and confirmed hemoabdomen, which vascular injury is most likely?",
      "a": "Rupture of the uterine artery",
      "o": [
        "Rupture of the uterine artery",
        "Rupture of the cranial mesenteric artery",
        "Rupture of the external iliac vein",
        "Rupture of the splenic artery"
      ],
      "ex": "The report attributes the hemorrhage to uterine artery rupture. This is a clinical attribution; direct imaging of the arterial tear was not reported. Bleeding may collect within the broad ligament or enter the peritoneal cavity."
    },
    {
      "q": "During treatment the PCV rises from 23% to 40% while lactate spikes to 9 mmol/L after an adverse drug reaction. Why is PCV alone misleading?",
      "a": "Splenic contraction can transiently increase PCV despite ongoing physiologic stress",
      "o": [
        "Splenic contraction can transiently increase PCV despite ongoing physiologic stress",
        "An increased PCV proves hemorrhage has stopped",
        "Lactate increases whenever circulating red cell mass increases",
        "A normal PCV excludes inadequate oxygen delivery"
      ],
      "ex": "The authors considered splenic contraction the likely explanation for the transient PCV rise. Lactate and clinical perfusion must be followed alongside serial PCV. Figure 3 (p. 66) shows the trends; lactate later normalized to 0.8 mmol/L."
    },
    {
      "q": "At 72 hours, ultrasound still shows substantial free fluid, but less than before. Rectal examination identifies a large hematoma. Which interpretation is best?",
      "a": "Improving free-fluid burden with a probable broad ligament hematoma",
      "o": [
        "Improving free-fluid burden with a probable broad ligament hematoma",
        "Complete resolution of hemorrhage with no residual fluid",
        "Progressive fluid accumulation proving continued arterial rupture",
        "A confirmed bladder rupture with urine accumulation"
      ],
      "ex": "Figure 4A/B (p. 66) documents residual abdominal fluid of reduced volume. The hematoma was detected by rectal examination and considered likely associated with the broad ligament; the exact site was not definitively demonstrated."
    },
    {
      "q": "The mare is clinically improving and is discharged seven days after foaling. Which follow-up was recommended?",
      "a": "Serial rectal ultrasound of the hematoma with restricted activity",
      "o": [
        "Serial rectal ultrasound of the hematoma with restricted activity",
        "Immediate return to strenuous exercise once lactate normalizes",
        "Repeat fetal viability scans before same-year breeding",
        "No further imaging because free fluid has decreased"
      ],
      "ex": "The report recommends monitoring hematoma size with rectal ultrasonography and stall rest or small-pen turnout to reduce disruption and rebleeding risk. The owner ultimately retired the mare from breeding."
    }
  ],
  "findings": "Serial abdominal ultrasound: small hyperechoic free-fluid volume progressing to abundant swirling heterogeneous fluid. Abdominocentesis yielded frank blood. At 72 hours free fluid decreased; rectal examination detected a probable broad ligament hematoma. Serial PCV and lactate supported monitoring of perfusion and recovery.",
  "interp": "Periparturient hemorrhage with hemoabdomen attributed to uterine artery rupture. Supportive care included fluids, whole-blood transfusions and oxygen. Mare and colt discharged on day 7. Serial rectal ultrasound and restricted activity were recommended."
}
];

/* ================================================================== rendering */
function shell(title,html){api.showModal(title,'<div style="font-size:13px;color:#354967;line-height:1.55">'+html+'</div>');try{api.body.scrollTop=0}catch(e){}}
function navBtns(extra){return '<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px"><button type="button" data-vpqus="home">← Ultrasound unit</button>'+(extra||'')+'</div>'}
function order(seed,arr){return arr.slice().sort((a,b)=>hash(seed+a)-hash(seed+b))}
function opts(it){if(!it.o?.length)return [];if(it.o.length<=4)return order(it.id,it.o);const others=order(it.id,it.o.filter(x=>x!==it.a)).slice(0,3);return order(it.id+'x',[it.a,...others])}
const optBtn=(i,x,state,attr)=>{let st='background:#fff;border:1px solid #d8dfea;color:#344f78';if(state==='g')st='background:#e3f6e8;border:2px solid #2e9a57;color:#1d5e36';else if(state==='o')st='background:#fff0e0;border:2px solid #e07b1a;color:#8a4a0c';else if(state==='dim')st='background:#fafafa;border:1px solid #e3e6ee;color:#8a95a8';
 return '<button type="button" '+attr+'="'+i+'" aria-disabled="'+(state!=='')+'" style="display:block;width:100%;text-align:left;margin:6px 0;padding:10px 12px;border-radius:10px;font-weight:700;opacity:1;'+st+'">'+'ABCDEF'[i]+'. '+E(x)+(state==='g'?' ✓':'')+'</button>'};
const imgsHtml=list=>list.length?'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:8px;margin:8px 0">'+list.map((u,i)=>'<figure style="margin:0;background:#202a3b;border-radius:10px;overflow:hidden"><a href="'+E(U(u))+'" target="_blank" rel="noopener"><img loading="lazy" src="'+E(U(u))+'" alt="Image '+(i+1)+'" style="display:block;width:100%;max-height:400px;object-fit:contain"></a><figcaption style="background:#eef2f8;color:#344f78;font-size:11.5px;padding:5px 8px">Tap to enlarge</figcaption></figure>').join('')+'</div>':'';

function home(){
 const st=store(),Ls=st.lessons||{},items=st.items||{},cs=st.cases||{},sk=skills();
 const rows=LESSONS.map((l,i)=>{const r=Ls[l.id];return '<button type="button" data-vpqus="lesson-'+i+'" style="display:flex;gap:10px;align-items:center;text-align:left;width:100%;padding:9px 11px;margin:0 0 6px;background:#fff;border:1px solid '+(r?.score>=4?'#2e9a57':r?'#9fd3b5':'#d8dfea')+';border-radius:12px"><span style="font-size:20px">'+l.icon+'</span><span style="flex:1"><b style="color:#344f78">'+(i+1)+'. '+E(l.title)+'</b><small style="display:block;color:#68788a">about '+l.min+' min · quick check: 5 questions'+(r?' · <b style="color:#1d5e36">best '+r.score+'/5</b>':'')+'</small></span><span style="color:#7d6595;font-weight:800">›</span></button>'}).join('');
 const nxt=LESSONS.findIndex(l=>!(Ls[l.id]?.score>=4));
 const card=k=>{const s=sk[k],n=s.items.length,done=s.items.filter(it=>items[it.id]).length;
  return '<div style="background:#fff;border:1px solid #d8dfea;border-radius:12px;padding:9px 11px"><b style="color:#344f78">'+s.icon+' '+E(s.title)+'</b><small style="display:block;color:#68788a">'+n+' questions · '+done+' answered correctly</small><div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">'+[5,10,0].filter(c=>c===0||c<n).map(c=>'<button type="button" data-vpqus="run-'+k+'-'+c+'" style="padding:4px 9px;border-radius:8px;font-weight:800;font-size:12px">'+(c?c+' shuffled':'All '+n)+'</button>').join('')+'</div>'+
  '<details style="margin-top:6px"><summary style="cursor:pointer;font-size:12px;color:#5d6d84;font-weight:700">Pick one</summary><div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">'+s.items.map((it,i)=>'<button type="button" data-vpqus="pick-'+k+'-'+i+'" style="padding:3px 8px;border-radius:8px;font-size:12px;'+(items[it.id]?'background:#e3f6e8;border:1px solid #2e9a57':'')+'">'+(it.img.length?'Image ':'Q ')+(i+1)+(items[it.id]?' ✓':'')+'</button>').join('')+'</div></details></div>'};
 const groups=[...new Set(CASES.map(c=>c.g))];
 const caseList=groups.map(g=>'<details open style="margin:0 0 6px"><summary style="cursor:pointer;font-weight:800;color:#3b4b71">'+E(g)+'</summary><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:6px;margin:6px 0">'+CASES.map((c,i)=>[c,i]).filter(([c])=>c.g===g).map(([c,i])=>{const r=cs[c.id];return '<button type="button" data-vpqus="case-'+i+'" style="text-align:left;padding:8px 10px;background:#fff;border:1px solid '+(r?.done?'#2e9a57':'#d8dfea')+';border-radius:10px"><b style="font-size:12.5px;color:#344f78">'+(r?.done?'⭐ ':'')+E(c.title)+'</b><small style="display:block;color:#68788a">'+E(c.species)+' · '+c.steps.length+' steps'+(r?.done?' · '+r.score+'/'+c.steps.length:'')+'</small></button>'}).join('')+'</div></details>').join('');
 shell('📡 Ultrasound · Dr. Morris & Dr. Pierce',
  '<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px"><button type="button" data-vpqus="back">← '+E(back?.backLabel||'Ultrasound Machine')+'</button></div>'+
  box('📖 1 · Start here — learn it','<p style="margin:0 0 8px;font-size:12.5px;color:#53647c">Suggested order — everything is open. Each lesson ends with a 5-question quick check. Lessons 1–10 = small animal (Dr. Morris), 11–12 = equine (Dr. Pierce).</p>'+(nxt>=0?'<button type="button" data-vpqus="lesson-'+nxt+'" style="margin:0 0 8px;background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800">▶ '+(nxt===0&&!Object.keys(Ls).length?'Start':'Continue')+': '+E(LESSONS[nxt].title)+'</button>':'')+rows,'linear-gradient(120deg,#e9f7ff,#f4eaff)','#d6e3ef')+
  box('🎯 2 · Practice by skill','<p style="margin:0 0 8px;font-size:12.5px;color:#53647c">Pick a skill and how many. Images have no labels until you answer.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:8px">'+Object.keys(sk).map(card).join('')+
   '<div style="background:#fff;border:1px solid #d8dfea;border-radius:12px;padding:9px 11px"><b style="color:#344f78">🔀 Mixed practice</b><small style="display:block;color:#68788a">Every skill, shuffled</small><div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px"><button type="button" data-vpqus="run-mixed-10" style="padding:4px 9px;border-radius:8px;font-weight:800;font-size:12px">10 shuffled</button><button type="button" data-vpqus="run-mixed-20" style="padding:4px 9px;border-radius:8px;font-weight:800;font-size:12px">20 shuffled</button></div></div></div>','#fff')+
  box('🩺 3 · Cases, step by step','<p style="margin:0 0 8px;font-size:12.5px;color:#53647c">Dr. Morris\'s two class cases (answer keys = the case slides with your handwritten notes), then three equine cases built from Dr. Pierce\'s slides.</p>'+caseList,'#fff')+
  box('🛠️ 4 · Ultrasound tools','<p style="margin:0 0 8px;font-size:12.5px;color:#53647c">Describe it (beginner multiple choice → advanced written), report writer, spot it, fan through an organ, probe-marker trainer, knobs simulator.</p><button type="button" data-vpqus="tools" style="background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800">🛠️ Open the tools</button>','linear-gradient(120deg,#fff6ea,#f4eaff)','#ecdcc6')+
  (window.VPQ_IMAGING_EXAM1?'<div class="buttonrow" style="margin:4px 0 10px"><button type="button" data-vpqus="exam1">📚 Older Exam 1 ultrasound station (physics & Doppler basics)</button></div>':'')+
  '<p style="font-size:11px;color:#6b7a90">Lectures: Ultrasound Principles I & II (Victoria Morris, DVM); Applications of Ultrasonography in Horses (Rebecca L. Pierce, BVetMed, DACVS-LA); Ultrasound Basics, Guide to Abdominal Ultrasound, Ultrasound Clinical Skills lab handout; Ultrasound Cases — LMU CVM course material used with permission for non-commercial study. 📘 Textbook: '+E(BK)+' — credited by figure number. Badges: Slide · Said in lecture (Principles II recording) · Class notes (your handwriting) · Lab/prior-year notes · Textbook · Study aid · ⚠ Check.</p>');
}
let L={i:0,qi:-1,ans:{},ok:{}};
function lesson(i){L={i,qi:-1,ans:{},ok:{}};const l=LESSONS[i];
 shell(l.icon+' Lesson '+(i+1)+' · '+l.title,navBtns((i>0?'<button type="button" data-vpqus="lesson-'+(i-1)+'">‹ Lesson '+i+'</button>':'')+(i<LESSONS.length-1?'<button type="button" data-vpqus="lesson-'+(i+1)+'">Lesson '+(i+2)+' ›</button>':''))+l.body()+
  '<div style="text-align:center;margin:14px 0"><button type="button" data-vpqus="check" style="background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800;padding:10px 16px">✅ Quick check · 5 questions</button></div>')}
function check(){const l=LESSONS[L.i],k=L.qi,it=l.check[k];if(it)window.VPQ_IMAGING_STUDY_EDITOR?.apply?.('ultrasoundCheck',it);
 if(k>=l.check.length){const score=Object.values(L.ok).filter(Boolean).length;save(s=>{s.lessons=s.lessons||{};const old=s.lessons[l.id]?.score||0;s.lessons[l.id]={score:Math.max(old,score)}});
  return shell('✅ Quick check · '+l.title,navBtns()+box('',(score>=4?'<b style="color:#1d5e36;font-size:16px">🎉 '+score+' / 5</b><p>Nice — you\'ve got this lesson.</p>':'<b style="color:#8a4a0c;font-size:16px">'+score+' / 5</b><p>Worth a second look before moving on.</p>')+'<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" data-vpqus="lesson-'+L.i+'">↺ Review the lesson</button>'+(L.i<LESSONS.length-1?'<button type="button" data-vpqus="lesson-'+(L.i+1)+'" style="background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800">Next: '+E(LESSONS[L.i+1].title)+' ›</button>':'<button type="button" data-vpqus="run-mixed-10" style="background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800">🔀 Try mixed practice</button>')+'</div>','#fff'))}
 const o=order(l.id+k,it.o),ch=L.ans['c'+k];
 shell('✅ Quick check · '+l.title,navBtns('<button type="button" data-vpqus="lesson-'+L.i+'">↺ Back to the lesson</button>')+'<small style="color:#5d6d84">Question '+(k+1)+' of 5</small>'+
  box('','<b style="font-size:14px">'+E(it.q)+'</b>'+o.map((x,i)=>optBtn(i,x,ch===undefined?'':x===it.a?'g':i===ch?'o':'dim','data-vpqus-qc')).join('')+
 '<div style="margin:8px 0"><button type="button" data-vpq-qe="edit-us-check" data-question-id="'+E(it.id)+'" style="background:#fff7df;border:1px solid #d9bc73;color:#654b27;font-size:12px">✏️ Correct / publish this question</button></div>'+
  (ch!==undefined?'<p style="margin:6px 0 0;font-weight:700;color:'+(o[ch]===it.a?'#1d5e36':'#8a4a0c')+'">'+(o[ch]===it.a?'✓ Correct.':'Not quite — the answer is in green.')+'</p><p style="margin:4px 0 0;font-size:12.5px">'+E(it.ex)+'</p><div style="text-align:right"><button type="button" data-vpqus="qnext" style="font-weight:800">'+(k<4?'Next question ›':'See my score ›')+'</button></div>':''),'#f7f1fd','#dacfe8'))}
let R={list:[],at:0,chosen:{},key:false,title:'',reward:''};
function run(list,title,at=0){R={list,at,chosen:{},revealed:{},key:false,title,reward:''};runRender()}
function runRender(){const it=R.list[R.at],n=R.list.length;if(!it)return home();const o=opts(it),ch=R.chosen[R.at];
 const nav='<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><button type="button" data-vpqus="home">← Ultrasound unit</button><button type="button" data-vpqus="rprev" '+(R.at===0?'disabled':'')+'>‹ Previous</button><button type="button" data-vpqus="rnext" '+(R.at>=n-1?'disabled':'')+'>Next ›</button><small style="color:#5d6d84;margin-left:auto">'+(R.at+1)+' of '+n+'</small></div>';
 if(!o.length){
 const shown=!!R.revealed[R.at],rating=R.chosen[R.at];
 const rich=x=>E(x).replace(/\*\*([^\n*]+)\*\*/g,'<strong>$1</strong>').replace(/(^|[^*])\*([^\n*]+)\*/g,'$1<em>$2</em>').replace(/\n/g,'<br>');
 return shell('🎯 '+R.title,nav+imgsHtml(it.img)+box('Recall card','<b style="font-size:18px;line-height:1.5">'+E(it.q)+'</b>'+
 (shown?'<div style="font-size:17px;line-height:1.65;margin:14px 0"><b>Answer</b><div>'+rich(it.a)+'</div>'+(it.ex?'<p>'+rich(it.ex)+'</p>':'')+'</div>'+
 (rating===undefined?'<div class="buttonrow"><button data-vpqus="recall-redo">↻ Redo</button><button data-vpqus="recall-almost">◐ Almost</button><button data-vpqus="recall-got">✓ Got It</button></div>':'<p>Rating saved: '+E(rating)+'</p>'):
 '<div class="buttonrow"><button data-vpqus="recall-show">Show answer</button></div>')+
 '<p style="font-size:12px;color:#6b7a90">Source: '+E(it.src)+'</p>'+
 '<button type="button" data-vpq-qe="edit-us" data-question-id="'+E(it.id)+'">✏️ Correct / publish this question</button>','#f7f1fd','#dacfe8')+nav);
 }
 const mcTotal=R.list.filter(x=>x.o?.length).length;
 const done=Object.keys(R.chosen).length===n,score=R.list.filter((x,i)=>x.o?.length&&R.chosen[i]!==undefined&&opts(x)[R.chosen[i]]===x.a).length;
 shell('🎯 '+R.title,nav+imgsHtml(it.img)+box('','<b style="font-size:14px">'+E(it.q)+'</b>'+o.map((x,i)=>optBtn(i,x,ch===undefined?'':x===it.a?'g':i===ch?'o':'dim','data-vpqus-ans')).join('')+
  (ch!==undefined?'<p style="margin:6px 0 0;font-weight:700;color:'+(o[ch]===it.a?'#1d5e36':'#8a4a0c')+'">'+(o[ch]===it.a?'✓ Correct.':'Not quite — the answer is in green.')+(R.reward?' '+E(R.reward):'')+'</p><p style="margin:4px 0 0;font-size:12.5px">'+E(it.ex)+'</p>'+(it.src?'<p style="margin:4px 0 0;font-size:11px;color:#6b7a90">Source: '+E(it.src)+'</p>':'')+
   (it.key?'<div class="buttonrow" style="margin-top:6px"><button type="button" data-vpqus="rkey">'+(R.key?'🙈 Hide the slide':'👉 Show the slide / your notes')+'</button></div>'+(R.key?'<a href="'+E(U(it.key))+'" target="_blank" rel="noopener"><img loading="lazy" src="'+E(U(it.key))+'" alt="Answer slide" style="display:block;width:100%;border-radius:10px;margin-top:6px"></a>':''):''):''),'#f7f1fd','#dacfe8')+
  (ch!==undefined?'<div class="buttonrow" style="margin:8px 0"><button type="button" data-vpq-qe="edit-us" data-question-id="'+E(it.id)+'" style="font-size:12px;background:#fff7df;border:1px solid #d9bc73;color:#654b27">✏️ Correct / publish this question</button></div>':'')+
  (done?box('🏁 Round finished','<b style="font-size:15px;color:'+(score>=mcTotal*.8?'#1d5e36':'#8a4a0c')+'">'+score+' / '+mcTotal+'</b><div class="buttonrow" style="margin-top:6px"><button type="button" data-vpqus="home">← Pick another skill</button></div>','#eefaf3','#c7e7d4'):'')+nav)}
let CS={i:0,step:0,chosen:[],key:false};
function caseOpen(i){CS={i,step:0,chosen:[],key:false};caseRender()}
function caseRender(){const c=CASES[CS.i];c.steps.forEach(step=>window.VPQ_IMAGING_STUDY_EDITOR?.apply?.('ultrasoundCase',step));
 const stepHtml=c.steps.map((s,k)=>{if(k>CS.step)return '<div style="border:1px dashed #d8dfea;border-radius:12px;padding:8px 11px;margin:0 0 8px;color:#9aa5b8"><b>Step '+(k+1)+'</b> · locked</div>';
  const o=order(c.id+k,s.o),ch=CS.chosen[k];
  return '<div '+(k===CS.chosen.length-1?'data-us-active="1" ':'')+'style="background:'+(ch===undefined?'#f7f1fd':'#fff')+';border:'+(ch===undefined?'2px solid #3b4b71':'1px solid #dacfe8')+';border-radius:12px;padding:10px 12px;margin:0 0 8px"><b>Step '+(k+1)+' · '+E(s.q)+'</b>'+(s.img?imgsHtml([s.img]):'')+o.map((x,i)=>optBtn(i,x,ch===undefined?'':x===s.a?'g':i===ch?'o':'dim','data-vpqus-step')).join('')+
 '<button type="button" data-vpq-qe="edit-us-case" data-question-id="'+E(s.id)+'" style="display:block;margin:8px 0;background:#fff7df;border:1px solid #d9bc73;color:#654b27;font-size:12px">✏️ Correct / publish this case question</button>'+
   (ch!==undefined?'<p style="margin:4px 0 0;font-size:12.5px"><b style="color:'+(o[ch]===s.a?'#1d5e36':'#8a4a0c')+'">'+(o[ch]===s.a?'✓ Correct.':'Not quite.')+'</b> '+E(s.ex)+'</p>':'')+'</div>'}).join('');
 const finished=CS.chosen.length===c.steps.length&&CS.chosen.every(x=>x!==undefined);
 const score=c.steps.filter((s,k)=>CS.chosen[k]!==undefined&&order(c.id+k,s.o)[CS.chosen[k]]===s.a).length;
 const keyImgs=(c.keys||[]).map(p=>'case/notes-p'+String(p).padStart(2,'0')+'.jpg').concat((c.slides||[]).map(p=>'lec/eq-s'+String(p).padStart(2,'0')+'.jpg'));
 shell('🩺 '+E(c.g),'<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><button type="button" data-vpqus="home">← Ultrasound unit</button><button type="button" data-vpqus="cprev" '+(CS.i>0?'':'disabled')+'>‹ Previous case</button><button type="button" data-vpqus="cnext" '+(CS.i<CASES.length-1?'':'disabled')+'>Next case ›</button><small style="color:#5d6d84;margin-left:auto">Case '+(CS.i+1)+' of '+CASES.length+'</small></div>'+
  '<h2 style="font-size:16px;margin:10px 0 2px;color:#3b4b71">'+E(c.title)+'</h2><p style="margin:0 0 6px;color:#7d6595;font-size:12px">'+E(c.species)+' · '+c.steps.length+' steps</p>'+
  '<div style="border:1px solid #dbe2f0;border-radius:12px;background:#f4f8ff;padding:9px 12px;margin-bottom:8px"><b>🏥 History</b><p style="margin:4px 0 0">'+E(c.history)+'</p></div>'+
  (c.caution?'<p style="margin:0 0 8px;font-size:12px;color:#a33a2a">⚠ '+E(c.caution)+'</p>':'')+stepHtml+
  (finished?'<div data-us-finish="1"></div>'+box('🏁 '+score+' / '+c.steps.length+' steps correct','<p style="margin:0 0 4px"><b>Findings.</b> '+E(c.findings)+'</p><p style="margin:0"><b>Interpretation.</b> '+E(c.interp)+'</p>'+
   (keyImgs.length?'<div class="buttonrow" style="margin-top:8px"><button type="button" data-vpqus="ckey">'+(CS.key?'🙈 Hide the answer slides':'👉 Show the answer slides'+(c.keys?' (your notes)':''))+'</button></div>'+(CS.key?grid(...keyImgs.map(u=>fig(u,u.includes('notes')?'Case slide '+u.match(/p(\d+)/)[1]+' with your notes':'Dr. Pierce slide '+u.match(/s(\d+)/)[1]))):''):''),'#eefaf3','#c7e7d4'):''));try{const el=api.body.querySelector(CS.key?'[data-us-finish]':'[data-us-active]');if(el)el.scrollIntoView({block:'start'})}catch(e){}}

function open(o){back=o||back;home()}
function shuffle(a){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function findQuestion(type,id){if(type==='ultrasoundCheck'){for(const l of LESSONS){const x=l.check.find(q=>q.id===id);if(x)return x}}if(type==='ultrasoundCase'){for(const c of CASES){const x=c.steps.find(q=>q.id===id);if(x)return x}}return null}
function init(ctx){api=ctx;
 LESSONS.forEach(l=>l.check.forEach((q,i)=>{q.id='us:check:'+l.id+':'+i}));
 CASES.forEach(c=>c.steps.forEach((q,i)=>{q.id='us:case:'+c.id+':'+i}));
 if(!api?.body)return;
 api.body.addEventListener('click',ev=>{const b=ev.target.closest('[data-vpqus],[data-vpqus-qc],[data-vpqus-ans],[data-vpqus-step]');if(!b||!api.body.contains(b))return;
  if(b.hasAttribute('data-vpqus-qc')){const k=L.qi;if(L.ans['c'+k]!==undefined)return;const l=LESSONS[L.i],it=l.check[k],o=order(l.id+k,it.o),i=+b.getAttribute('data-vpqus-qc');L.ans['c'+k]=i;L.ok[k]=o[i]===it.a;award(l.id+'-q'+k,o[i]===it.a);return check()}
  if(b.hasAttribute('data-vpqus-ans')){if(R.chosen[R.at]!==undefined)return;const it=R.list[R.at],i=+b.getAttribute('data-vpqus-ans'),ok=opts(it)[i]===it.a;R.chosen[R.at]=i;R.key=false;R.reward=award(it.id,ok);if(ok)save(s=>{s.items=s.items||{};s.items[it.id]=1});return runRender()}
  if(b.hasAttribute('data-vpqus-step')){const c=CASES[CS.i],k=CS.step;if(CS.chosen[k]!==undefined)return;const i=+b.getAttribute('data-vpqus-step');CS.chosen[k]=i;const ok=order(c.id+k,c.steps[k].o)[i]===c.steps[k].a;award(c.id+'-s'+k,ok);if(k<c.steps.length-1)CS.step=k+1;else{const score=c.steps.filter((s,j)=>order(c.id+j,s.o)[CS.chosen[j]]===s.a).length;save(s=>{s.cases=s.cases||{};const old=s.cases[c.id]?.score||0;s.cases[c.id]={done:1,score:Math.max(old,score)}})}return caseRender()}
  const a=b.getAttribute('data-vpqus');
  if(a==='home')return home();
  if(a==='back'){if(back?.onBack)return back.onBack();return home()}
  if(a==='tools')return window.VPQ_ULTRASOUND_TOOLS?.open?.({backLabel:'Ultrasound unit',onBack:()=>open()});
  if(a==='exam1')return window.VPQ_IMAGING_EXAM1?.open?.('ultrasound');
  if(a.startsWith('lesson-'))return lesson(+a.slice(7));
  if(a==='check'){L.qi=0;return check()}
  if(a==='qnext'){L.qi++;return check()}
  if(a.startsWith('run-')){const [,k,c]=a.split('-'),sk=skills();let list,title;
   if(k==='mixed'){list=shuffle(Object.values(sk).flatMap(s=>s.items)).slice(0,+c);title='Mixed practice'}else{list=+c?shuffle(sk[k].items).slice(0,+c):sk[k].items.slice();title=sk[k].title}
   return run(list,title)}
  if(a.startsWith('pick-')){const [,k,i]=a.split('-'),sk=skills();return run(sk[k].items.slice(),sk[k].title,+i)}
  if(a==='recall-show'){R.revealed[R.at]=true;return runRender()}
  if(a.startsWith('recall-')&&R.revealed[R.at]&&R.chosen[R.at]===undefined){const it=R.list[R.at],rating=a.slice(7);if(!['got','almost','redo'].includes(rating))return;R.chosen[R.at]=rating;if(rating==='got'){award(it.id,true);save(s=>{s.items=s.items||{};s.items[it.id]=1})}else{const pos=Math.min(R.list.length,R.at+(rating==='redo'?3:7));R.list.splice(pos,0,it);for(const table of [R.chosen,R.revealed])for(let k=R.list.length-2;k>=pos;k--){if(Object.prototype.hasOwnProperty.call(table,k)){table[k+1]=table[k];delete table[k]}}}if(R.at<R.list.length-1)R.at++;R.key=false;return runRender()}
  if(a==='rprev'){R.at=Math.max(0,R.at-1);R.key=false;return runRender()}
  if(a==='rnext'){R.at=Math.min(R.list.length-1,R.at+1);R.key=false;return runRender()}
  if(a==='rkey'){R.key=!R.key;return runRender()}
  if(a.startsWith('case-'))return caseOpen(+a.slice(5));
  if(a==='cprev')return caseOpen(Math.max(0,CS.i-1));
  if(a==='cnext')return caseOpen(Math.min(CASES.length-1,CS.i+1));
  if(a==='ckey'){CS.key=!CS.key;return caseRender()}
 });
}
window.VPQ_ULTRASOUND_UNIT=Object.freeze({init,open,home:open,findQuestion,lessons:LESSONS.length,cases:CASES.length,audit:()=>({lessons:LESSONS.map(l=>({id:l.id,title:l.title,check:l.check})),skills:skills(),cases:CASES})});
})();
