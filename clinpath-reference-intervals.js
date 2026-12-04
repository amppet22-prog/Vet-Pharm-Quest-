/* Reference intervals shown under clinical-pathology questions that quote lab values.
   ADDED (not lecture): Cornell University Animal Health Diagnostic Center, Clinical Pathology
   Laboratory reference intervals — chemistry (Cobas c501, serum, effective Nov 20 2017) and
   hematology (Advia 2120). Adult animals only; lab-, analyzer- and method-specific, so they
   are a guideline. If a question prints its own interval, that one wins and is not repeated.
   Exposes window.VPQ_REF_INTERVALS.box(text) -> HTML ('' when no values are quoted). */
window.VPQ_REF_INTERVALS=(function(){'use strict';
// [key, label, units, dog, cat, horse, cow, aliases regex source]
const ROWS=[
 ['na','Sodium','mEq/L','143–150','149–158','134–142','134–144','sodium|na(?:\\+|⁺)?'],
 ['k','Potassium','mEq/L','4.1–5.4','3.8–5.5','2.4–4.8','4.0–5.9','potassium|k(?:\\+|⁺)?'],
 ['cl','Chloride','mEq/L','106–114','111–124','95–104','92–99','chloride|cl(?:-|⁻)?'],
 ['hco3','Bicarbonate / TCO₂','mEq/L','14–24','14–20','24–31','22–30','bicarbonate|hco3|hco₃(?:⁻)?|tco2|tco₂'],
 ['ag','Anion gap','mEq/L','17–27','18–29','12–19','19–26','anion gap|ag'],
 ['bun','Urea nitrogen (BUN)','mg/dL','9–26','17–35','10–22','7–19','bun|urea nitrogen|urea'],
 ['crea','Creatinine','mg/dL','0.6–1.4','0.8–2.1','0.8–1.5','0.4–0.9','creatinine|creat|crea'],
 ['ca','Calcium (total)','mg/dL (÷4 ≈ mmol/L)','9.4–11.1','9.0–11.3','10.8–12.9','8.9–10.9','total calcium|calcium|tca|ca'],
 ['ica','Ionized calcium','mmol/L (×4 ≈ mg/dL)','1.16–1.40','1.11–1.38','1.40–1.72','1.16–1.33','ionized calcium|ionised calcium|ica'],
 ['p','Phosphorus','mg/dL','2.7–5.4','2.6–5.5','2.1–4.7','4.1–7.3','phosphorus|phosphate|phos|po4|po₄'],
 ['mg','Magnesium','mEq/L (÷2 = mmol/L)','1.5–2.1','1.7–2.2','1.2–1.9','1.6–2.5','magnesium|mg(?=\\s*[:=]?\\s*\\d)'],
 ['tp','Total protein (serum)','g/dL','5.5–7.2','6.6–8.4','5.4–7.0','6.7–8.8','total protein|serum protein|tp'],
 ['pp','Plasma protein (refractometer)','g/dL','5.9–7.8','5.9–7.5','5.2–7.8','5.9–8.1','plasma protein|total solids|ts|pp'],
 ['alb','Albumin','g/dL','3.2–4.1','3.2–4.3','2.9–3.6','3.3–4.3','albumin|alb'],
 ['glob','Globulin','g/dL','1.9–3.7','2.9–4.7','2.3–3.8','2.8–5.4','globulins?|glob'],
 ['glu','Glucose','mg/dL','68–104','71–182','71–122','57–79','glucose|gluc|glu'],
 ['alt','ALT','U/L','17–95','28–109','—','—','alt'],
 ['ast','AST','U/L','18–56','17–48','222–489','54–135','ast'],
 ['gldh','GLDH','U/L','1–20','0–12','2–10','14–141','gldh'],
 ['ldh','LDH','U/L','24–388','71–406','218–555','725–1122','ldh'],
 ['alp','ALP','U/L','7–115','11–49','88–261','27–127','alp|alk ?phos|alkaline phosphatase'],
 ['ggt','GGT','U/L','0–8','0–2','8–33','17–54','ggt'],
 ['tbil','Total bilirubin','mg/dL','0–0.2','0–0.1','0.5–2.1','0–0.1','total bilirubin|t\\.? ?bili|tbili|bilirubin|bili'],
 ['chol','Cholesterol','mg/dL','136–392','101–323','68–133','163–397','cholesterol|chol'],
 ['tg','Triglycerides','mg/dL','23–102','30–106','14–65','10–19','triglycerides?|tg'],
 ['amy','Amylase','U/L','322–1310','603–2183','3–8','14–50','amylase|amyl'],
 ['lip','Lipase (DGGR)','U/L','15–228','7–23','7–16','5–13','lipase'],
 ['ck','CK','U/L','64–314','74–386','171–567','88–292','ck|cpk|creatine kinase'],
 ['fe','Iron','µg/dL','97–263','59–169','95–217','64–224','serum iron|iron|fe'],
 ['fru','Fructosamine','µmol/L','266–381','219–365','284–387','—','fructosamine'],
 ['bha','Bile acids','µmol/L','—','—','2–10','22–247','bile acids'],
 ['bhb','BHB','mg/dL','0–1','0–1.0','1.0–3.1','2.3–10','bhb|beta-hydroxybutyrate|β-hydroxybutyrate'],
 ['nefa','NEFA','mEq/L','0.13–1.25','0.15–1.05','0.02–0.43','0.07–0.46','nefa'],
 ['hct','HCT / PCV','%','41–58','31–48','34–46','25–33','hct|pcv|hematocrit|haematocrit'],
 ['hgb','Hemoglobin','g/dL','14.1–20.1','10.9–15.7','11.8–15.9','8.7–12.4','hemoglobin|hgb|hb'],
 ['rbc','RBC','×10⁶/µL','5.7–8.5','6.9–10.1','6.6–9.7','5.0–7.2','rbcs?|red cell count'],
 ['mcv','MCV','fL','64–76','40–52','43–55','38–51','mcv'],
 ['mchc','MCHC','g/dL','33–36','32–35','34–37','34–38','mchc'],
 ['mch','MCH','pg','21–26','13–17','15–20','14–19','mch(?!c)'],
 ['rdw','RDW','%','10.6–14.3','13.2–17.5','16.3–19.3','15.0–19.4','rdw'],
 ['retic','Reticulocytes (absolute)','×10³/µL','11–92','9–61','not released','not released','reticulocytes?|retics?'],
 ['wbc','WBC','×10³/µL','5.7–14.2','5.1–16.2','5.2–10.1','5.9–14.0','wbc|white cell count|leukocytes'],
 ['neut','Segmented neutrophils','×10³/µL','2.7–9.4','2.3–11.6','2.7–6.6','1.8–7.2','neutrophils?|neuts?|segs?|segmented neutrophils'],
 ['band','Band neutrophils','×10³/µL','0–0.1','0–0.1','0','0','bands?'],
 ['lym','Lymphocytes','×10³/µL','0.9–4.7','0.9–6.0','1.2–4.9','1.7–7.5','lymphocytes?|lymphs?'],
 ['mono','Monocytes','×10³/µL','0.1–1.3','0–0.7','0–0.6','0–0.9','monocytes?|monos?'],
 ['eos','Eosinophils','×10³/µL','0.1–2.1','0.1–1.8','0–1.2','0–1.3','eosinophils?|eos'],
 ['baso','Basophils','×10³/µL','0–0.1','0–0.2','0–0.2','0–0.3','basophils?|basos?'],
 ['plt','Platelets','×10³/µL','186–545','195–624','94–232','252–724','platelets?|plts?|plt count'],
 ['fib','Fibrinogen','mg/dL','not reported','not reported','0–200','100–600','fibrinogen']
];
const SP=[
 ['dog',/\b(dogs?|canine|pupp(?:y|ies)|bitch|beagles?|labs?|labrador|retrievers?|golden|shepherds?|gsd|poodles?|akitas?|shibas?|greyhounds?|rottweilers?|rotties?|dachshunds?|schnauzers?|boxers?|terriers?|spaniels?|collies?|huskys?|huskies|malamutes?|chihuahuas?|pugs?|bulldogs?|dobermans?|dobermann|corgis?|shih tzus?|yorkies?|maltese|pit ?bulls?|great danes?|pointers?|setters?|weimaraners?|mastiffs?|bichons?|havanese|doodles?|labradoodles?|cavaliers?|shelties?|bassets?|bloodhounds?|hounds?|newfoundlands?|bernese|st\.? bernards?|vizslas?|whippets?|aussies?|heelers?|border collies?|frenchies?|westies?|scotties?|cocker)\b/i],
 ['cat',/\b(cats?|feline|kittens?|queen|tom ?cat|dsh|dlh|dmh|siamese|persians?|maine coons?|bengals?|ragdolls?|sphynx|domestic (?:short|long|medium)hair)\b/i],
 ['horse',/\b(horses?|equine|mares?|geldings?|stallions?|foals?|ponies|pony|colts?|fill(?:y|ies)|thoroughbreds?|tb|quarter horses?|qh|arabians?|warmbloods?|standardbreds?|draft|minis?|miniature horse|donkeys?|mules?)\b/i],
 ['cow',/\b(cows?|cattle|bovine|heifers?|calf|calves|steers?|bulls?|holsteins?|jerseys?|angus|herefords?|dairy|beef|ox|oxen)\b/i]
];
const OTHER=/\b(goats?|caprine|kids?|sheep|ovine|ewes?|lambs?|rams?|alpacas?|llamas?|camelids?|pigs?|swine|porcine|piglets?|sows?|ferrets?|rabbits?|guinea pigs?|rats?|mice|birds?|avian|parrots?|chickens?|hens?|reptiles?|snakes?|lizards?|tortoises?|turtles?|iguanas?|bearded dragons?)\b/i;
const YOUNG=/\b(pupp(?:y|ies)|kittens?|foals?|calf|calves|neonat\w*|juvenile|\d+[- ](?:day|week|wk|month|mo)s?[- ]old)\b/i;
const NAMES={dog:'Dog',cat:'Cat',horse:'Horse',cow:'Cow'},COL={dog:3,cat:4,horse:5,cow:6};
const NUM='\\s*(?:[:=]|of|was|is|at|now|rose to|fell to|→)?\\s*[↑↓]?\\s*[<>≤≥~≈]?\\s*\\d';
const RX=ROWS.map(r=>[r,new RegExp('(?:^|[^A-Za-z0-9])(?:'+r[7]+')'+NUM,'i'),new RegExp('(?:^|[^A-Za-z0-9])(?:'+r[7]+')'+NUM+'[\\d.,]*\\s*(?:[a-zA-Zµ/%⁶³⁹×^0-9.]*\\s*){0,2}\\((?:ri\\s*)?[<>≤≥]?\\s*\\d[\\d.,]*\\s*(?:[-–—]|to)?\\s*[\\d.,]*','i')]);
function strip(t){return String(t||'').replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/&[a-z]+;/g,' ')}
function detect(text){
 const t=strip(text),species=SP.filter(([,rx])=>rx.test(t)).map(([k])=>k);
 const hits=[];for(const [r,rx,given] of RX){const m=rx.exec(t);if(m&&!given.test(t))hits.push([m.index,r])}
 const rows=hits.sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 // MCH alias must not swallow MCHC; Ca must not be read from "iCa"
 return {species,rows:rows.filter(r=>!(r[0]==='ca'&&/\bica\b/i.test(t)&&!/(?:^|[^a-z])(?:t?ca|calcium)\s*[:=]?\s*\d/i.test(t.replace(/\bica\b[^,;.]*/ig,'')))),other:OTHER.test(t)&&!species.length,young:YOUNG.test(t)};
}
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function box(text,opts){
 const d=detect(text);if(!d.rows.length)return'';
 const sp=d.species.length?d.species:['dog','cat','horse','cow'];
 const head='<tr><th style="text-align:left;padding:3px 6px">Test</th>'+sp.map(s=>'<th style="text-align:left;padding:3px 6px">'+NAMES[s]+'</th>').join('')+'<th style="text-align:left;padding:3px 6px">Units</th></tr>';
 const body=d.rows.map(r=>'<tr><td style="padding:3px 6px;font-weight:700">'+E(r[1])+'</td>'+sp.map(s=>'<td style="padding:3px 6px;white-space:nowrap">'+E(r[COL[s]])+'</td>').join('')+'<td style="padding:3px 6px;color:#5d6d84;white-space:nowrap">'+E(r[2])+'</td></tr>').join('');
 const notes=[];
 if(d.other)notes.push('This species has no Cornell interval; the four common species are shown only as a rough guide.');
 else if(!d.species.length)notes.push('Species not stated, so all four columns are shown.');
 if(d.young)notes.push('These are <b>adult</b> intervals. Young animals normally run higher ALP and phosphorus and a lower HCT and globulin.');
 const open=(opts&&opts.open)||keepOpen?' open':'';
 return '<details class="vpqRefInt"'+open+' style="margin:8px 0 4px;border:1px solid #c9d8ec;border-radius:10px;background:#f6f9fe;padding:6px 8px;font-size:13px;font-weight:400"><summary style="cursor:pointer;font-weight:800;color:#2f4f7f">📏 Reference intervals ('+d.rows.length+')</summary>'+
  '<div style="overflow-x:auto"><table style="border-collapse:collapse;margin-top:6px;min-width:260px">'+head+body+'</table></div>'+
  (notes.length?'<p style="margin:4px 0 0;color:#6a5a1e">'+notes.join(' ')+'</p>':'')+
  '<p style="margin:4px 0 0;font-size:11px;color:#6b7a90">ADDED · Cornell AHDC adult reference intervals (serum chemistry, Advia hematology). Every lab sets its own, so use them as a guideline. If the lecture or panel gives a range, that one wins.</p></details>';
}
// Remember open/closed for the session so the table stays open after answering.
let keepOpen=false;
document.addEventListener('toggle',e=>{if(e.target&&e.target.classList&&e.target.classList.contains('vpqRefInt'))keepOpen=e.target.open},true);
return {rows:ROWS,detect,box};
})();
