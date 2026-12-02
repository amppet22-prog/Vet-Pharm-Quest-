/* Arcade-only pilot content. Review required before production release.
 * No existing curriculum questions are copied or assigned mastery IDs here.
 * Stable IDs support future reviewed canonical publication.
 */
(function(root){
'use strict';
const choice=(id,text,grade,rationale)=>({id,text,grade,rationale});
const q=(id,prompt,hint,choices)=>({id,prompt,hint,choices});
const best=(id,text,rationale)=>choice(id,text,'best',rationale);
const wrong=(id,text,rationale)=>choice(id,text,'incorrect',rationale);
const partial=(id,text,rationale)=>choice(id,text,'partial',rationale);
const encounters={
 bug:{id:'arcade-bb01-pilot',revision:'1',mode:'bug-battles',bossId:'BB01',bossName:'Bacillus Baron',title:'Bug Battles',hp:60,reviewStatus:'draft',questions:[
 q('arcade-bb01-q01','A bacterial isolate retains crystal violet after Gram staining. Which envelope characteristic best explains this finding?','Consider the structure that retains the dye complex.',[
 best('wall','A thick peptidoglycan layer','A thick peptidoglycan layer retains the crystal violet–iodine complex during decolorization.'),
 wrong('outer','An external lipopolysaccharide layer','The outer membrane containing lipopolysaccharide is characteristic of Gram-negative bacteria, which typically decolorize.'),
 wrong('sterol','A sterol-rich cell membrane','Membrane sterols are not the defining basis of Gram-positive staining.'),
 wrong('capsule','A polysaccharide capsule','Capsules can occur in either Gram group and do not explain retention of the primary stain.')]),
 q('arcade-bb01-q02','A susceptible, actively growing bacterium is exposed to a beta-lactam. Which process is directly inhibited?','Think about the formation of a strong cell wall.',[
 best('crosslink','Peptidoglycan cross-linking','Beta-lactams bind penicillin-binding proteins and inhibit transpeptidation, compromising cell-wall integrity.'),
 wrong('dna','DNA supercoiling','Fluoroquinolones target bacterial topoisomerases; this is not the beta-lactam mechanism.'),
 wrong('protein','Ribosomal peptide elongation','Ribosomal inhibitors target protein synthesis rather than cell-wall cross-linking.'),
 wrong('folate','Tetrahydrofolate synthesis','Antifolate antimicrobials interfere with folate metabolism.')]),
 q('arcade-bb01-q03','A Gram-positive rod survives prolonged nutrient deprivation by forming a highly resistant dormant structure. What is that structure?','Distinguish bacterial survival structures from reproductive structures.',[
 best('spore','Endospore','Endospores are dormant, highly resistant structures formed by certain bacteria, including Bacillus and Clostridium species.'),
 wrong('capsule','Capsule','A capsule may aid immune evasion but does not represent the same specialized dormant structure.'),
 wrong('pilus','Pilus','Pili assist attachment or genetic transfer, depending on type.'),
 wrong('flagellum','Flagellum','Flagella primarily provide motility, not dormant survival.')])
 ]},
 path:{id:'arcade-pp01-pilot',revision:'1',mode:'pathology-pursuit',bossId:'PP01',bossName:'Crimson Chaos',title:'Pathology Pursuit',hp:60,reviewStatus:'draft',questions:[
 q('arcade-pp01-q01','A dog is anemic five days after acute blood loss. Which finding most directly demonstrates a marrow regenerative response?','Identify the immature circulating erythroid population.',[
 best('retic','Increased absolute reticulocyte count','An increased absolute reticulocyte count demonstrates release of immature erythrocytes in response to anemia.'),
 wrong('mchc','Increased mean corpuscular hemoglobin concentration','MCHC is not a direct measure of marrow output and high values may reflect interference.'),
 wrong('platelet','Increased platelet count','Platelet production is a separate hematopoietic lineage.'),
 wrong('protein','Increased plasma total protein','Total protein is affected by hydration and other processes, not direct erythroid output.')]),
 q('arcade-pp01-q02','A dog has anemia, persistent saline-resistant erythrocyte agglutination and spherocytes. Which mechanism is most consistent with these findings?','Consider altered erythrocyte surfaces and splenic clearance.',[
 best('immune','Immune-mediated erythrocyte destruction','Persistent agglutination and spherocytes support immune-mediated hemolysis; clinical context and additional testing are still needed.'),
 wrong('iron','Reduced iron availability','Iron deficiency impairs hemoglobin synthesis and does not explain persistent agglutination.'),
 wrong('epo','Reduced erythropoietin production','Reduced erythropoietin typically produces inadequate erythroid regeneration rather than these immune-associated findings.'),
 wrong('blood','External hemorrhage alone','Hemorrhage can cause anemia but does not by itself explain the combination of agglutination and spherocytes.')]),
 q('arcade-pp01-q03','A severely dehydrated dog has a hematocrit within the laboratory reference interval. Why can anemia become apparent after fluid replacement?','Think about the denominator of hematocrit.',[
 best('volume','Restoration of plasma volume unmasks reduced red cell mass','Hemoconcentration can mask anemia; restoring plasma volume can reveal the underlying deficit.'),
 wrong('lysis','Isotonic fluids normally lyse circulating erythrocytes','Properly administered isotonic fluids do not ordinarily cause osmotic hemolysis.'),
 wrong('marrow','Fluid replacement immediately suppresses erythropoiesis','Marrow suppression does not explain a rapid dilutional change.'),
 wrong('spleen','Fluid replacement always causes splenic sequestration','This is not a necessary or reliable consequence of fluid therapy.')])
 ]},
 pharma:{id:'arcade-pf01-pilot',revision:'1',mode:'pharma-fighters',bossId:'PF01',bossName:'Pain Phantom',title:'Pharma Fighters',hp:60,reviewStatus:'draft',questions:[
 q('arcade-pf01-q01','A dog with acute painful trauma is hypovolemic and poorly perfused. Which analgesic approach is most appropriate while stabilizing perfusion?','Prioritize analgesia while avoiding additional renal perfusion risk.',[
 best('opioid','Titrated opioid analgesia with monitoring','Opioids can provide acute analgesia while perfusion is restored; monitoring and individualized drug selection remain important.'),
 wrong('nsaid','Immediate NSAID administration before stabilization','NSAIDs may impair prostaglandin-dependent renal perfusion during hypovolemia.'),
 wrong('delay','Withhold all analgesia until blood pressure normalizes','Pain should be managed during stabilization when feasible.'),
 wrong('steroid','Use a glucocorticoid as the sole acute analgesic','Glucocorticoids are not appropriate substitutes for acute trauma analgesia.')]),
 q('arcade-pf01-q02','A dog receiving an NSAID develops vomiting and melena. What is the best initial medication-related response?','Consider a potentially serious adverse effect rather than inadequate analgesia.',[
 best('stop','Stop the NSAID and promptly evaluate for gastrointestinal injury','Vomiting and melena may indicate NSAID-associated gastrointestinal injury or bleeding; prompt evaluation is warranted.'),
 wrong('double','Increase the NSAID dose to improve comfort','Increasing exposure may worsen suspected toxicity.'),
 wrong('switch','Immediately substitute a second NSAID','Overlapping NSAID effects may increase adverse-event risk.'),
 wrong('combine','Add a glucocorticoid while continuing the NSAID','Concurrent corticosteroid and NSAID exposure increases gastrointestinal injury risk.')]),
 q('arcade-pf01-q03','A patient needs analgesia after a painful surgical procedure. Which plan best illustrates multimodal analgesia?','Combine complementary mechanisms rather than duplicating one mechanism.',[
 best('multi','Combine appropriate opioid and local anesthetic techniques','Complementary analgesic mechanisms can improve pain control and reduce reliance on a single agent, with individual monitoring.'),
 partial('single','Titrate an opioid alone and reassess pain','This may provide useful analgesia but is not a multimodal plan.'),
 wrong('two','Combine two systemic NSAIDs routinely','Duplicate NSAID exposure increases toxicity risk without establishing complementary mechanisms.'),
 wrong('sedate','Use sedation alone without assessing analgesia','Sedation does not necessarily provide pain relief.')])
 ]}
};
root.VPQArcadePilots=Object.freeze(encounters);
})(typeof globalThis==='object'?globalThis:this);
