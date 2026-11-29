/* Clin Path "Identify It" Lab — look at the microscope photo, name it, then say what it means.
 * Banks: urine sediment (cells & organisms, casts, crystals). Blood cell banks (RBC, WBC, platelets) plug into the same engine.
 * Photos: images taken from the lecture slides only (owner rule: never whole slides) — Urinalysis L27–28 (Melissa Swan, DVM, MS,
 * DACVP; many images credited to eClinPath on the slide). Text: SLIDE = lecture slide; ADDED = study aid.
 * LMU CVM 733 course material used with permission for non-commercial study.
 */
(function(){'use strict';
let api=null,back=null;
const NS='clinpath-id-lab',STORE='vpq-clinpath-id-lab-v1';
const BASE='https://raw.githubusercontent.com/amppet22-prog/Vet-Pharm-Quest-/main/clinpath-course-photos/';
const U=p=>/^https?:/.test(p)?p:BASE+p;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function hash(s){let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function store(){try{return JSON.parse(localStorage.getItem(STORE)||'{}')||{}}catch(e){return {}}}
function save(fn){try{const s=store();fn(s);localStorage.setItem(STORE,JSON.stringify(s))}catch(e){}}
function award(id,ok){try{const r=api.awardQuestion?.(NS,id,ok);return r&&r.xp?'+'+r.xp+' study XP':''}catch(e){return ''}}
const tag=(t,bg,fg)=>'<span style="font-size:10px;font-weight:800;background:'+bg+';color:'+fg+';border-radius:5px;padding:1px 5px;margin-left:4px">'+t+'</span>';
const SL=tag('SLIDE','#e8f4ff','#2f5f9a'),ADD=tag('ADDED','#f4ecff','#7d4fb0');
const box=(t,h,bg='#fff',bd='#e2dcef')=>'<div style="background:'+bg+';border:1px solid '+bd+';border-radius:14px;padding:11px 13px;margin:0 0 11px">'+(t?'<b style="display:block;margin-bottom:4px;color:#3b4b71">'+t+'</b>':'')+h+'</div>';

/* item: id, img, name (answer), look, means, q2 (what-does-it-mean question) + a2/o2 */
const UA='urinalysis/';
const I=(id,img,name,look,means,q2,a2,o2,extra)=>Object.assign({id,img:UA+img,name,look,means,q2,a2,o2},extra||{});
const BANKS={
 urineCells:{title:'Urine sediment · cells & organisms',icon:'🧫',src:'Urinalysis L27–28 (Swan), slides 28–32',
  intro:'Wet-mount sediment at 400× (HPF). Count RBCs and WBCs per HPF; epithelial cells per LPF.',
  items:[
   I('rbc','UA-p28-000.jpg','Erythrocytes (RBCs)','Small, round, smooth, colorless to pale orange discs; smaller and smoother than leukocytes.','<5/HPF can be physiologic (esp. concentrated urine). Hematuria = ↑ RBC/HPF: vascular damage (inflammation, trauma, infarcts, toxins e.g. bracken fern), thrombocytopenia/thrombocytopathia, coagulopathy, or iatrogenic (palpation, cystocentesis, catheter). Expect a positive heme pad.',
    'Many RBCs/HPF in a cystocentesis sample, platelets normal, no trauma history. Which cause must you rule out first because of the collection method?','Iatrogenic hematuria from the cystocentesis needle',['Iatrogenic hematuria from the cystocentesis needle','Myoglobinuria','Bilirubinuria','Struvite crystalluria']),
   I('wbc','UA-p29-000.jpg','Leukocytes (WBCs)','Round, colorless cells with a grainy texture, larger than RBCs. Type of leukocyte is not determined on wet sediment.','<5/HPF may be physiologic (consider collection method and USG). Pyuria = ↑ WBC/HPF: infectious (bacteria, fungi, parasites) or non-infectious (neoplasia, urolithiasis, necrosis).',
    'Pyuria is present. Which list contains only causes the slide gives?','Bacteria, fungi, parasites, neoplasia, urolithiasis, necrosis',['Bacteria, fungi, parasites, neoplasia, urolithiasis, necrosis','Dehydration, exercise, fever','Hyperadrenocorticism only','Refrigeration artifact only']),
   I('bact','UA-p30-000.jpg','Sediment from the bacteriuria slide','Bacteria are tiny rods or cocci; with clinically significant bacteriuria expect concurrent pyuria (leukocytes, as here).','Bacteriuria is not present in health (consider collection method). Report few–many or present/absent. Bacteria multiply after collection, so time to analysis matters.',
    'You think you see bacteria on the wet mount. How should bacteriuria be confirmed?','With a stained slide (cytospin or line prep)',['With a stained slide (cytospin or line prep)','With the dipstick nitrite pad','By refrigerating overnight and rechecking','By measuring USG'],{nameOpts:['Sediment from the bacteriuria slide','Struvite crystals','Waxy cast','Squamous epithelial cells']}),
   I('pearsonema','UA-p31-000.jpg','Capillarid egg (Pearsonema / Capillaria)','Oval, operculated (plugs at each pole) egg.','Bladder worm of dogs and cats; rare finding in sediment. Other parasites: Dioctophyma renale (dogs), Klossiella equi (horses).',
    'This egg is found in canine urine sediment. Which organism is it?','Pearsonema (Capillaria) bladder worm',['Pearsonema (Capillaria) bladder worm','Dioctophyma renale','Klossiella equi','Prototheca']),
   I('klossiella','UA-p31-001.jpg','Klossiella equi (sporocysts)','Small round to oval sporocysts in sediment.','Renal coccidian of horses; rare.',
    'Klossiella in urine sediment is a finding in which species?','Horse',['Horse','Dog','Cat','Cow']),
   I('hyphae','UA-p31-002.jpg','Fungal hyphae','Branching, septate filaments (stained here).','Rare. Confirm fungal hyphae or yeasts via culture or PCR.',
    'Branching filaments in sediment. Next step?','Confirm with culture or PCR',['Confirm with culture or PCR','Ignore — always contaminant','Report as casts','Treat as struvite']),
   I('urothelial','UA-p32-000.jpg','Urothelial (transitional) epithelial cells','Round cells (renal pelvis, ureters, bladder, prostatic urethra); moderate cytoplasm.','Expected in low numbers; ↑ with inflammatory, hyperplastic or neoplastic processes. Reported per 100× LPF.',
    'Where do urothelial cells come from?','Renal pelvis, ureters, urinary bladder, prostatic urethra',['Renal pelvis, ureters, urinary bladder, prostatic urethra','Distal urethra only','Renal tubules only','Vagina only']),
   I('uc','UA-p32-001.jpg','Urothelial carcinoma (stained sediment)','Stained clusters of large, pleomorphic epithelial cells with features of malignancy.','Malignant vs non-malignant must be decided on a stained, air-dried sample — not on the wet mount.',
    'You see many atypical epithelial clusters on wet sediment. How do you decide if they are malignant?','Make a stained air-dried preparation',['Make a stained air-dried preparation','Count them per HPF only','Check urine pH','Refrigerate and recheck']),
   I('squamous','UA-p32-002.jpg','Squamous epithelial cells','Large, flat, polygonal cells with angular borders and small nuclei.','From the distal urethra (and vagina/prepuce); common in free-catch and catheter samples.',
    'Many squamous cells in a free-catch sample most likely reflect…','Distal urethral/genital contamination',['Distal urethral/genital contamination','Renal tubular injury','Urothelial carcinoma','Pyelonephritis'])]},
 casts:{title:'Urine casts',icon:'🧱',src:'Urinalysis L27–28 slide 33 (eClinPath panel)',
  intro:'Casts are cylinders of Tamm-Horsfall mucoprotein (± lipid or cells) shaped like the tubule (loop of Henle, distal tubule, collecting duct). Cylindruria = tubular disease, usually acute injury. <2 hyaline casts/LPF can be normal.',
  items:[
   I('hyaline','cast-hyaline.jpg','Hyaline cast','Pale, nearly transparent, homogeneous cylinder — easy to miss; lower the condenser.','Pure mucoprotein. Low numbers (<2/LPF) can be normal (e.g. concentrated urine, exercise, fever).','Hyaline casts <2/LPF in a concentrated sample mean…','Can be normal',['Can be normal','Always acute tubular necrosis','Glomerular disease confirmed','Lower urinary tract infection']),
   I('hyalinefat','cast-hyaline-fat.jpg','Hyaline cast with fat (lipid) droplets','Hyaline matrix with refractile lipid droplets.','Lipid casts: degenerating tubular epithelium; seen in cats (lipid-rich tubular cells) and diabetes mellitus (ADDED).','Refractile droplets inside a cast are…','Lipid (fat)',['Lipid (fat)','Bacteria','Crystals','RBCs']),
   I('hyalinefg','cast-hyaline-finegran.jpg','Hyaline to finely granular cast','Hyaline matrix with some fine granules — a transition form.','Granules = degenerating cells: tubular injury.','Granules within a cast come from…','Degenerating cells (tubular epithelium/leukocytes)',['Degenerating cells (tubular epithelium/leukocytes)','Struvite','Fungal spores','Stain precipitate']),
   I('cellular','cast-cellular.jpg','Cellular (epithelial) cast','Cylinder containing intact cells (tubular epithelial cells).','Active tubular injury — epithelial casts; leukocyte casts suggest pyelonephritis/interstitial nephritis (ADDED).','Casts full of intact tubular epithelial cells point to…','Active (acute) tubular injury',['Active (acute) tubular injury','Normal urine','Cystitis only','Contamination']),
   I('cellcg','cast-cellular-coarsegran.jpg','Cellular to coarsely granular cast','Cells breaking down into coarse granules.','Cells degenerate over time in the tubule: cellular → coarse granular → fine granular → waxy (ADDED sequence).','What happens to cells in a cast the longer it stays in the tubule?','They degenerate into granules and eventually waxy material',['They degenerate into granules and eventually waxy material','They divide','They turn into crystals','Nothing']),
   I('coarse','cast-coarsegran.jpg','Coarsely granular cast','Cylinder packed with coarse granules.','Tubular injury (acute).','Granular casts indicate…','Tubular injury, usually acute',['Tubular injury, usually acute','Normal concentrated urine','Bladder stones','Hepatic disease']),
   I('fine','cast-finegran.jpg','Finely granular cast','Fine granules; often tapered.','Tubular injury.','Granular casts in a cat that ate lilies suggest…','Acute tubular injury (nephrotoxicity)',['Acute tubular injury (nephrotoxicity)','Cystitis','Normal finding','Struvite urolith']),
   I('granwaxy','cast-gran-waxy.jpg','Granular to waxy cast','Granular end changing into a smooth, glassy (waxy) segment; square/broken ends.','Longer tubular transit; chronic stasis (ADDED).','A cast that is granular at one end and glassy at the other is…','Granular to waxy cast',['Granular to waxy cast','Hyaline cast','Struvite crystal','Squamous cell']),
   I('waxy','cast-waxy.jpg','Waxy cast','Smooth, glassy, highly refractile, sharp/square or broken ends, sometimes cracks.','Final degeneration stage — prolonged tubular stasis; chronic (or severe) tubular disease.','Waxy casts suggest…','Prolonged stasis in tubules (chronic/severe disease)',['Prolonged stasis in tubules (chronic/severe disease)','A normal sample','Fresh hemorrhage','Bacterial cystitis'])]},
 crystals:{title:'Urine crystals',icon:'💎',src:'Urinalysis L27–28 slides 34–47 (most images eClinPath)',
  intro:'Crystalluria is a risk factor for uroliths but NOT a reliable indicator of urolithiasis. pH decides which crystals precipitate. Feline urethral plugs are usually dried blood/organic matter, not crystals.',
  items:[
   I('struvite1','UA-p36-000.jpg','Struvite (triple phosphate)','Colorless, 3-D, birefringent prisms — "coffin lids".','Most common crystal in dogs and cats; seen in clinically normal animals; any pH, more common neutral–alkaline.','Coffin-lid crystals in a healthy dog mean…','Can be normal (struvite)',['Can be normal (struvite)','Ethylene glycol toxicosis','Portosystemic shunt','Cystinuria']),
   I('struvite2','UA-p36-001.jpg','Struvite (triple phosphate)','Large coffin-lid prisms.','Most common crystal; neutral–alkaline urine.','Struvite crystals are more common in which urine?','Neutral to alkaline',['Neutral to alkaline','Strongly acidic only','Only refrigerated urine','Only horse urine']),
   I('caco3','UA-p37-000.jpg','Calcium carbonate','Large spheres with radial striations; colorless to yellow-brown (also dumbbells).','Normal in horses, rabbits, guinea pigs, goats; not seen in dogs/cats; alkaline pH ≥7.','Calcium carbonate crystals in a horse are…','Normal',['Normal','Ethylene glycol toxicosis','Liver failure','Hypercalcemia of malignancy']),
   I('capo4','UA-p38-000.jpg','Calcium phosphate','Colorless needles or plates with blunt ends.','Rare in small animals; hypercalcemia (hyperparathyroidism, hyperadrenocorticism), distal RTA; alkaline urine.','Calcium phosphate crystalluria is associated with…','Conditions causing hypercalcemia',['Conditions causing hypercalcemia','Portosystemic shunts','Sulfa drugs','Cholestasis in dogs only']),
   I('bili','UA-p39-000.jpg','Bilirubin crystals','Needle-like to granular yellow crystals, often with cells.','No significance in canine urine; abnormal in other species → investigate cholestasis. Acidic pH.','Bilirubin crystals in a CAT should make you…','Investigate cholestasis',['Investigate cholestasis','Ignore — normal','Suspect ethylene glycol','Suspect struvite']),
   I('caoxd1','UA-p40-000.jpg','Calcium oxalate dihydrate','Small colorless squares with an "X" — envelopes.','Refrigeration can cause formation; neutral–acidic (pH ≤7).','Envelope crystals appeared after the sample sat in the fridge overnight. Most likely?','Refrigeration artifact (calcium oxalate dihydrate)',['Refrigeration artifact (calcium oxalate dihydrate)','Ethylene glycol toxicosis','Cystinuria','Bilirubinuria']),
   I('caoxd2','UA-p40-001.jpg','Calcium oxalate dihydrate','Envelope-shaped squares with intersecting lines; birefringent.','Neutral–acidic urine; refrigeration can cause it.','Calcium oxalate dihydrate crystals look like…','Envelopes',['Envelopes','Coffin lids','Thorn apples','Hexagons']),
   I('caoxm1','UA-p41-000.jpg','Calcium oxalate monohydrate','Colorless ovals / hemp seeds.','Supersaturation with calcium and oxalate; neutral–acidic.','Hemp-seed calcium oxalate monohydrate crystals mean the urine is…','Supersaturated with calcium and oxalate',['Supersaturated with calcium and oxalate','Infected','Normal for horses','Full of bilirubin']),
   I('caoxm2','UA-p41-001.jpg','Calcium oxalate monohydrate','Picket-fence / spindle forms.','Picket fence form is frequently associated with ethylene glycol intoxication (dogs, cats) — but not every case has it.','Picket-fence crystals in a vomiting, ataxic cat suggest…','Ethylene glycol toxicosis',['Ethylene glycol toxicosis','Portosystemic shunt','Normal finding','Cystinuria']),
   I('caoxm3','UA-p41-002.jpg','Calcium oxalate monohydrate','Picket-fence prisms, birefringent.','Ethylene glycol association (dogs, cats).','Does every ethylene glycol case show calcium oxalate monohydrate crystalluria?','No — absence does not rule it out',['No — absence does not rule it out','Yes — always','Only in horses','Only after refrigeration']),
   I('caoxm4','UA-p41-003.jpg','Calcium oxalate monohydrate','Dumbbell / irregular forms.','Same meaning: calcium–oxalate supersaturation.','Dumbbell, hemp-seed and picket-fence shapes are all forms of…','Calcium oxalate monohydrate',['Calcium oxalate monohydrate','Struvite','Uric acid','Calcium carbonate']),
   I('biurate','UA-p42-000.jpg','Ammonium biurate','Brown/yellow-brown spheres with spikes — "thorn apples" (sometimes smooth).','Portosystemic shunts or hepatic dysfunction; Dalmatians, English Bulldogs, Black Russian Terriers (urate transporter defect). Acidic–neutral. Xanthine looks the same.','Thorn-apple crystals in a young Yorkie with neuro signs suggest…','Portosystemic shunt / liver dysfunction',['Portosystemic shunt / liver dysfunction','Ethylene glycol','Normal finding','Cystinuria']),
   I('uric','UA-p43-000.jpg','Uric acid','Yellow to yellow-brown refractile diamonds or rhomboid plates (rarely hexagons/rosettes).','Same causes as ammonium biurate (shunts, liver dysfunction, Dalmatians, Bulldogs).','Uric acid crystals share their causes with…','Ammonium biurate',['Ammonium biurate','Struvite','Calcium carbonate','Bilirubin']),
   I('cystine','UA-p44-000.jpg','Cystine','Flat, colorless hexagons (variable sides), often in aggregates.','Defective tubular resorption of amino acids; sex-linked, almost only males; acidic–neutral. Uncommon.','Hexagonal flat crystals in an intact male dog suggest…','Cystinuria (tubular amino-acid defect)',['Cystinuria (tubular amino-acid defect)','Ethylene glycol','Normal finding','Liver failure']),
   I('amorph','UA-p45-000.jpg','Amorphous crystals','Aggregates of fine granular material.','Non-specific; can be urates, phosphates or xanthine; may represent fragmentation.','"Amorphous" crystals means…','Small crystals not identifiable as to source',['Small crystals not identifiable as to source','Ethylene glycol','A specific urate disorder','Bacteria']),
   I('drug','UA-p46-000.jpg','Drug-associated crystals (e.g. sulfonamide)','Variable — sheaves/irregular aggregates; most common are sulfa drugs.','Diagnosis of exclusion based on history. Lignin test for sulfa: 1–2 drops urine + 1 drop 10% HCl → yellow-orange.','How can you check whether crystals are from a sulfa drug?','Lignin test (urine + 10% HCl turns yellow-orange)',['Lignin test (urine + 10% HCl turns yellow-orange)','Rivalta test','SSA test','Heme pad'])]}
};
Object.values(BANKS).forEach(b=>b.items.forEach(it=>it.id='ua:'+it.id));
window.VPQ_ID_LAB_BANKS=BANKS; /* other banks can be added: window.VPQ_ID_LAB_BANKS.rbc={...} before opening */

function shell(title,html){api.showModal(title,'<div style="font-size:13px;color:#354967;line-height:1.55">'+html+'</div>');try{api.body.scrollTop=0}catch(e){}}
function order(seed,arr){return arr.slice().sort((a,b)=>hash(seed+a)-hash(seed+b))}
function shuffle(a){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
const optBtn=(i,x,state)=>{let st='background:#fff;border:1px solid #d8dfea;color:#344f78';if(state==='g')st='background:#e3f6e8;border:2px solid #2e9a57;color:#1d5e36';else if(state==='o')st='background:#fff0e0;border:2px solid #e07b1a;color:#8a4a0c';else if(state==='dim')st='background:#fafafa;border:1px solid #e3e6ee;color:#8a95a8';
 return '<button type="button" data-vpqid-ans="'+i+'" aria-disabled="'+(state!=='')+'" style="display:block;width:100%;text-align:left;margin:6px 0;padding:10px 12px;border-radius:10px;font-weight:700;'+st+'">'+'ABCD'[i]+'. '+E(x)+(state==='g'?' ✓':'')+'</button>'};
const photo=(u,h)=>'<a href="'+E(U(u))+'" target="_blank" rel="noopener"><img loading="lazy" src="'+E(U(u))+'" alt="Microscope photo" style="display:block;width:100%;max-height:'+(h||380)+'px;object-fit:contain;border-radius:12px;background:#eef1f5"></a>';

function home(){const st=store().items||{};
 const card=k=>{const b=BANKS[k],n=b.items.length,done=b.items.filter(it=>st[it.id+':n']).length;
  return '<div style="background:#fff;border:1px solid #d8dfea;border-radius:14px;padding:10px 12px"><b style="color:#344f78;font-size:15px">'+b.icon+' '+E(b.title)+'</b><small style="display:block;color:#68788a;margin:2px 0 6px">'+n+' photos · '+done+' named correctly</small>'+
  '<div style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" data-vpqid="atlas-'+k+'">📖 Look first</button><button type="button" data-vpqid="name-'+k+'" style="background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800">🎯 Name it</button><button type="button" data-vpqid="mean-'+k+'">🧠 What does it mean?</button></div></div>'};
 const keys=Object.keys(BANKS);
 shell('🔬 Identify-It Lab · Clin Path microscope',
  '<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px"><button type="button" data-vpqid="back">← '+E(back?.backLabel||'Back')+'</button></div>'+
  box('How it works','<p style="margin:0">① <b>Look first</b> — photo + what it looks like + what it means. ② <b>Name it</b> (beginner) — photo only, pick the name. ③ <b>What does it mean?</b> (advanced) — the clinical question. Photos come from your lecture slides (images only).</p>','linear-gradient(120deg,#eaf4ff,#f4eaff)','#d6e3ef')+
  '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:10px">'+keys.map(card).join('')+
  '<div style="background:#fff;border:1px solid #d8dfea;border-radius:14px;padding:10px 12px"><b style="color:#344f78;font-size:15px">🔀 Mixed — everything</b><small style="display:block;color:#68788a;margin:2px 0 6px">Shuffled across all banks</small><div style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" data-vpqid="name-all">🎯 Name it (mixed)</button><button type="button" data-vpqid="mean-all">🧠 What does it mean? (mixed)</button></div></div></div>'+
  '<p style="font-size:11px;color:#6b7a90;margin-top:10px">Urinalysis photos: L27–28 Urinalysis (Melissa Swan, DVM, MS, DACVP), many credited on the slide to '+'<a href="https://eclinpath.com/atlas/" target="_blank" rel="noopener">eClinPath</a> (Cornell, CC BY-NC-SA). RBC photos: CP6 Erythrocyte Shapes & Inclusions (John W. Harvey, DVM, PhD, DACVP). Extra RBC photos linked from eClinPath (Cornell), credited on each photo. Leukocyte and platelet photos: CP12, CP13, CP17 (Harvey). Leukemia/lymphoma photos: CP15 Lymphoid and Myeloid Neoplasms (Harvey). LMU CVM course material used with permission, non-commercial.</p>')}
function atlas(k){const b=BANKS[k];
 shell(b.icon+' '+b.title+' · Look first','<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px"><button type="button" data-vpqid="home">← Identify-It Lab</button><button type="button" data-vpqid="name-'+k+'" style="background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800">🎯 Ready? Name it</button></div>'+
  box('',b.intro+' '+SL,'#f7f1fd','#dacfe8')+
  '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:10px">'+b.items.map(it=>'<div style="background:#fff;border:1px solid #e2dcef;border-radius:14px;padding:8px">'+photo(it.img,230)+'<b style="display:block;margin:6px 2px 2px;color:#3b4b71">'+E(it.name)+'</b><p style="margin:2px 2px;font-size:13px"><b>Looks like:</b> '+E(it.look)+'</p><p style="margin:2px 2px;font-size:13px"><b>Means:</b> '+E(it.means)+'</p>'+(it.credit?'<p style="margin:2px;font-size:10.5px;color:#6b7a90">'+E(it.credit)+'</p>':'')+'</div>').join('')+'</div>'+
  '<p style="font-size:11px;color:#6b7a90">Source: '+E(b.src)+'. Lines marked ADDED are study aids beyond the slide.</p>')}
let R=null;
function startRun(k,mode){const list=k==='all'?Object.values(BANKS).flatMap(b=>b.items.map(it=>Object.assign({bank:b},it))):BANKS[k].items.map(it=>Object.assign({bank:BANKS[k]},it));
 R={k,mode,list:shuffle(list),at:0,chosen:{},reward:''};render()}
const base=n=>String(n).replace(/\s*\([^)]*\)/g,'').split(' — ')[0].trim();
function q(it){if(R.mode==='name'){const a=base(it.name);const pool=[...new Set(it.bank.items.map(x=>base(x.name)))].filter(n=>{const x=n.toLowerCase(),y=a.toLowerCase();return x!==y&&!(x.includes(y)||y.includes(x))});const o=it.nameOpts||order(it.id,[a,...order(it.id+'p',pool).slice(0,3)]);return {text:'What is this?',a:it.nameOpts?it.name:a,o:order(it.id+'o',o)}}
 return {text:it.q2,a:it.a2,o:order(it.id+'m',it.o2)}}
function render(){const it=R.list[R.at],n=R.list.length,Q=q(it),ch=R.chosen[R.at];
 const done=Object.keys(R.chosen).length,score=R.list.filter((x,i)=>R.chosen[i]!==undefined&&q(x).o[R.chosen[i]]===q(x).a).length;
 const nav='<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><button type="button" data-vpqid="home">← Lab</button><button type="button" data-vpqid="prev" '+(R.at?'':'disabled')+'>‹ Prev</button><button type="button" data-vpqid="next" '+(R.at<n-1?'':'disabled')+'>Next ›</button><small style="margin-left:auto;color:#5d6d84">'+(R.at+1)+' / '+n+' · score '+score+'/'+done+'</small></div>';
 shell((R.mode==='name'?'🎯 Name it · ':'🧠 What does it mean? · ')+(R.k==='all'?'Mixed':BANKS[R.k].title),nav+'<div style="margin:10px 0">'+photo(it.img)+'</div>'+
  box('','<b style="font-size:15px">'+E(Q.text)+'</b>'+(R.mode==='mean'?'<small style="display:block;color:#7d6595;margin-top:2px">Hint from the photo bank: '+E(it.bank.title)+'</small>':'')+Q.o.map((x,i)=>optBtn(i,x,ch===undefined?'':x===Q.a?'g':i===ch?'o':'dim')).join('')+
  (ch!==undefined?'<div style="margin-top:8px;border-top:1px solid #e6dff0;padding-top:8px"><p style="margin:0;font-weight:800;color:'+(Q.o[ch]===Q.a?'#1d5e36':'#8a4a0c')+'">'+(Q.o[ch]===Q.a?'✓ Correct.':'Not quite — the answer is in green.')+(R.reward?' '+E(R.reward):'')+'</p><p style="margin:6px 0 0"><b>'+E(it.name)+'.</b> <b>Looks like:</b> '+E(it.look)+'</p><p style="margin:4px 0 0"><b>Means:</b> '+E(it.means)+' '+(it.credit?ADD:SL)+'</p>'+(it.credit?'<p style="margin:4px 0 0;font-size:11px;color:#6b7a90">'+E(it.credit)+'</p>':'')+(R.at<n-1?'<div style="text-align:right;margin-top:6px"><button type="button" data-vpqid="next" style="font-weight:800">Next photo ›</button></div>':box('🏁 Round finished',score+' / '+n+' correct','#eefaf3','#c7e7d4'))+'</div>':''),'#f7f1fd','#dacfe8')+nav)}
function open(o){back=o||back;home()}
function init(ctx){api=ctx;if(!api?.body)return;
 api.body.addEventListener('click',ev=>{const b=ev.target.closest('[data-vpqid],[data-vpqid-ans]');if(!b||!api.body.contains(b))return;
  if(b.hasAttribute('data-vpqid-ans')){if(!R||R.chosen[R.at]!==undefined)return;const it=R.list[R.at],Q=q(it),i=+b.getAttribute('data-vpqid-ans'),ok=Q.o[i]===Q.a;R.chosen[R.at]=i;R.reward=award(it.id+':'+R.mode,ok);if(ok)save(s=>{s.items=s.items||{};s.items[it.id+':'+(R.mode==='name'?'n':'m')]=1});return render()}
  const a=b.getAttribute('data-vpqid');
  if(a==='home')return home();
  if(a==='back'){if(back?.onBack)return back.onBack();return home()}
  if(a.startsWith('atlas-'))return atlas(a.slice(6));
  if(a.startsWith('name-'))return startRun(a.slice(5),'name');
  if(a.startsWith('mean-'))return startRun(a.slice(5),'mean');
  if(a==='prev'){R.at=Math.max(0,R.at-1);R.reward='';return render()}
  if(a==='next'){R.at=Math.min(R.list.length-1,R.at+1);R.reward='';return render()}
 });
}
window.VPQ_ID_LAB=Object.freeze({init,open,banks:()=>BANKS});
})();
