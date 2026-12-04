/* Exam 6 GI first verified-source MCQ pass: 3 per lecture, based on existing instructor-linked detailed disease records.
   Additive questions; preserve original uploaded question IDs, published photos, and owner edits. */
(function(){'use strict';
const lessons=window.VPQ_PATH_LECTURE_LEARN||{};
const items=[["59","Feline calicivirus oral ulceration","A cat has discrete painful ulcers along the rostral and lateral tongue. Which lesion distribution most strongly supports calicivirus-associated oral disease rather than chronic caudal stomatitis?",["Focal ulceration of tongue and sometimes hard palate","Diffuse caudal mucosal hyperplasia without focal tongue lesions","A solitary mineralized sialolith","A midline congenital palatal cleft"],0,"The lecture identifies tongue and hard-palate ulcers as a common calicivirus-associated pattern. Chronic feline gingivostomatitis typically involves persistent, often caudal inflammation.","L59 pp.9–12"],["59","Uremic ulcerative stomatitis","Why can advanced renal dysfunction be associated with oral mucosal ulceration?",["Uremia may permit salivary urea to be converted to tissue-injuring ammonia by oral flora","Ameloblast apoptosis causes post-eruption erosions","An immune complex causes intestinal villous atrophy","Enteric ganglion loss reduces salivation"],0,"Urease-positive oral flora can convert salivary urea into ammonia, contributing to chemically mediated mucosal damage in uremic stomatitis.","L59 uremic oral lesion notes"],["59","Feline chronic lymphoplasmacytic stomatitis","A cat has long-standing caudal mucosal inflammation and proliferative lesions. Which statement is most defensible?",["A positive calicivirus result alone establishes causality","Histologic evaluation may help differentiate inflammation from neoplasia","Chronic stomatitis must produce a salivary pseudocyst","Focal tongue erosions alone prove chronic gingivostomatitis"],1,"The source describes a multifactorial inflammatory syndrome; detection of calicivirus is not proof of causality. Biopsy may be needed to exclude neoplasia.","L59 pp.10–12"],["60","Canine distemper-associated enamel hypoplasia","An adult dog's permanent teeth have rough surfaces with areas of enamel missing after infection during tooth development. Which mechanism best explains the permanent changes?",["Damage to developing ameloblasts during enamel deposition","Post-eruption pigment coating the enamel","Mature enamel cells regenerating excessively","Salivary duct rupture"],0,"Distemper infection during dental development can disrupt ameloblast function, causing true developmental enamel defects.","L60 p.4"],["60","Salivary mucocele (sialocele)","A dog develops a fluctuant cervical swelling after salivary duct injury. Histology shows granulation tissue surrounding extravasated saliva, without an epithelial cyst lining. Best interpretation?",["Salivary mucocele (pseudocyst)","Mineralized salivary calculus","Congenital enamel hypoplasia","Neoplastic epithelial duct cyst with mandatory lining"],0,"Saliva extravasation produces a mucocele surrounded by reactive tissues, not a true epithelial-lined cyst.","L60 pp.9–10"],["60","Enamel discoloration from tetracyclines or porphyrins","Which finding best distinguishes developmental enamel hypoplasia from tetracycline-associated staining?",["Hypoplasia features structural enamel loss, whereas staining may preserve enamel","Staining always creates missing enamel","Hypoplasia occurs only after tooth eruption","Both are synonymous with tooth erosion"],0,"Hypoplasia means inadequate enamel formation. Developmental pigments can discolor otherwise present tooth structures.","L60 pp.4–5"],["61","Acute gastric ulceration","Which feature distinguishes a gastric ulcer from a superficial erosion on histology?",["Loss of epithelium through the basement membrane","Villus-tip shortening with intact crypts","Epithelial loss restricted above an intact basement membrane","Pure pigmentation of an otherwise intact epithelium"],0,"An erosion is superficial, while an ulcer extends through the basement membrane and may involve deeper tissue.","L61 p.9"],["61","Chronic gastric ulceration","A horse has a depressed gastric ulcer surrounded by firm raised margins. What process most directly explains the rim?",["Repeated injury and repair with fibrosis","Acute epithelial loss without repair","Complete failure of gastric acid secretion","Enteric aganglionosis"],0,"Chronic inflammation and fibrosis at the ulcer edges produce the firm, raised margins.","L61 pp.9–12"],["61","Acute gastric ulceration","Which interpretation of a red-pink ulcer with edges at the plane of adjacent mucosa is best supported?",["This gross pattern is more consistent with acute than chronically fibrosed ulceration","Firm fibrosis must already dominate the ulcer margin","The defect proves a particular infectious etiology","The tissue must have intact epithelium"],0,"Acute ulcer margins are commonly red or pink and relatively level, whereas chronic ulceration may have firm raised fibrotic edges.","L61 pp.9–12"],["62","Enterotoxigenic Escherichia coli enteritis (ETEC)","A neonatal calf has severe watery diarrhea but little visible mucosal destruction. What is the principal mechanism of enterotoxigenic E. coli disease?",["Enterotoxin-driven electrolyte secretion followed by water movement","Crypt stem-cell destruction causing irreversible regeneration loss","Congenital absence of distal colonic ganglia","Large-bowel venous thrombosis"],0,"ETEC colonization and enterotoxins drive secretory diarrhea without necessarily destroying intestinal mucosa.","L62 pp.13–14"],["62","Septicemic neonatal colibacillosis","A neonatal foal with inadequate passive transfer develops polyarthritis, meningitis and fibrinous serositis. Which mechanism best connects these lesions?",["Hematogenous dissemination with bacterial seeding of multiple sites","Purely localized toxin-mediated intestinal secretion","Isolated villus-tip atrophy","Selective loss of developing ameloblasts"],0,"Failure of passive transfer predisposes to bacteremia and disseminated septicemic colibacillosis.","L62 p.15"],["62","Secretory diarrhea versus invasive enteritis","Which gross/histologic combination best differentiates invasive bacterial enteritis from uncomplicated ETEC secretion?",["Mucosal necrosis and inflammatory exudate","Fluid-filled small intestine with minimal mucosal destruction only","Unchanged epithelium and no inflammation","Congenital lack of ganglion cells"],0,"Invasive organisms such as Salmonella can produce tissue-destructive inflammatory enteritis, unlike purely secretory ETEC patterns.","L62 pp.8–14"],["63","Group A rotaviral enteritis","A neonatal calf has watery diarrhea and histologic villus shortening, with regeneration maintained in the crypts. Which cells are preferentially infected by rotavirus?",["Mature absorptive villus enterocytes","Mitotically active crypt stem cells only","Enteric neurons","Intestinal lymphatic endothelial cells"],0,"Rotavirus damages mature villus absorptive cells, causing malabsorption while crypt regeneration may persist.","L63 pp.6–9"],["63","Canine parvoviral fibrinohemorrhagic enteritis","Why can canine parvovirus cause especially severe mucosal collapse?",["It kills proliferating crypt cells, impairing replacement of villus epithelium","It produces only a secretory toxin with intact crypts","It exclusively targets salivary glands","It causes congenital megacolon"],0,"Parvovirus targets dividing intestinal crypt cells, preventing normal renewal and compromising the epithelial barrier.","L63 pp.4–5"],["63","Feline panleukopenia enteritis","A young cat has enteritis with crypt necrosis and pronounced leukopenia. Which additional tissue tropism best explains the blood findings?",["Mitotically active hematopoietic cells","Mature hepatocytes only","Adult ameloblasts","Colonic enteric ganglia only"],0,"Feline panleukopenia virus affects proliferative crypt and hematopoietic cells, producing enteritis and marrow/lymphoid injury.","L63 p.5"],["64","Congenital aganglionic megacolon (lethal white foal syndrome)","A newborn white overo-pattern foal fails to pass meconium. The distal intestine is contracted, with proximal distention. Which developmental defect explains this?",["Absence of enteric ganglion cells in distal bowel","Loss of the intestinal epithelial basement membrane","Acquired gastric pyloric fibrosis","Lacteal lymphatic dilation"],0,"Congenital aganglionosis blocks coordinated distal intestinal propulsion, causing functional obstruction.","L64 pp.4,10"],["64","Histiocytic ulcerative colitis (Boxer colitis)","A young Boxer has chronic bloody large-bowel diarrhea and foamy macrophages in the colonic mucosa. Which diagnosis is most consistent?",["Histiocytic ulcerative colitis associated with invasive/adherent E. coli","Uncomplicated neonatal ETEC diarrhea","Rotavirus enteritis of villus tips","Congenital enamel hypoplasia"],0,"Breed association, colonic ulceration and marked foamy macrophage infiltration support histiocytic ulcerative colitis.","L64 pp.5–8"],["64","Idiopathic canine mucosal colitis","A dog has mucus, tenesmus and frequent small-volume feces. Which anatomic region is most implicated by this pattern?",["Colon and large bowel","Proximal small-intestinal villi exclusively","Esophageal mucosa","Salivary duct"],0,"Tenesmus, mucus and small-volume frequent feces are typical clues to large-intestinal disease.","L64 large-intestinal inflammation notes"],["65","Haemonchus contortus abomasal parasitism","A goat with marked anemia and dependent edema has thin red nematodes in the abomasum. Which mechanism best explains the edema?",["Blood feeding causes protein loss and reduced plasma oncotic pressure","Destruction of intestinal crypt cells increases osmotic glucose loss","Complete obstruction of salivary ducts","Developmental absence of enteric neurons"],0,"Blood feeding by Haemonchus can cause anemia and hypoproteinemia, leading to decreased oncotic pressure and edema.","L65 parasitology objectives; GI practice packet pp.5–8"],["65","Eimeria macusaniensis enteritis in camelids","An alpaca has suspected Eimeria macusaniensis enteritis despite negative routine fecal flotation. Which interpretation is best?",["Routine negative flotation does not exclude infection; high-specific-gravity techniques may be needed","Negative routine flotation proves absence of disease","The parasite can only infect canine crypt cells","The only diagnostic lesion is gastric ulcer fibrosis"],0,"E. macusaniensis has dense oocysts and a long prepatent period; routine flotation may be insensitive.","L65 p.7"],["65","Intestinal coccidiosis","Why can intestinal coccidiosis cause both epithelial injury and inflammation?",["Intracellular replication and rupture of enterocytes damage mucosa","Salivary ammonia directly destroys intestinal crypts","Isolated arteriolar dilation prevents intestinal motility","A true epithelial-lined cyst accumulates in the submucosa"],0,"Eimeria or Cystoisospora organisms replicate intracellularly, injuring and rupturing enterocytes.","L65 pp.4–11"],["66","Antemortem intestinal intussusception","What best distinguishes antemortem intestinal intussusception from a postmortem telescoping artifact?",["Congestion, hemorrhage, adhesions or ischemic necrosis with difficult reduction","Easy reduction with no vascular injury","Absence of all inflammation and tissue compromise","A congenital lack of enteric neurons"],0,"Antemortem telescoping often compromises venous return and progresses to hemorrhage and ischemic injury, whereas postmortem intussusception usually reduces easily without these changes.","L66 pp.10–11"],["66","Intestinal lymphangiectasia","A dog has protein-losing enteropathy and prominent white villous projections. Which histologic finding most directly supports intestinal lymphangiectasia?",["Dilated intestinal lacteals and lymphatics","Crypt-cell viral inclusions only","Absence of enteric ganglia","Ulcer edges with dense fibrosis"],0,"Dilated intestinal lacteals permit protein-rich lymph loss and can contribute to hypoproteinemia and edema.","L66 intestinal lymphangiectasia notes"],["66","Intestinal atresia","A neonatal calf has an occluded intestinal segment with a distended proximal bowel and failure to pass feces. Which diagnosis is most consistent?",["Congenital intestinal atresia","Acquired adult mucosal colitis","Focal feline calicivirus stomatitis","Chronic gastric ulceration"],0,"Intestinal atresia is a congenital absence or interruption of a patent lumen, producing obstruction soon after birth.","L66 pp.6–7"]];
let added=0,unmatched=[];
for(const [n,title,prompt,options,correctIndex,explanation,citation] of items){
 const lesson=lessons[n],section=lesson?.sections?.find(x=>x.title===title&&x.diseaseAtlas);
 if(!section){unmatched.push('L'+n+': '+title);continue}
 section.practiceQuestions=section.practiceQuestions||[];
 const id='vpq-gi-audit-'+n+'-'+String(items.filter(x=>x[0]===n).indexOf(items.find(x=>x[0]===n&&x[1]===title&&x[2]===prompt))+1).padStart(2,'0');
 if(section.practiceQuestions.some(x=>x.id===id))continue;
 section.practiceQuestions.push({id,prompt,options,correctIndex,explanation,source:'Instructor '+citation+' · '+title});
 added++;
}
const packetCases = [
  [
    "61",
    "Acute gastric ulceration",
    {
      "id": "gi-practice-case-1",
      "prompt": "The gastric mucosa in this dog has multiple sunken defects with red margins. Which gross description best captures their distribution and character?",
      "options": [
        "Multifocal to coalescing mucosal ulceration",
        "Diffuse thickening of otherwise intact folds",
        "Segmental full-thickness gastric infarction",
        "Solitary transmural perforation with serositis"
      ],
      "correctIndex": 0,
      "explanation": "Areas of mucosal loss are separated by intact mucosa, with adjacent foci merging in places. The key describes acute to subacute ulcers. The gross panel does not establish their cause or show a perforation.",
      "source": "GI practice packet, case 1, pages 3–4.",
      "courseReferenceImage": "pathology-course-photos/exam6/L61/practice-canine-stomach.jpg",
      "figureCaption": "GI practice packet, case 1, page 3. Opened canine stomach. Inspect the mucosal surface.",
      "verifiedImage": true,
      "needsFigure": true
    }
  ],
  [
    "61",
    "Acute gastric ulceration",
    {
      "id": "gi-practice-case-5",
      "prompt": "Several circular defects are visible in this bovine abomasum. Which feature supports mucosal ulceration over congestion alone?",
      "options": [
        "Dark red discoloration between intact folds",
        "Reddening confined to prominent vessels",
        "Depressed centers with distinct mucosal margins",
        "Diffuse reddening with a smooth luminal surface"
      ],
      "correctIndex": 2,
      "explanation": "The depressions indicate a loss of tissue. Their discrete margins and multifocal distribution support ulcerative abomasitis. The packet key describes an acute to subacute process and reports no tissue contraction.",
      "source": "GI practice packet, case 5, pages 13–14.",
      "courseReferenceImage": "pathology-course-photos/exam6/L61/practice-bovine-abomasum.jpg",
      "figureCaption": "GI practice packet, case 5, page 13. Opened bovine abomasum. Compare the centers and margins of the circular foci.",
      "verifiedImage": true,
      "needsFigure": true
    }
  ],
  [
    "65",
    "Haemonchus contortus abomasal parasitism",
    {
      "id": "gi-practice-case-2",
      "prompt": "The specimen is from a sheep with red nematodes in the abomasal contents. Which sequence best explains the intestinal pallor and gelatinous mesenteric fat in this case?",
      "options": [
        "Bile duct obstruction produces cholestasis and icteric fat",
        "Blood-feeding abomasal parasites produce anemia and protein loss",
        "Arterial occlusion produces a segmental hemorrhagic infarct",
        "Mucosal invasion produces fibrinonecrotic colitis and tenesmus"
      ],
      "correctIndex": 1,
      "explanation": "The packet identifies Haemonchus contortus. Blood feeding accounts for erythrocyte and plasma protein loss. The gross key describes anemia and serous atrophy of fat. Protein loss can also contribute to edema. The intestinal specimen alone cannot identify the parasite.",
      "source": "GI practice packet, case 2, pages 5–8.",
      "courseReferenceImage": "pathology-course-photos/exam6/L65/practice-ovine-intestine.jpg",
      "figureCaption": "GI practice packet, case 2, page 5. Ovine small intestine and mesentery. The abomasal findings are supplied in the question.",
      "verifiedImage": true,
      "needsFigure": true
    }
  ]
];
for(const [lecture,title,question] of packetCases){
 const section=lessons[lecture]?.sections?.find(s=>s.diseaseAtlas && s.title===title);
 if(!section){unmatched.push(question.id);continue}
 if(!section.practiceQuestions.some(q=>q.id===question.id)){
  section.practiceQuestions.push(question);
  added++;
 }
}
window.VPQ_PATH_EXAM6_MCQ_AUDIT={added,unmatched,scope:'Structured course-linked questions only; not a full objective-by-objective validation'};
})();