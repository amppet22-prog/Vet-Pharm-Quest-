/* Ultrasound tools (opened from the Ultrasound unit home).
 *  🎯 Spot it            — tap the abnormality (auto-checked against a target box), then name it. Normal images mixed in.
 *  🗣️ Describe it        — the ultrasound version of the Roentgen signs.
 *                          Beginner = multiple choice, one descriptor at a time → builds the sentence.
 *                          Advanced = write the description yourself → keyword check + model answer.
 *  📝 Report writer      — advanced level: findings + assessment for the class cases, compared with your notes.
 *  🎞️ Fan through        — side-scroll through an organ frame by frame, plus the scanning videos from the course handout.
 *  🧭 Probe marker trainer — where is the marker, which plane, what is on the left of the screen?
 *  🎛️ Knobs simulator     — fix gain, TGC, depth and focus on a real image.
 * Images: class cases (Dr. Morris), Dr. Pierce's slides, Mattoon et al. 4th ed. figures (owner-approved). Course material used with permission.
 */
(function(){'use strict';
let api=null,back=null;
const STORE='vpq-ultrasound-tools-v1',NS='ultrasound-tools';
const BASE='https://raw.githubusercontent.com/amppet22-prog/Vet-Pharm-Quest-/main/radiology-course-photos/ultrasound/';
const U=p=>/^https?:/.test(p)?p:BASE+p;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function hash(s){let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function order(seed,arr){return arr.slice().sort((a,b)=>hash(seed+a)-hash(seed+b))}
function shuffle(a){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function store(){try{return JSON.parse(localStorage.getItem(STORE)||'{}')||{}}catch(e){return {}}}
function save(fn){try{const s=store();fn(s);localStorage.setItem(STORE,JSON.stringify(s))}catch(e){}}
function award(id,ok){try{const r=api.awardQuestion?.(NS,id,ok);return r&&r.xp?' +'+r.xp+' study XP':''}catch(e){return ''}}
const box=(t,h,bg='#fff',bd='#e2dcef')=>'<div style="background:'+bg+';border:1px solid '+bd+';border-radius:14px;padding:11px 13px;margin:0 0 11px">'+(t?'<b style="display:block;margin-bottom:4px;color:#3b4b71">'+t+'</b>':'')+h+'</div>';
const btn=(a,label,primary)=>'<button type="button" data-vpqust="'+a+'" style="'+(primary?'background:#3b4b71;color:#fff;border-color:#3b4b71;':'')+'font-weight:800">'+label+'</button>';
const row=(...b)=>'<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0">'+b.join('')+'</div>';
const optBtn=(i,x,state,attr)=>{let st='background:#fff;border:1px solid #d8dfea;color:#344f78';if(state==='g')st='background:#e3f6e8;border:2px solid #2e9a57;color:#1d5e36';else if(state==='o')st='background:#fff0e0;border:2px solid #e07b1a;color:#8a4a0c';else if(state==='dim')st='background:#fafafa;border:1px solid #e3e6ee;color:#8a95a8';
 return '<button type="button" '+attr+'="'+i+'" aria-disabled="'+(state!=='')+'" style="display:block;width:100%;text-align:left;margin:6px 0;padding:10px 12px;border-radius:10px;font-weight:700;opacity:1;'+st+'">'+'ABCDEF'[i]+'. '+E(x)+(state==='g'?' ✓':'')+'</button>'};
const img=(u,alt,extra)=>'<img src="'+E(U(u))+'" alt="'+E(alt||'ultrasound image')+'" style="display:block;width:100%;border-radius:10px;background:#111;'+(extra||'')+'">';
function shell(title,html){api.showModal(title,'<div style="font-size:13px;color:#354967;line-height:1.55">'+html+'</div>');try{api.body.scrollTop=0}catch(e){}}
const nav=extra=>row(btn('unit','← Ultrasound unit'),btn('home','🛠️ Tools'),extra||'');

/* ================================================================== data: abnormal + normal images */
const TBC=n=>'📘 Mattoon Fig. '+n;
const SPOT=[
 {id:'muco',img:'tb/mattoon-f9-46-mucocele.jpg',box:[.36,.13,.70,.50],name:'Gallbladder mucocele',why:'Echogenic radiating striations with anechoic areas; the contents did not move. A mucocele can rupture — emergency.',src:TBC('9.46')},
 {id:'stone',img:'tb/mattoon-f16-39-cystolith.jpg',box:[.06,.26,.40,.58],name:'Cystic calculus with acoustic shadowing',why:'Bright curved surface with a strong black shadow deep to it. Stones shadow whatever their composition.',src:TBC('16.39A')},
 {id:'hydro',img:'tb/mattoon-f16-25c-hydronephrosis.jpg',box:[.36,.32,.80,.68],name:'Hydronephrosis (dilated renal pelvis)',why:'The anechoic centre is a dilated renal pelvis; the kidney is hyperechoic and irregular.',src:TBC('16.25C')},
 {id:'cyst',img:'tb/mattoon-f16-8-renal-cyst.jpg',box:[.46,.26,.69,.49],name:'Renal cyst',why:'Small, round, smooth, anechoic structure in the cortex.',src:TBC('16.8A')},
 {id:'panc',img:'tb/mattoon-f11-7-pancreatitis.jpg',box:[.22,.28,.80,.84],name:'Acute pancreatitis',why:'Very enlarged, hypoechoic, irregular right pancreatic lobe (between the cursors) with poor surrounding mesenteric detail.',src:TBC('11.7')},
 {id:'pdh',img:'tb/mattoon-f15-6-pdh-adrenal.jpg',box:[.38,.42,.70,.70],name:'Adrenal enlargement (pituitary-dependent hyperadrenocorticism)',why:'Enlarged (~1.2 cm), homogeneous, hypoechoic gland that keeps its normal shape; the other gland matched.',src:TBC('15.6A')},
 {id:'buddy-gb',img:'case/film-p08.jpg',box:[.30,.20,.60,.70],name:'Organised gallbladder sludge (mucocele concern)',why:'Your notes: "string-like = bad; ~40% wagon wheel? mucocele?" (Buddy).',src:'Class case — your notes'},
 {id:'sdft',img:'eqx/eq-sdft-tendonitis.jpg',box:[.26,.10,.54,.40],name:'SDFT core lesion (tendonitis)',why:'Focal hypoechoic area inside the superficial digital flexor tendon on a transverse view.',src:'Dr. Pierce slide 16'},
 {id:'hemo',img:'eqx/eq-hemoabdomen.jpg',box:[.06,.12,.96,.56],name:'Hemoabdomen',why:'Large volume of homogeneously echogenic fluid that swirls in real time.',src:'Dr. Pierce slides 51–52'},
 {id:'absc',img:'eqx/eq-abscess.jpg',box:[.28,.20,.90,.90],name:'Abscess',why:'Cavity with a defined wall and mixed echogenic contents (shoulder swelling).',src:'Dr. Pierce slide 38'},
 {id:'fibrin',img:'eqx/eq-pleuropneumonia-fibrin.jpg',box:[.28,.32,.80,.74],name:'Pleuropneumonia with fibrin',why:'Pleural fluid containing frond-like echogenic fibrin strands.',src:'Dr. Pierce slide 59'},
 {id:'sifb',img:'tb/mattoon-f12-30a-si-foreign-body.jpg',box:[.14,.02,.78,.72],name:'Small-intestinal foreign body with strong shadowing',why:'Bright curved interface in the bowel lumen with a very strong acoustic shadow; dilated bowel proximal to it.',src:TBC('12.30A')},
 {id:'gfb',img:'tb/mattoon-f12-14-gastric-foreign-body.jpg',box:[.34,.10,.72,.66],name:'Gastric foreign body',why:'Round, highly reflective object in the stomach lumen outlined by gastric fluid.',src:TBC('12.14')},
 {id:'lfb',img:'tb/mattoon-f12-32b-linear-foreign-body.jpg',box:[.08,.28,.72,.66],name:'Linear foreign body (plication)',why:'Bunched, pleated bowel with a very hyperechoic central luminal line (cloth); poor mesenteric detail = peritonitis.',src:TBC('12.32B')},
 {id:'intus',img:'tb/mattoon-f12-34b-intussusception-transverse.jpg',box:[.16,.06,.70,.64],name:'Intussusception',why:'Multiple complete concentric rings: bowel inside bowel, separated by echogenic mesenteric fat.',src:TBC('12.34B')},
 {id:'hsa',img:'tb/mattoon-f10-19a-hemangiosarcoma-complex.jpg',box:[.28,.18,.80,.62],name:'Splenic mass (hemangiosarcoma)',why:'~4 cm complex mass with hyperechoic, hypoechoic and anechoic areas. Ultrasound can\'t prove malignancy — but this is the classic worry.',src:TBC('10.19A')},
 {id:'hsa2',img:'tb/mattoon-f10-18a-hemangiosarcoma.jpg',box:[.14,.18,.82,.92],name:'Splenic mass (hemangiosarcoma)',why:'Large mass in the spleen with normal splenic tissue in the near field.',src:TBC('10.18A')},
 {id:'ebo',img:'tb/mattoon-f9-51-biliary-obstruction.jpg',box:[.16,.13,.74,.64],name:'Dilated bile duct (extrahepatic biliary obstruction)',why:'Tortuous, dilated anechoic duct next to a thick-walled gallbladder (cat). Normal cat bile duct ≤4 mm.',src:TBC('9.51')},
 {id:'gbe',img:'tb/mattoon-f13-4-gb-wall-edema.jpg',box:[.38,.06,.82,.42],name:'Gallbladder wall edema ("halo")',why:'Thick hypoechoic wall with a bright inner line — think anaphylaxis, right CHF, hypoproteinemia. Can mimic fluid around the gallbladder.',src:TBC('13.4')},
 {id:'emph',img:'tb/mattoon-f16-37-emphysematous-cystitis.jpg',box:[.14,.08,.92,.88],name:'Emphysematous cystitis',why:'Bright gas in the bladder wall/lumen with shadowing (diabetic dog, E. coli).',src:TBC('16.37')},
 {id:'tcc',img:'tb/mattoon-f16-42a-bladder-neoplasia.jpg',box:[.14,.06,.66,.62],name:'Bladder mass (urothelial carcinoma / TCC)',why:'Large, solid, irregular mass arising from the wall in the body and trigone; it stays at every angle.',src:TBC('16.42A')},
 {id:'n-kid',img:'case/film-p10.jpg',normal:1,name:'Normal kidney',why:'Your note: "kidney normal." Cortex hyperechoic to medulla, smooth outline.',src:'Class case — your notes'},
 {id:'n-gb',img:'case/film-p19.jpg',normal:1,name:'Normal liver and gallbladder',why:'Your notes: "gallbladder normal," "normal." Anechoic gallbladder, homogeneous liver.',src:'Class case — your notes'},
 {id:'n-spl',img:'case/film-p22.jpg',normal:1,name:'Normal spleen (tail)',why:'Your note: "appropriate centered & depth," normal.',src:'Class case — your notes'},
 {id:'n-hil',img:'case/film-p24.jpg',normal:1,name:'Normal spleen with the splenic hilus',why:'The curved anechoic band is the hilus (vessels) — normal anatomy, not a lesion.',src:'Class case — your notes'},
 {id:'n-edge',img:'case/film-p04.jpg',normal:1,name:'Normal gallbladder with edge-shadowing artifact',why:'Your notes: edge shadowing, sludge inside, surrounding liver normal. Artifact ≠ pathology.',src:'Class case — your notes'},
 {id:'n-jej',img:'case/film-p32.jpg',normal:1,name:'Normal jejunum',why:'Your note: "normal."',src:'Class case — your notes'}
];

/* ================================================================== data: describe it (ultrasound "Roentgen signs") */
const SIGNS=[['📍','Location / organ'],['🔢','Number & distribution (focal, multifocal, diffuse)'],['📏','Size (and compare: contralateral, reference)'],['🔷','Shape & margin (smooth/irregular, well/ill-defined)'],['🌗','Echogenicity — relative to the surrounding tissue'],['🧵','Echotexture (fine/coarse, homogeneous/heterogeneous)'],['🏗️','Architecture (wall layers, corticomedullary distinction, organ outline)'],['🔊','Artifacts it makes (shadowing, enhancement, reverberation)'],['🩸','Extras: Doppler flow, mobility, compressibility, effect on neighbours']];
const D=(f,a,o,ex)=>({f,a,o,ex});
const DESC=[
 {id:'d-cyst',img:'tb/mattoon-f16-8-renal-cyst.jpg',title:'Kidney, dog',src:TBC('16.8A'),
  steps:[D('Location','Renal cortex',['Renal cortex','Renal pelvis','Perirenal space','Renal medulla']),D('Number','Single (focal)',['Single (focal)','Multifocal','Diffuse']),D('Shape & margin','Round, smooth, well-defined',['Round, smooth, well-defined','Irregular, ill-defined','Wedge-shaped, ill-defined']),D('Echogenicity','Anechoic',['Anechoic','Hypoechoic','Isoechoic','Hyperechoic']),D('Artifact expected deep to it','Acoustic enhancement',['Acoustic enhancement','Acoustic shadowing','Reverberation','Mirror image'])],
  model:'A single, small (~8 mm), round, smooth, well-defined, anechoic structure in the renal cortex with distal acoustic enhancement — consistent with a simple renal cyst.',
  keys:[['cortex','cortex|cortical'],['single','single|solitary|focal|one'],['round/smooth/well-defined','round|smooth|well[- ]?(defined|marginated)'],['anechoic','anechoic'],['acoustic enhancement','enhancement'],['cyst','cyst']]},
 {id:'d-stone',img:'tb/mattoon-f16-39-cystolith.jpg',title:'Urinary bladder, dog',src:TBC('16.39A'),
  steps:[D('Location','Dependent urinary bladder lumen',['Dependent urinary bladder lumen','Bladder wall at the apex','Prostate','Colon']),D('Number','Single',['Single','Multiple','Diffuse']),D('Shape & margin','Smooth, well-defined curved surface',['Smooth, well-defined curved surface','Irregular, ill-defined, attached to the wall','Frond-like']),D('Echogenicity','Hyperechoic',['Hyperechoic','Hypoechoic','Anechoic','Isoechoic']),D('Artifact','Strong acoustic shadowing',['Strong acoustic shadowing','Acoustic enhancement','Slice thickness','None'])],
  model:'A single, large, smooth, well-defined, hyperechoic curvilinear structure in the dependent bladder lumen with strong acoustic shadowing; the bladder wall is mildly thickened — consistent with a cystic calculus (cystolith).',
  keys:[['bladder / dependent','bladder|dependent'],['single','single|solitary|one'],['smooth/well-defined','smooth|well[- ]?(defined|marginated)'],['hyperechoic','hyperechoic|bright'],['acoustic shadowing','shadow'],['calculus/urolith','calcul|urolith|stone|cystolith']]},
 {id:'d-panc',img:'tb/mattoon-f11-7-pancreatitis.jpg',title:'Right cranial abdomen, dog — vomiting, painful',src:TBC('11.7'),
  steps:[D('Location','Right pancreatic lobe',['Right pancreatic lobe','Duodenum','Right kidney','Liver']),D('Size','Enlarged (2.4 cm)',['Enlarged (2.4 cm)','Normal','Small']),D('Shape & margin','Irregular margins',['Irregular margins','Smooth, well-defined','Round, encapsulated']),D('Echogenicity','Hypoechoic',['Hypoechoic','Hyperechoic','Anechoic','Isoechoic to fat (normal)']),D('Surroundings','Poor mesenteric detail / hyperechoic fat',['Poor mesenteric detail / hyperechoic fat','Normal sharp fat','Gas reverberation only'])],
  model:'The right pancreatic lobe is markedly enlarged (2.4 cm), hypoechoic and irregularly marginated, with poor surrounding mesenteric detail (hyperechoic peripancreatic fat) — consistent with acute pancreatitis.',
  keys:[['pancreas','pancrea'],['enlarged','enlarg|thick|2\\.4'],['irregular','irregular'],['hypoechoic','hypoechoic'],['fat/mesentery','fat|mesenter|peripancreatic'],['pancreatitis','pancreatitis']]},
 {id:'d-pdh',img:'tb/mattoon-f15-6-pdh-adrenal.jpg',title:'Left adrenal, 7-year-old husky (right gland was nearly identical)',src:TBC('15.6'),
  steps:[D('Distribution','Bilateral, symmetric',['Bilateral, symmetric','Unilateral mass','Diffuse abdominal']),D('Size','Enlarged (~1.2 cm poles)',['Enlarged (~1.2 cm poles)','Normal (~0.5 cm)','Small (~0.3 cm)']),D('Shape','Normal shape kept (central waist)',['Normal shape kept (central waist)','Round mass, shape lost','Invading the vena cava']),D('Echogenicity','Hypoechoic',['Hypoechoic','Anechoic','Hyperechoic']),D('Echotexture','Homogeneous',['Homogeneous','Heterogeneous'])],
  model:'Both adrenal glands are symmetrically enlarged (≈1.2 cm caudal and cranial poles), keep their normal shape with a central waist, and are homogeneous and hypoechoic — consistent with pituitary-dependent hyperadrenocorticism.',
  keys:[['bilateral/symmetric','bilateral|both|symmetric'],['enlarged','enlarg|1\\.2'],['normal shape','shape|waist|peanut'],['hypoechoic','hypoechoic'],['homogeneous','homogen'],['PDH / Cushing\'s','pituitary|pdh|cushing|hyperadreno']]},
 {id:'d-ckd',img:'tb/mattoon-f16-25a-ckd-small-kidney.jpg',title:'Right kidney, cat',src:TBC('16.25A'),
  steps:[D('Size','Small (2.43 cm)',['Small (2.43 cm)','Normal (3.0–4.5 cm)','Enlarged']),D('Echogenicity','Hyperechoic',['Hyperechoic','Hypoechoic','Anechoic']),D('Architecture','Reduced corticomedullary distinction',['Reduced corticomedullary distinction','Normal distinct cortex and medulla','Dilated pelvis']),D('Margin','Irregular outline',['Irregular outline','Smooth outline'])],
  model:'The right kidney is small (2.43 cm; cat normal ≈3.0–4.5 cm), hyperechoic and irregular, with reduced corticomedullary distinction — consistent with chronic kidney disease.',
  keys:[['small','small|2\\.4'],['hyperechoic','hyperechoic'],['corticomedullary','corticomedullary|architecture|cortex'],['irregular','irregular'],['CKD','chronic|ckd']]},
 {id:'d-muco',img:'tb/mattoon-f9-46-mucocele.jpg',title:'Gallbladder, 13-year-old dog — elevated liver enzymes',src:TBC('9.46'),
  steps:[D('Location','Gallbladder lumen',['Gallbladder lumen','Liver parenchyma','Common bile duct']),D('Contents','Echogenic radiating striations with anechoic areas',['Echogenic radiating striations with anechoic areas','Uniformly anechoic','Dependent layer that shifts with gravity']),D('Mobility','Immobile — did not move with position',['Immobile — did not move with position','Moved with gravity','Floated to the top']),D('Wall','Thin, echogenic',['Thin, echogenic','Layered "halo" edema','Discontinuous'])],
  model:'The gallbladder contains immobile echogenic material arranged in radiating (stellate/kiwi) striations with interspersed anechoic areas; the wall is thin and echogenic — consistent with a gallbladder mucocele.',
  keys:[['gallbladder','gallbladder'],['echogenic striations','striation|stellate|kiwi|wagon|radiat'],['immobile','immobile|not move|did not move|fixed'],['thin wall','thin'],['mucocele','mucocele']]},
 {id:'d-hydro',img:'tb/mattoon-f16-25c-hydronephrosis.jpg',title:'Left kidney, same cat as the small right kidney',src:TBC('16.25C'),
  steps:[D('Structure involved','Renal pelvis',['Renal pelvis','Renal cortex','Perirenal space']),D('Echogenicity of the centre','Anechoic',['Anechoic','Hyperechoic','Isoechoic']),D('Size of kidney','Enlarged relative to the other kidney',['Enlarged relative to the other kidney','Small','Normal']),D('Parenchyma','Hyperechoic, irregular shape',['Hyperechoic, irregular shape','Normal','Anechoic'])],
  model:'The left kidney is enlarged relative to the right, hyperechoic and irregular, with a markedly dilated anechoic renal pelvis — consistent with hydronephrosis (here secondary to a ureterolith).',
  keys:[['pelvis','pelvi'],['dilated','dilat|distend'],['anechoic','anechoic'],['hyperechoic','hyperechoic'],['hydronephrosis','hydroneph']]},
 {id:'d-sdft',img:'eqx/eq-sdft-tendonitis.jpg',title:'Palmar metacarpus, transverse — acute swelling',src:'Dr. Pierce slide 16',
  steps:[D('Structure','Superficial digital flexor tendon',['Superficial digital flexor tendon','Suspensory ligament','Deep digital flexor tendon']),D('Distribution','Focal (core lesion)',['Focal (core lesion)','Diffuse','None']),D('Echogenicity','Hypoechoic',['Hypoechoic','Hyperechoic','Isoechoic']),D('Next measurement','% of tendon cross-sectional area; compare the other limb',['% of tendon cross-sectional area; compare the other limb','Renal pelvis width','Wall layering'])],
  model:'Transverse image of the palmar metacarpus: a focal hypoechoic core lesion within the superficial digital flexor tendon. Record the distance from the accessory carpal bone, % of cross-sectional area (mild <15%, severe >30%), compare with the contralateral limb, and score fiber alignment on the longitudinal view.',
  keys:[['SDFT','superficial digital|sdft'],['focal/core','focal|core'],['hypoechoic','hypoechoic'],['CSA','cross[- ]sectional|csa|%'],['contralateral','contralateral|other limb'],['ACB/location','accessory carpal|acb|distance|zone']]}
,
 {id:'d-intus',img:'tb/mattoon-f12-34b-intussusception-transverse.jpg',title:'Small intestine, young dog — vomiting',src:TBC('12.34B'),
  steps:[D('Plane','Transverse',['Transverse','Sagittal','Dorsal']),D('Pattern','Multiple complete concentric rings',['Multiple complete concentric rings','Single normal 5-layer ring','Pleated, bunched bowel']),D('What separates the loops','Echogenic mesenteric fat',['Echogenic mesenteric fat','Anechoic free fluid','Gas']),D('Confirm by','Seeing it in a second plane (long axis)',['Seeing it in a second plane (long axis)','Increasing gain','Measuring the renal pelvis'])],
  model:'Transverse image of the small intestine showing multiple complete concentric rings — an inner bowel loop (intussusceptum) within an outer loop (intussuscipiens), separated by echogenic mesenteric fat — consistent with an intussusception; confirm in the long axis.',
  keys:[['transverse','transverse'],['concentric rings','concentric|ring|target|layer'],['bowel within bowel','intussuscept|inner|within'],['mesenteric fat','fat|mesenter'],['intussusception','intussusception']]},
 {id:'d-hsa',img:'tb/mattoon-f10-19a-hemangiosarcoma-complex.jpg',title:'Spleen, 8-year-old German shepherd — abdominal mass',src:TBC('10.19A'),
  steps:[D('Number','Single large mass (+ small nodules elsewhere)',['Single large mass (+ small nodules elsewhere)','Diffuse lacy change','No lesion']),D('Size','~4 cm',['~4 cm','~4 mm','Whole abdomen']),D('Margin','Poorly demarcated from normal spleen',['Poorly demarcated from normal spleen','Thin, smooth capsule-like wall']),D('Echogenicity / texture','Complex: hyperechoic, hypoechoic and anechoic areas',['Complex: hyperechoic, hypoechoic and anechoic areas','Uniformly anechoic','Uniformly hyperechoic'])],
  model:'A single ~4 cm, poorly demarcated, complex splenic mass with mixed hyperechoic, hypoechoic and anechoic (cavitary) areas. Differentials: hemangiosarcoma, hematoma, other neoplasia — ultrasound cannot distinguish them; check for free fluid and liver/mesenteric nodules.',
  keys:[['single mass','single|mass'],['size ~4 cm','4 ?cm|cm'],['poorly demarcated','poor|ill[- ]?defined|irregular'],['complex/mixed','complex|mixed|heterogen|cavit'],['HSA / hematoma','hemangiosarcoma|hsa|hematoma'],['stage: fluid/liver','fluid|liver|metasta|effusion']]},
 {id:'d-sifb',img:'tb/mattoon-f12-30a-si-foreign-body.jpg',title:'Small intestine, dog — vomiting',src:TBC('12.30A'),
  steps:[D('Location','Small-intestinal lumen',['Small-intestinal lumen','Bowel wall','Mesentery']),D('Surface echogenicity','Hyperechoic curved interface',['Hyperechoic curved interface','Anechoic','Hypoechoic']),D('Artifact','Very strong acoustic shadowing',['Very strong acoustic shadowing','Acoustic enhancement','Mirror image']),D('Look for next','Dilated bowel proximal, free fluid, big mesenteric nodes',['Dilated bowel proximal, free fluid, big mesenteric nodes','Adrenal size','Renal pelvis'])],
  model:'A hyperechoic curved interface within the small-intestinal lumen casting a very strong acoustic shadow, with fluid-dilated bowel proximal to it — consistent with an obstructive foreign body; evaluate for free fluid and lymphadenopathy (peritonitis).',
  keys:[['lumen','lumen|intestin|bowel'],['hyperechoic','hyperechoic|bright'],['shadowing','shadow'],['proximal dilation','dilat|distend|proximal'],['foreign body','foreign body|fb|obstruct']]},
 {id:'d-gbe',img:'tb/mattoon-f13-4-gb-wall-edema.jpg',title:'Gallbladder, collapsed dog',src:TBC('13.4'),
  steps:[D('Structure','Gallbladder wall',['Gallbladder wall','Liver lobe','Duodenum']),D('Wall','Thickened, layered: hypoechoic with bright inner line',['Thickened, layered: hypoechoic with bright inner line','Thin, not visible','Gas with dirty shadow']),D('Contents','Small amount of anechoic bile',['Small amount of anechoic bile','Wagon-wheel sludge','Echogenic gas']),D('Top differential (acute collapse)','Anaphylaxis',['Anaphylaxis','Mucocele','Cholelithiasis'])],
  model:'The gallbladder wall is diffusely thickened and layered (hypoechoic wall with a hyperechoic inner surface — "halo"), containing a small amount of anechoic bile; a small triangle of free fluid is nearby. Differentials: anaphylaxis, right-sided CHF, hypoproteinemia, cholecystitis.',
  keys:[['wall thickened','thick'],['layered/halo','layer|halo|double'],['hypoechoic','hypoechoic'],['anechoic bile','anechoic'],['anaphylaxis','anaphyla'],['other causes','chf|heart|hypoprotein|cholecystitis']]}
];

/* ================================================================== data: report writer (advanced) */
const REPORTS=[
 {id:'r-buddy',title:'Buddy · 12-year-old ML-C Schnauzer',history:'No prior conditions. PE: TPR normal; slight discomfort on abdominal palpation; slight abdominal distention; thin coat.',
  imgs:['case/film-p04.jpg','case/film-p08.jpg','case/film-p11.jpg','case/film-p12.jpg','case/film-p13.jpg','case/film-p15.jpg'],
  model:{findings:'Liver: normal echogenicity and echotexture; normal vessel. Gallbladder: organised, string-like echogenic contents (possible early "wagon-wheel"/mucocele pattern); edge-shadowing artifact. Stomach: normal size with gas. Right kidney 7.03 cm (measurement unreliable — deep border not visible). Left adrenal 0.37/0.25 cm, right adrenal 0.45/0.37 cm — small-normal. Spleen normal (image should be re-centred). Jejunal wall 0.33 cm, normal.',
   assess:'Gallbladder with the most abnormalities in a Cushingoid-appearing dog. Recheck to make sure a mucocele is not forming; follow up the adrenal glands.'},
  keys:[['gallbladder','gallbladder'],['sludge / string-like','sludge|string|striation|organi[sz]ed'],['mucocele','mucocele|wagon'],['adrenals normal-small','adrenal'],['kidney measurement','kidney|7\\.0'],['jejunum normal','jejun|intestin'],['Cushing\'s','cushing|hyperadreno'],['follow-up / recheck','recheck|follow|monitor|repeat']],src:'Your notes on case slides 4–16'},
 {id:'r-mav',title:'Maverick · 5-year-old ML-C mixed breed (ADR, normal bloodwork)',history:'Hyporexic, intermittent lethargy. PE: normal vitals, BAR, broken toenail right front.',
  imgs:['case/film-p19.jpg','case/film-p24.jpg','case/film-p26.jpg','case/film-p29.jpg','case/film-p31.jpg','case/film-p33.jpg'],
  model:{findings:'Liver and gallbladder normal. Spleen (head, body, tail) normal with a normal hilus. Left kidney 5.71 cm, normal (images need better centring); right kidney normal with renal pelvis visible, no dilation. Ileocolic junction and jejunum normal (wall 0.43 cm). Urinary bladder: dependent echogenic material, possibly a thickened dependent wall — persists in transverse.',
   assess:'Mostly normal abdominal ultrasound. Bladder sediment ± wall thickening — change angle/compress, then urinalysis (blood/crystals).'},
  keys:[['liver/GB normal','liver|gallbladder'],['spleen normal','spleen|splenic'],['kidneys normal','kidney|renal'],['intestine normal','jejun|intestin|icj|ileocolic'],['bladder sediment','sediment|debris|echogenic material|crystal'],['bladder wall','wall'],['urinalysis','urinalysis|\\bua\\b|urine']],src:'Your notes on case slides 18–36'}
];

/* ================================================================== data: fan-through sequences + course videos */
const FRAMES=[
 {id:'f-spleen',title:'Maverick · spleen head → body → tail',frames:[['case/film-p23.jpg','Head, sagittal — start at the fixed head','Normal.'],['case/film-p25.jpg','Head, transverse','Normal.'],['case/film-p21.jpg','Body, sagittal — round vessel; a transverse intestinal loop below','Normal spleen, blood vessel.'],['case/film-p24.jpg','Body, transverse — the curved anechoic band','Splenic hilus.'],['case/film-p22.jpg','Tail, transverse — follow the mobile tail until it ends','Appropriate centring and depth.']],
  q:{q:'In which frame is the splenic hilus best seen?',a:'Frame 4',o:['Frame 1','Frame 2','Frame 3','Frame 4','Frame 5'],ex:'Body, transverse: the curved anechoic band is the hilus vessels.'}},
 {id:'f-liver',title:'Buddy · liver cranial → mid → caudal, then the gallbladder',frames:[['case/film-p04.jpg','Liver, transverse cranial','Gallbladder with edge shadowing; liver normal.'],['case/film-p05.jpg','Liver, transverse mid','Normal vessel; stomach with gas appears on the right.'],['case/film-p06.jpg','Liver, sagittal right lateral caudal','Liver.'],['case/film-p07.jpg','Gallbladder','Abnormal, string-like figures.'],['case/film-p08.jpg','Gallbladder (liver sagittal right lateral cranial)','"String-like = bad" — mucocele concern.']],
  q:{q:'In which frame does the stomach come into view?',a:'Frame 2',o:['Frame 1','Frame 2','Frame 3','Frame 4','Frame 5'],ex:'Liver transverse mid: "content: stomach, gas in stomach."'}},
 {id:'f-kidney',title:'Maverick · kidneys',frames:[['case/film-p26.jpg','Left kidney, sagittal (5.71 cm)','OK size; needs better centring.'],['case/film-p27.jpg','Left kidney, transverse','Normal; with hydronephrosis the pelvis would be dilated.'],['case/film-p28.jpg','Kidney','Needs to be centred better.'],['case/film-p29.jpg','Right kidney, transverse','Spleen superficial, "hamburger" intestine, renal pelvis.']],
  q:{q:'Which frame most needs re-centring?',a:'Frame 3',o:['Frame 1','Frame 2','Frame 3','Frame 4'],ex:'Your note: "kidney — needs to be centered better."'}},
 {id:'f-bladder',title:'Maverick · bladder sagittal → transverse → sublumbar',frames:[['case/film-p33.jpg','Bladder, sagittal','Colon beside it; dependent echoes — sediment? thick wall?'],['case/film-p34.jpg','Bladder, transverse','Better view.'],['case/film-p35.jpg','Sublumbar region, transverse','Still there → urinalysis for blood/crystals.']],
  q:{q:'The dependent bladder echoes are still there in a second plane. Next step?',a:'Compress/change angle, then urinalysis',o:['Compress/change angle, then urinalysis','Call it slice-thickness artifact','Cystotomy','Ignore'],ex:'Artifacts disappear; real sediment stays and snow-globes.'}}
];
const ESAOTE=[['Ultrasound of liver and biliary tree in dog and cat','Tiziana Liuti · matches lesson 6'],['The critical role of Doppler in liver ultrasound','Gigliola Spattini · lesson 6'],['Abdominal ultrasound in emerging GI diseases in dogs and cats','Alessia Diana · lesson 9'],['Usefulness of abdominal POCUS in the emergency room','Laura Cole'],['POCUS of the pleural space: pneumothorax & pleural effusion','Soren Boysen · lesson 11 thorax'],['Point-of-care lung ultrasound in cats and dogs','Andrea Armenise · comet tails/B-lines'],['Interventional ultrasound in dog and cat','Tiziana Liuti · guided aspirates'],['Equine tendon and ligament lesions','Giorgio Corraretti · lesson 10'],['Calcaneal tendon injury in dogs','Kara Amstutz']];
const VIDEOS=[['Knobology: depth & gain','THuxl5GLT5o'],['When to adjust settings','u5xM1D0KrkE'],['Taking measurements','gLmqPyi8nJU'],['Scanning the liver','QgqBEzp0H_Y'],['Scanning the spleen','OIoVsQ7VKJ4'],['Kidney (scan in dorsal)','-7n8nCaysh0'],['Urinary bladder','f3Ge3OkRx94'],['Cystocentesis','-X_WsAlfTvc']];

/* ================================================================== pages */
function home(){
 const st=store();
 const tile=(a,icon,t,d,level)=>'<button type="button" data-vpqust="'+a+'" style="display:block;text-align:left;width:100%;padding:11px 12px;background:#fff;border:1px solid #d8dfea;border-radius:12px;min-height:84px"><b style="color:#344f78">'+icon+' '+t+'</b>'+(level?' <span style="font-size:10px;font-weight:800;background:'+(level==='Beginner'?'#e3f6e8;color:#1d5e36':'#fde8ef;color:#a3345f')+';border-radius:5px;padding:1px 6px">'+level+'</span>':'')+'<small style="display:block;color:#68788a;margin-top:4px">'+d+'</small></button>';
 const g=(...t)=>'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:8px">'+t.join('')+'</div>';
 shell('🛠️ Ultrasound tools',nav()+
  box('🗣️ Describe it — the ultrasound "Roentgen signs"',g(
   tile('desc-beg','🟢','Describe it · multiple choice','One descriptor at a time (location, number, margin, echogenicity, texture, artifact) → builds the sentence.','Beginner'),
   tile('desc-adv','🔴','Describe it · write it','Type the whole description; keyword check + model answer.','Advanced'),
   tile('report','📝','Report writer','Findings + assessment for Buddy and Maverick, checked against your notes.','Advanced'),
   tile('signs','📋','The checklist','The 9 things every ultrasound description covers.',''))+'<p style="margin:8px 0 0;font-size:12px;color:#53647c">Exam questions from your quiz can slot into these levels once you upload them.</p>','linear-gradient(120deg,#e9f7ff,#f4eaff)','#d6e3ef')+
  box('🎯 Look & scan',g(
   tile('spot','🎯','Spot it','Tap the abnormality — checked automatically — then name it. Normal images mixed in. Best: '+(st.spotBest||0)+'/10',''),
   tile('fan','🎞️','Fan through an organ','Side-scroll frame by frame through the class-case organs + the scanning videos from your handout.',''),
   tile('probe','🧭','Probe marker trainer','Where is the marker? Which plane? What is on the left of the screen?',''),
   tile('knobs','🎛️','Knobs simulator','Fix gain, near/far TGC, depth and focus on a real image.','')),'#fff'));
}
function signs(){shell('📋 The ultrasound description checklist',nav()+box('Say it in this order','<ol style="margin:4px 0;padding-left:20px">'+SIGNS.map(([i,t])=>'<li style="margin:4px 0">'+i+' '+t+'</li>').join('')+'</ol>','linear-gradient(120deg,#e9f7ff,#f4eaff)')+
 box('Radiograph Roentgen signs → ultrasound version','<table style="width:100%;border-collapse:collapse;font-size:12.5px">'+[['Radiograph','Ultrasound'],['Number','Number & distribution'],['Size','Size (measure; compare)'],['Shape','Shape'],['Margination','Margin (smooth/irregular, well/ill-defined)'],['Opacity','<b>Echogenicity</b> (relative!) + echotexture'],['Location','Location / organ / layer'],['—','Artifacts, Doppler flow, mobility, compressibility']].map((r,i)=>'<tr>'+r.map(c=>'<'+(i?'td':'th')+' style="text-align:left;border-top:1px solid #ece7f4;padding:5px 6px">'+c+'</'+(i?'td':'th')+'>').join('')+'</tr>').join('')+'</table>')+
 box('Model sentence','"A <b>single</b>, <b>2-cm</b>, <b>round</b>, <b>well-defined</b>, <b>hypoechoic</b>, <b>homogeneous</b> nodule in the <b>splenic body</b> without acoustic shadowing; <b>no</b> Doppler flow." Then the interpretation and differentials.')+
 box('OSCE reminders (lab handout)','Say "anechoic," not "black." Always say what you compare echogenicity to. Say the probe-marker orientation out loud.'))}

/* ---------- spot it */
let SP=null;
function spotStart(){SP={list:shuffle(SPOT.filter(x=>!x.normal)).slice(0,7).concat(shuffle(SPOT.filter(x=>x.normal)).slice(0,3)),at:0,score:0,mark:null,checked:false,name:null};SP.list=shuffle(SP.list);spotRender()}
function spotRender(){const it=SP.list[SP.at],n=SP.list.length;
 if(SP.at>=n){save(s=>{s.spotBest=Math.max(s.spotBest||0,SP.score)});return shell('🎯 Spot it',nav()+box('🏁 '+SP.score+' / '+n,'<p>Each image scores 1 if you found it (or correctly called it normal) and named it.</p>'+row(btn('spot','↺ New round',1)),'#eefaf3','#c7e7d4'))}
 const m=SP.mark,b=it.box;
 const overlay=(SP.checked&&b?'<div style="position:absolute;left:'+b[0]*100+'%;top:'+b[1]*100+'%;width:'+(b[2]-b[0])*100+'%;height:'+(b[3]-b[1])*100+'%;border:3px solid #2e9a57;border-radius:12px;box-shadow:0 0 0 2px #fff8"></div>':'')+(m?'<div style="position:absolute;left:calc('+m[0]*100+'% - 11px);top:calc('+m[1]*100+'% - 11px);width:22px;height:22px;border-radius:50%;border:3px solid #ff3d7f;background:#ff3d7f55"></div>':'');
 let res='';
 if(SP.checked){const hit=it.normal?SP.mark==='normal':(m&&m!=='normal'&&m[0]>=b[0]&&m[0]<=b[2]&&m[1]>=b[1]&&m[1]<=b[3]);
  res='<p style="margin:6px 0;font-weight:800;color:'+(hit?'#1d5e36':'#8a4a0c')+'">'+(it.normal?(hit?'✓ Right — this one is normal.':'This one is normal.'):(hit?'✓ You found it.':(m==='normal'?'Not normal — the green box shows it.':'Close, but the abnormality is in the green box.')))+'</p>';
  const opts=order(it.id,[it.name,...order(it.id+'d',SPOT.filter(x=>x.name!==it.name).map(x=>x.name)).slice(0,3)]);
  res+='<b>Name it:</b>'+opts.map((x,i)=>optBtn(i,x,SP.name===null?'':x===it.name?'g':opts[SP.name]===x?'o':'dim','data-vpqust-name')).join('');
  if(SP.name!==null)res+='<p style="margin:6px 0 0;font-size:12.5px">'+E(it.why)+'</p><p style="margin:2px 0 0;font-size:11px;color:#6b7a90">Source: '+E(it.src)+'</p>'+row(btn('spnext',SP.at<n-1?'Next image ›':'See my score ›',1));
 }
 shell('🎯 Spot it · '+(SP.at+1)+' of '+n,nav()+'<p style="margin:0 0 6px;font-size:12.5px;color:'+(SP.hint&&!SP.mark?'#a33a2a;font-weight:800':'#53647c')+'">'+(SP.checked?'':'Tap where the abnormality is, then press Check — or call it normal.')+'</p>'+
  '<div data-vpqust-tap="1" style="position:relative;cursor:crosshair;max-width:640px;margin:auto">'+img(it.img,'spot image')+overlay+'</div>'+
  (SP.checked?res:row(btn('spnormal','✅ Nothing abnormal'),btn('spcheck','Check my mark',1))))}

/* ---------- describe it */
let DS=null;
function descList(adv){shell('🗣️ Describe it · '+(adv?'Advanced (write it)':'Beginner (multiple choice)'),nav()+box('',(adv?'Write a full description in your own words, then compare.':'Pick each descriptor; the sentence builds as you go.')+'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:8px;margin-top:8px">'+DESC.map((d,i)=>'<button type="button" data-vpqust="'+(adv?'dadv-':'dbeg-')+i+'" style="text-align:left;padding:6px;background:#fff;border:1px solid #d8dfea;border-radius:10px">'+img(d.img,'',';max-height:120px;object-fit:cover')+'<small style="display:block;margin-top:4px;color:#344f78;font-weight:700">'+E(d.title)+(store()['d-'+d.id]?' ✓':'')+'</small></button>').join('')+'</div>'))}
function dbeg(i){DS={i,k:0,ch:[]};dbegRender()}
function dbegRender(){const d=DESC[DS.i],k=DS.k,done=k>=d.steps.length;
 const built=d.steps.map((s,j)=>DS.ch[j]===undefined?'<span style="color:#9aa5b8">['+E(s.f.toLowerCase())+']</span>':'<b style="color:'+(order(d.id+j,s.o)[DS.ch[j]]===s.a?'#1d5e36':'#8a4a0c')+'">'+E(s.a)+'</b>').join(' · ');
 let q='';
 for(let j=0;j<=Math.min(k,d.steps.length-1);j++){const s=d.steps[j],o=order(d.id+j,s.o),ch=DS.ch[j];
  q+='<div style="border:1px solid #dacfe8;border-radius:12px;padding:8px 11px;margin:0 0 8px;background:'+(ch===undefined?'#f7f1fd':'#fff')+'"><b>'+(j+1)+'. '+E(s.f)+'</b>'+o.map((x,i)=>optBtn(i,x,ch===undefined?'':x===s.a?'g':i===ch?'o':'dim','data-vpqust-dq')).join('')+'</div>'}
 shell('🟢 Describe it · '+E(d.title),nav(btn('desc-beg','‹ All images'))+'<div style="max-width:560px;margin:auto">'+img(d.img)+'</div><p style="font-size:11px;color:#6b7a90;margin:3px 0 8px">'+E(d.src)+'</p>'+
  box('Your sentence so far',built,'#f4f8ff','#dbe2f0')+(done?box('✅ Model description',E(d.model)+row(btn('dadv-'+DS.i,'Try writing it (advanced) ›',1)),'#eefaf3','#c7e7d4'):q))}
let DA=null;
function dadv(i){DA={i,text:'',checked:false};dadvRender()}
function dadvRender(){const d=DESC[DA.i];
 let res='';
 if(DA.checked){const t=DA.text.toLowerCase();const got=d.keys.map(([lab,re])=>[lab,new RegExp(re,'i').test(t)]);const n=got.filter(x=>x[1]).length;
  res=box('Keyword check · '+n+' / '+got.length,'<ul style="margin:4px 0;padding-left:18px">'+got.map(([l,ok])=>'<li style="color:'+(ok?'#1d5e36':'#8a4a0c')+'">'+(ok?'✓ ':'✗ ')+E(l)+'</li>').join('')+'</ul><p style="margin:6px 0 0"><b>Model:</b> '+E(d.model)+'</p><p style="font-size:11px;color:#6b7a90;margin:4px 0 0">The keyword check is a guide, not a grade — synonyms you used may not be recognised.</p>','#eefaf3','#c7e7d4');
  if(!DA.saved){DA.saved=1;save(s=>{s['d-'+d.id]=1});award('desc-'+d.id,n>=Math.ceil(got.length*.7))}}
 shell('🔴 Describe it · '+E(d.title),nav(btn('desc-adv','‹ All images'))+'<div style="max-width:560px;margin:auto">'+img(d.img)+'</div><p style="font-size:11px;color:#6b7a90;margin:3px 0 8px">'+E(d.src)+'</p>'+
  '<p style="margin:0 0 4px;font-size:12px;color:#53647c">Cover: location · number · size · shape/margin · echogenicity (relative) · echotexture · architecture · artifacts · interpretation.</p>'+
  '<textarea id="vpqust-text" rows="5" style="width:100%;border:2px solid #cddfec;border-radius:10px;padding:9px;font:inherit">'+E(DA.text)+'</textarea>'+row(btn('dcheck','Compare with the model',1))+res)}

/* ---------- report writer */
let RP=null;
function reportList(){shell('📝 Report writer (advanced)',nav()+box('Four parts (lab handout)','1. Signalment / history · 2. Technique · 3. Findings (organ by organ, with echogenicity words) · 4. Assessment')+REPORTS.map((r,i)=>btn('rep-'+i,r.title)).join(' '))}
function report(i){RP={i,f:'',a:'',checked:false};reportRender()}
function reportRender(){const r=REPORTS[RP.i];
 let res='';
 if(RP.checked){const t=(RP.f+' '+RP.a).toLowerCase();const got=r.keys.map(([l,re])=>[l,new RegExp(re,'i').test(t)]);const n=got.filter(x=>x[1]).length;
  res=box('Checklist · '+n+' / '+got.length,'<ul style="margin:4px 0;padding-left:18px">'+got.map(([l,ok])=>'<li style="color:'+(ok?'#1d5e36':'#8a4a0c')+'">'+(ok?'✓ ':'✗ ')+E(l)+'</li>').join('')+'</ul><p style="margin:6px 0 0"><b>Model findings:</b> '+E(r.model.findings)+'</p><p style="margin:4px 0 0"><b>Model assessment:</b> '+E(r.model.assess)+'</p><p style="font-size:11px;color:#6b7a90;margin:4px 0 0">Model built from '+E(r.src)+'.</p>','#eefaf3','#c7e7d4');
  if(!RP.saved){RP.saved=1;award('report-'+r.id,n>=Math.ceil(got.length*.7))}}
 shell('📝 '+E(r.title),nav(btn('report','‹ Reports'))+box('🏥 History',E(r.history),'#f4f8ff','#dbe2f0')+
  '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:6px">'+r.imgs.map(u=>'<a href="'+E(U(u))+'" target="_blank" rel="noopener">'+img(u)+'</a>').join('')+'</div>'+
  '<p style="margin:10px 0 2px;font-weight:800">Technique</p><p style="margin:0;font-size:12.5px;color:#53647c">Abdominal ultrasound, dorsal recumbency, curvilinear probe; sagittal and transverse images of each organ.</p>'+
  '<p style="margin:10px 0 2px;font-weight:800">Findings</p><textarea id="vpqust-f" rows="5" style="width:100%;border:2px solid #cddfec;border-radius:10px;padding:9px;font:inherit">'+E(RP.f)+'</textarea>'+
  '<p style="margin:10px 0 2px;font-weight:800">Assessment</p><textarea id="vpqust-a" rows="3" style="width:100%;border:2px solid #cddfec;border-radius:10px;padding:9px;font:inherit">'+E(RP.a)+'</textarea>'+row(btn('rcheck','Compare with the model',1))+res)}

/* ---------- fan through */
let FN=null;
function fanList(){const vids=(store().myVideos||[]);
 shell('🎞️ Fan through an organ',nav()+box('Class-case sequences','<p style="margin:0 0 6px;font-size:12.5px;color:#53647c">Drag the slider to move through the organ, like sliding/fanning the probe.</p>'+FRAMES.map((f,i)=>btn('fan-'+i,f.title)).join(' '))+
  box('🎥 Scanning videos from your Ultrasound Basics handout','<p style="margin:0 0 6px;font-size:12px;color:#53647c">Real-time scans (the handout notes some are from human medicine). They open as embedded YouTube players.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:6px">'+VIDEOS.map(([t,id],i)=>btn('vid-'+i,'▶ '+E(t))).join('')+'</div><div id="vpqust-vid"></div>')+
  box('📺 More video libraries','<p style="margin:0 0 6px;font-size:12px;color:#53647c">Outside resources — they play or open from their own sites.</p>'+btn('clarius','▶ Clarius Ultrasound for Vet (YouTube playlist, 98 videos)')+'<div id="vpqust-cl"></div>'+
   '<p style="margin:10px 0 4px;font-weight:800;font-size:12.5px">Esaote Vet e-Academy webinars <span style="font-weight:500;color:#6b7a90">(free; sign-in required on their site)</span></p><ul style="margin:0;padding-left:18px;font-size:12.5px">'+ESAOTE.map(([t,w])=>'<li style="margin:3px 0">'+E(t)+' <span style="color:#6b7a90">— '+E(w)+'</span></li>').join('')+'</ul><a href="https://www.esaotevet.com/en-US/veterinary-imaging-education/vet-e-academy/past-ultrasound-webinars/" target="_blank" rel="noopener" style="font-size:12.5px;font-weight:800">Open the Esaote webinar page ↗</a>','#fff')+
  box('🔗 Your video links','<p style="margin:0 0 6px;font-size:12px;color:#53647c">Paste a link to a scan you liked (YouTube, Instagram, etc.). It\'s saved on this device and opens on its own site — videos aren\'t copied into the game.</p><div style="display:flex;gap:6px;flex-wrap:wrap"><input id="vpqust-url" placeholder="https://…" style="flex:2;min-width:180px;border:2px solid #cddfec;border-radius:10px;padding:8px"><input id="vpqust-lab" placeholder="What it shows (e.g., GB mucocele)" style="flex:2;min-width:160px;border:2px solid #cddfec;border-radius:10px;padding:8px">'+btn('addvid','Add',1)+'</div>'+
   (vids.length?'<ul style="margin:8px 0 0;padding-left:18px">'+vids.map((v,i)=>'<li style="margin:4px 0"><a href="'+E(v.url)+'" target="_blank" rel="noopener">'+E(v.label||v.url)+'</a> <button type="button" data-vpqust="delvid-'+i+'" style="padding:1px 7px;font-size:11px">✕</button></li>').join('')+'</ul>':''),'#fff'))}
function fan(i){FN={i,at:0,ans:null};fanRender()}
function fanCap(){const f=FRAMES[FN.i],fr=f.frames[FN.at];return box('Frame '+(FN.at+1)+' of '+f.frames.length+' · '+E(fr[1]),'<span style="font-size:12.5px">Your notes: '+E(fr[2])+'</span>','#f4f8ff','#dbe2f0')}
function fanRender(){const f=FRAMES[FN.i],fr=f.frames[FN.at],n=f.frames.length,q=f.q,o=q.o;
 shell('🎞️ '+E(f.title),nav(btn('fan','‹ Sequences'))+'<div style="max-width:620px;margin:auto"><img id="vpqust-fimg" src="'+E(U(fr[0]))+'" alt="frame" style="display:block;width:100%;border-radius:10px;background:#111"></div>'+
  '<input type="range" data-vpqust-range="1" min="0" max="'+(n-1)+'" value="'+FN.at+'" style="width:100%;margin:10px 0 2px">'+
  '<div style="display:flex;justify-content:space-between;font-size:11px;color:#6b7a90">'+f.frames.map((x,j)=>'<span>'+(j+1)+'</span>').join('')+'</div>'+
  '<div id="vpqust-fcap">'+fanCap()+'</div>'+
  box('❓ '+E(q.q),o.map((x,i)=>optBtn(i,x,FN.ans===null?'':x===q.a?'g':i===FN.ans?'o':'dim','data-vpqust-fq')).join('')+(FN.ans!==null?'<p style="margin:6px 0 0;font-size:12.5px">'+E(q.ex)+'</p>':''),'#f7f1fd','#dacfe8'))}

/* ---------- probe marker trainer */
let PB=null;
const PLACES=[['liver','just caudal to the xiphoid (cranial midline)',150,110],['spleen','left cranial abdomen',190,70],['left kidney','left mid-abdomen, dorsally',250,70],['right kidney','right cranial-mid abdomen',230,150],['bladder','caudal midline',345,110]];
function probeNew(){const plane=Math.random()<.5?'sagittal':'transverse';const dir=plane==='sagittal'?(Math.random()<.75?'cranial':'caudal'):(Math.random()<.75?'toward':'away');const pl=PLACES[Math.floor(Math.random()*PLACES.length)];
 const left=plane==='sagittal'?(dir==='cranial'?'Cranial':'Caudal'):(dir==='toward'?'Patient\'s right':'Patient\'s left');
 const std=(plane==='sagittal'&&dir==='cranial')||(plane==='transverse'&&dir==='toward');
 PB={plane,dir,pl,left,std,k:0,ch:[],qs:[{q:'Which plane is this?',a:plane==='sagittal'?'Sagittal':'Transverse',o:['Sagittal','Transverse']},{q:'What will be on the LEFT of the screen?',a:left,o:['Cranial','Caudal','Patient\'s right','Patient\'s left']},{q:'Is this the standard marker position?',a:std?'Yes — standard':'No — flip the probe',o:['Yes — standard','No — flip the probe']},{q:'Which organ is under the probe?',a:pl[0][0].toUpperCase()+pl[0].slice(1),o:['Liver','Spleen','Left kidney','Right kidney','Bladder']}]};probeRender()}
function probeSvg(){const {plane,dir,pl}=PB,x=pl[2],y=pl[3];const horiz=plane==='sagittal';const w=horiz?54:16,h=horiz?16:54;
 let mx,my;if(horiz){my=y;mx=dir==='cranial'?x-w/2+6:x+w/2-6}else{mx=x;my=dir==='toward'?y+h/2-6:y-h/2+6}
 return '<svg viewBox="0 0 460 250" style="width:100%;max-width:560px;display:block;margin:auto;background:#f4f8ff;border-radius:12px" role="img" aria-label="Dog in dorsal recumbency with probe">'+
  '<ellipse cx="250" cy="110" rx="150" ry="62" fill="#f3dcc2" stroke="#b58b64" stroke-width="3"/><circle cx="78" cy="110" r="36" fill="#f3dcc2" stroke="#b58b64" stroke-width="3"/><text x="62" y="114" font-size="13" fill="#7a5a3a">Head</text>'+
  '<line x1="400" y1="110" x2="440" y2="100" stroke="#b58b64" stroke-width="5" stroke-linecap="round"/><text x="395" y="190" font-size="11" fill="#7a5a3a">Tail</text>'+
  '<text x="248" y="40" font-size="11" fill="#5d6d84" text-anchor="middle">Patient\'s LEFT side (away from you)</text><text x="248" y="186" font-size="11" fill="#5d6d84" text-anchor="middle">Patient\'s RIGHT side (toward you)</text>'+
  '<text x="230" y="238" font-size="13" font-weight="700" fill="#3b4b71" text-anchor="middle">🧑‍⚕️ You (right-handed sonographer) — dog in dorsal recumbency</text>'+
  '<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="5" fill="#3b4b71"/><circle cx="'+mx+'" cy="'+my+'" r="5" fill="#ffd23f" stroke="#fff" stroke-width="1.5"/>'+
  '</svg><p style="text-align:center;font-size:11.5px;color:#6b7a90;margin:4px 0">Dark bar = probe footprint · yellow dot = probe marker</p>'}
function probeRender(){const qs=PB.qs;let h='';
 for(let j=0;j<=Math.min(PB.k,qs.length-1);j++){const q=qs[j],o=q.o,ch=PB.ch[j];h+='<div style="border:1px solid #dacfe8;border-radius:12px;padding:8px 11px;margin:0 0 8px;background:'+(ch===undefined?'#f7f1fd':'#fff')+'"><b>'+(j+1)+'. '+E(q.q)+'</b>'+o.map((x,i)=>optBtn(i,x,ch===undefined?'':x===q.a?'g':i===ch?'o':'dim','data-vpqust-pq')).join('')+'</div>'}
 const done=PB.k>=qs.length;
 shell('🧭 Probe marker trainer',nav()+probeSvg()+h+(done?box('Why','Sagittal: marker <b>cranial</b> → cranial on the screen\'s left. Transverse: marker <b>toward you</b> → the patient\'s right on the screen\'s left (the dog\'s right side faces you). The probe is over the '+E(PB.pl[0])+' ('+E(PB.pl[1])+').'+row(btn('probe','Next probe ›',1)),'#eefaf3','#c7e7d4'):''))}

/* ---------- knobs simulator */
const KIMG=[{img:'case/film-p10.jpg',label:'Left kidney, sagittal',focus:.55},{img:'case/film-p19.jpg',label:'Liver & gallbladder, transverse',focus:.45},{img:'case/film-p21.jpg',label:'Spleen body, sagittal',focus:.45}];
let KN=null;
function knobsNew(){const k=KIMG[Math.floor(Math.random()*KIMG.length)];const r=(a,b)=>Math.round((a+Math.random()*(b-a))*100)/100;const bad=()=>Math.random()<.5?r(-1,-.45):r(.45,1);
 KN={k,gain:r(.25,.45)*(Math.random()<.5?1:-1),near:bad()*.7,far:bad()*.7,depth:Math.random()<.5?r(.55,.75):r(1.35,1.6),focus:Math.random()<.5?r(.08,.22):r(.82,.95),checked:false};knobsRender()}
function knobsView(){const K=KN,br=1+K.gain;const ov=v=>v<0?'rgba(0,0,0,'+(-v*.85)+')':'rgba(255,255,255,'+(v*.55)+')';
 const blur=Math.abs(K.focus-K.k.focus)*5;
 return '<div style="position:relative;max-width:560px;margin:auto;background:#000;border-radius:10px;overflow:hidden;aspect-ratio:12/7"><img src="'+E(U(K.k.img))+'" alt="'+E(K.k.label)+'" style="position:absolute;left:50%;top:0;width:100%;transform-origin:50% 0;transform:translateX(-50%) scale('+K.depth+');filter:brightness('+br+') blur('+blur.toFixed(1)+'px)"><div style="position:absolute;inset:0;background:linear-gradient('+ov(K.near)+' 0%,rgba(0,0,0,0) 50%,'+ov(K.far)+' 100%)"></div>'+
  '<div style="position:absolute;right:6px;top:'+(K.focus*100)+'%;transform:translateY(-50%);color:#ffd23f;font-weight:900">◀ focus</div></div>'}
function knobsRender(){const K=KN;const sl=(id,label,min,max,step,v,hint)=>'<label style="display:block;margin:6px 0;font-size:12.5px;font-weight:700">'+label+' <small style="color:#6b7a90;font-weight:500">'+hint+'</small><input type="range" data-vpqust-knob="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'" style="width:100%"></label>';
 let res='';
 if(K.checked){const tests=[['Gain',Math.abs(K.gain)<=.15,K.gain<0?'too dark — increase gain':'too bright — decrease gain'],['Near TGC',Math.abs(K.near)<=.15,K.near<0?'near field too dark':'near field too bright'],['Far TGC',Math.abs(K.far)<=.15,K.far<0?'far field too dark (deep tissue attenuates — add far gain)':'far field too bright'],['Depth',Math.abs(K.depth-1)<=.1,K.depth<1?'too deep — organ small at the top; decrease depth':'too shallow — organ cut off; increase depth'],['Focus',Math.abs(K.focus-K.k.focus)<=.1,'put the focus in the centre of the organ']];
  const n=tests.filter(t=>t[1]).length;res=box(n===5?'🎉 Diagnostic image!':'Check · '+n+' / 5','<ul style="margin:4px 0;padding-left:18px">'+tests.map(([l,ok,tip])=>'<li style="color:'+(ok?'#1d5e36':'#8a4a0c')+'">'+(ok?'✓ ':'✗ ')+l+(ok?'':' — '+tip)+'</li>').join('')+'</ul>'+row(btn('kcheck','Check again'),btn('knobs','New image ›',1)),n===5?'#eefaf3':'#fff8ef',n===5?'#c7e7d4':'#f1dcc0');
  if(n===5&&!K.saved){K.saved=1;award('knobs-'+K.k.img,true)}}
 shell('🎛️ Knobs simulator · '+E(K.k.label),nav()+'<p style="margin:0 0 6px;font-size:12.5px;color:#53647c">Make this image diagnostic: even brightness top to bottom, organ filling the screen, focus in the middle of the organ.</p><div data-vpqust-kview="1">'+knobsView()+'</div>'+
  sl('gain','Gain','-1','1','0.05',K.gain,'(overall brightness)')+sl('near','Near TGC','-1','1','0.05',K.near,'(superficial brightness)')+sl('far','Far TGC','-1','1','0.05',K.far,'(deep brightness)')+sl('depth','Depth','0.5','1.7','0.05',2.2-K.depth,'(drag right = deeper)')+sl('focus','Focus position','0.05','0.95','0.01',K.focus,'(top → bottom)')+
  row(btn('kcheck','Check my image',1))+res)}

/* ================================================================== events */
function open(o){back=o||back;home()}
function init(ctx){api=ctx;if(!api?.body)return;
 api.body.addEventListener('input',ev=>{const r=ev.target.closest('[data-vpqust-range],[data-vpqust-knob]');if(!r||!api.body.contains(r))return;
  if(r.hasAttribute('data-vpqust-range')){FN.at=+r.value;const f=FRAMES[FN.i],im=api.body.querySelector('#vpqust-fimg'),cap=api.body.querySelector('#vpqust-fcap');if(im)im.src=U(f.frames[FN.at][0]);if(cap)cap.innerHTML=fanCap();return}
  const id=r.getAttribute('data-vpqust-knob'),v=+r.value;if(id==='depth')KN.depth=2.2-v;else KN[id]=v;const view=api.body.querySelector('[data-vpqust-kview]');if(view)view.innerHTML=knobsView()});
 api.body.addEventListener('click',ev=>{
  const tap=ev.target.closest('[data-vpqust-tap]');if(tap&&SP&&!SP.checked&&api.body.contains(tap)){const r=tap.getBoundingClientRect();SP.mark=[(ev.clientX-r.left)/r.width,(ev.clientY-r.top)/r.height];return spotRender()}
  const b=ev.target.closest('[data-vpqust],[data-vpqust-name],[data-vpqust-dq],[data-vpqust-fq],[data-vpqust-pq]');if(!b||!api.body.contains(b))return;
  if(b.hasAttribute('data-vpqust-name')){if(SP.name!==null)return;const it=SP.list[SP.at],i=+b.getAttribute('data-vpqust-name');SP.name=i;const opts=order(it.id,[it.name,...order(it.id+'d',SPOT.filter(x=>x.name!==it.name).map(x=>x.name)).slice(0,3)]);const found=it.normal?SP.mark==='normal':(Array.isArray(SP.mark)&&SP.mark[0]>=it.box[0]&&SP.mark[0]<=it.box[2]&&SP.mark[1]>=it.box[1]&&SP.mark[1]<=it.box[3]);const ok=found&&opts[i]===it.name;if(ok)SP.score++;award('spot-'+it.id,ok);return spotRender()}
  if(b.hasAttribute('data-vpqust-dq')){const d=DESC[DS.i],k=DS.k;if(DS.ch[k]!==undefined)return;const i=+b.getAttribute('data-vpqust-dq');DS.ch[k]=i;award('dbeg-'+d.id+'-'+k,order(d.id+k,d.steps[k].o)[i]===d.steps[k].a);DS.k++;if(DS.k>=d.steps.length)save(s=>{s['d-'+d.id]=1});return dbegRender()}
  if(b.hasAttribute('data-vpqust-fq')){if(FN.ans!==null)return;FN.ans=+b.getAttribute('data-vpqust-fq');const f=FRAMES[FN.i];award('fan-'+f.id,f.q.o[FN.ans]===f.q.a);return fanRender()}
  if(b.hasAttribute('data-vpqust-pq')){const k=PB.k;if(PB.ch[k]!==undefined)return;const i=+b.getAttribute('data-vpqust-pq');PB.ch[k]=i;award('probe-'+PB.plane+PB.dir+k,PB.qs[k].o[i]===PB.qs[k].a);PB.k++;return probeRender()}
  const a=b.getAttribute('data-vpqust');
  if(a==='home')return home();
  if(a==='unit'){if(back?.onBack)return back.onBack();return window.VPQ_ULTRASOUND_UNIT?.open?.()}
  if(a==='signs')return signs();
  if(a==='spot')return spotStart();
  if(a==='spnormal'){SP.mark='normal';SP.checked=true;return spotRender()}
  if(a==='spcheck'){if(!SP.mark){SP.hint=1;return spotRender()}SP.checked=true;return spotRender()}
  if(a==='spnext'){SP.at++;SP.mark=null;SP.checked=false;SP.name=null;SP.hint=0;return spotRender()}
  if(a==='desc-beg')return descList(false);
  if(a==='desc-adv')return descList(true);
  if(a.startsWith('dbeg-'))return dbeg(+a.slice(5));
  if(a.startsWith('dadv-'))return dadv(+a.slice(5));
  if(a==='dcheck'){DA.text=api.body.querySelector('#vpqust-text')?.value||'';DA.checked=true;return dadvRender()}
  if(a==='report')return reportList();
  if(a.startsWith('rep-'))return report(+a.slice(4));
  if(a==='rcheck'){RP.f=api.body.querySelector('#vpqust-f')?.value||'';RP.a=api.body.querySelector('#vpqust-a')?.value||'';RP.checked=true;return reportRender()}
  if(a==='fan')return fanList();
  if(a.startsWith('fan-'))return fan(+a.slice(4));
  if(a.startsWith('vid-')){const v=VIDEOS[+a.slice(4)],el=api.body.querySelector('#vpqust-vid');if(el)el.innerHTML='<div style="margin-top:8px"><b style="font-size:12.5px">'+E(v[0])+'</b><div style="position:relative;padding-top:56.25%;margin-top:4px"><iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(v[1])+'" title="'+E(v[0])+'" allow="encrypted-media; picture-in-picture" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:10px"></iframe></div><a href="https://www.youtube.com/watch?v='+encodeURIComponent(v[1])+'" target="_blank" rel="noopener" style="font-size:11.5px">Open on YouTube</a></div>';return}
  if(a==='clarius'){const el=api.body.querySelector('#vpqust-cl');if(el)el.innerHTML='<div style="position:relative;padding-top:56.25%;margin-top:6px"><iframe src="https://www.youtube-nocookie.com/embed/videoseries?list=PLw8jNODgkCBIA6GZx89HOiyKu5tuUnBba" title="Clarius Ultrasound for Vet playlist" allow="encrypted-media; picture-in-picture" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:10px"></iframe></div><a href="https://www.youtube.com/playlist?list=PLw8jNODgkCBIA6GZx89HOiyKu5tuUnBba" target="_blank" rel="noopener" style="font-size:11.5px">Open the playlist on YouTube (use the list icon to pick a video)</a>';return}
  if(a==='addvid'){const url=(api.body.querySelector('#vpqust-url')?.value||'').trim(),label=(api.body.querySelector('#vpqust-lab')?.value||'').trim();if(!/^https?:\/\//i.test(url))return;save(s=>{s.myVideos=(s.myVideos||[]).concat([{url,label}]).slice(-40)});return fanList()}
  if(a.startsWith('delvid-')){const i=+a.slice(7);save(s=>{s.myVideos=(s.myVideos||[]).filter((x,j)=>j!==i)});return fanList()}
  if(a==='probe')return probeNew();
  if(a==='knobs')return knobsNew();
  if(a==='kcheck'){KN.checked=true;return knobsRender()}
 });
}
window.VPQ_ULTRASOUND_TOOLS=Object.freeze({init,open,home:open,audit:()=>({SPOT,DESC,REPORTS,FRAMES})});
})();
