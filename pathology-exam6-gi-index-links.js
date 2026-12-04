/* Curated source-index → detailed GI atlas links (L59–66).
   Append source-checked L60 sections before resolving links, preserving existing section indices and IDs. */
window.VPQ_PATH_EXAM6_INDEX_LINKS=(function(){
'use strict';
const peritonealSections=[
 {
  title:'Ascites (hydroperitoneum)',
  slides:'L60 slides 16–17',
  points:[
   ['Species / signalment','Any species. Look for evidence of congestive heart disease, loss of plasma protein, portal hypertension, or impaired lymphatic drainage.'],
   ['Etiology / cause','Increased hydrostatic pressure, reduced plasma oncotic pressure, and impaired lymphatic drainage can each contribute to fluid accumulation.'],
   ['Gross recognition','Free fluid in the abdominal cavity. Record the amount and appearance. Abdominal enlargement alone does not identify the fluid or its cause.'],
   ['Histopathology','Ascites has no defining microscopic tissue lesion. Sample tissues and fluid to investigate the suspected cause or concurrent inflammation.'],
   ['Pathogenesis — why','Fluid enters the peritoneal cavity faster than it is cleared. Right-sided venous congestion increases hydrostatic pressure. Albumin loss lowers plasma oncotic pressure, and impaired lymphatic flow decreases fluid removal.'],
   ['Do not confuse with','Peritonitis describes inflammation of the serosal lining. Free fluid can occur with or without that inflammation.'],
  ],
  flashcards:[['What mechanisms can explain ascites without peritoneal inflammation?','Increased hydrostatic pressure, reduced oncotic pressure, or impaired lymphatic drainage.']],
  practiceQuestions:[{
   id:'gi6-l60-ascites-pressure',
   prompt:'A dog with marked systemic venous congestion has abdominal effusion. Its serum albumin is within the reference interval. Which mechanism best accounts for the effusion?',
   options:['Increased hydrostatic pressure in congested vessels','Reduced plasma oncotic pressure from hypoalbuminemia','Increased peritoneal vascular permeability from serositis','Reduced lymphatic drainage from a focal obstruction'],
   correctIndex:0,
   explanation:'Systemic venous congestion increases hydrostatic pressure and favors fluid filtration. A normal albumin concentration argues against hypoalbuminemia as the primary mechanism. The history does not provide evidence of serositis or focal lymphatic obstruction.',
   source:'Pathology Lecture 60, slides 16–17. Related photograph from Lecture 37.',
   courseReferenceImage:'pathology-course-photos/exam3/L37/ascites-dog.jpg',
   referenceOnly:true
  }]
 },
 {
  title:'Peritonitis',
  slides:'L60 slide 21',
  points:[
   ['Species / signalment','Any species. Assess for serosal inflammation even when the clinical signs are subtle.'],
   ['Etiology / cause','Peritoneal inflammation has multiple possible causes. Evaluate nearby organs and consider an infectious or noninfectious source.'],
   ['Gross recognition','Assess the serosa and peritoneal fluid separately. Fibrin or adherent exudate on serosal surfaces supports inflammation.'],
   ['Histopathology','Inflammatory cells and exudate on the peritoneal surface support a diagnosis of peritonitis.'],
   ['Pathogenesis — why','A local or disseminated insult produces a serosal inflammatory response. Fluid analysis and culture can help characterize the lesion and investigate its cause.'],
   ['Do not confuse with','Ascites describes free abdominal fluid. Its presence alone does not establish peritoneal inflammation.'],
  ],
  flashcards:[['Why does ascites alone fail to establish a morphologic diagnosis of peritonitis?','Ascites describes free fluid. Peritonitis requires evidence of inflammation involving the peritoneal lining.']],
  practiceQuestions:[{
   id:'gi6-l60-serosal-inflammation',
   prompt:'At necropsy, an adult cow has free abdominal fluid. Which additional finding best supports a morphologic diagnosis of peritonitis?',
   options:['Clear fluid separates normally smooth serosal surfaces','Fibrin adheres to serosal surfaces with an inflammatory infiltrate','Edema expands the abdominal wall without serosal change','Chronic passive hepatic congestion accompanies the effusion'],
   correctIndex:1,
   explanation:'Adherent fibrin and an inflammatory infiltrate localize an inflammatory process to the peritoneum. Free fluid, peripheral edema, and passive hepatic congestion can develop without serosal inflammation.',
   source:'Pathology Lecture 60, slide 21.'
  }]
 }
];
const lesson60=window.VPQ_PATH_LECTURE_LEARN?.['60'];
for(const section of peritonealSections){
 if(lesson60?.sections&&!lesson60.sections.some(existing=>existing.title===section.title)){
  lesson60.sections.push({...section,diseaseAtlas:true,kind:'lesion',group:'Exam 6 · Peritoneal fluid and inflammation',organSystem:'Gastrointestinal'});
 }
}
const mapping={"59":{"Palatoschisis and cheiloschisis":["Palatoschisis (cleft palate)","Cheiloschisis (cleft lip)"],"Vesicular stomatitides":["Vesicular stomatitides — gross pattern"],"Feline chronic stomatitis and glossitis":["Feline chronic lymphoplasmacytic stomatitis"],"Feline eosinophilic granuloma complex":["Feline eosinophilic (indolent) lip ulcer"],"Oral neoplasia":["Feline oral squamous cell carcinoma","Canine malignant oral melanoma","Oral fibrosarcoma"],"Oral foreign bodies and dysphagia":["Oral foreign bodies and dysphagia — supplemental pattern"]},"60":{"Enamel hypoplasia versus discoloration":["Canine distemper-associated enamel hypoplasia","Enamel discoloration from tetracyclines or porphyrins"],"Sialolith, sialadenitis, sialocele and ranula":["Sialolithiasis — obstructive salivary calculi","Sialoadenitis — salivary gland inflammation","Salivary mucocele (sialocele)","Ranula — floor-of-mouth salivary swelling"],"Actinobacillosis (wooden tongue)":["Actinobacillus lignieresii pyogranulomatous glossitis (wooden tongue)"],"Ascites, fat necrosis and peritonitis":["Ascites (hydroperitoneum)","Pancreatic enzymatic fat necrosis","Nutritional steatitis (yellow fat disease)","Peritonitis"],"Esophagitis, choke and obstruction":["Candida esophagitis (thrush)","Equine esophageal impaction (choke)","Post-ulcerative esophageal stricture"],"Megaesophagus":["Persistent right aortic arch with cranial megaesophagus"],"Ptyalism and salivary gland disease":["Ptyalism vs pseudoptyalism — supplemental comparison"]},"61":{"Gastritis, erosions and gastric ulcers":["Gastric erosion — superficial mucosal injury","Acute gastric ulceration","Chronic gastric ulceration"],"Acute versus chronic gastric ulcers":["Acute gastric ulceration","Chronic gastric ulceration"],"Gastric dilatation-volvulus (GDV)":["Canine gastric dilatation-volvulus"],"Equine squamous versus glandular gastric disease":["Equine squamous gastric disease (ESGD)","Equine glandular gastric disease (EGGD)"],"Traumatic reticuloperitonitis":["Bovine traumatic reticuloperitonitis"],"Ruminal acidosis and rumenitis":["Rumen acidosis and secondary rumenitis"],"Ruminal tympany: primary versus secondary":["Primary frothy ruminal tympany","Secondary ruminal tympany"]},"62":{"Enterotoxigenic and septicemic colibacillosis":["Enterotoxigenic Escherichia coli enteritis (ETEC)","Septicemic neonatal colibacillosis"],"Edema disease of pigs":["Porcine edema disease (postweaning E. coli)"],"Salmonellosis":["Peracute septicemic salmonellosis","Acute fibrinonecrotic salmonellosis","Chronic porcine salmonellosis (button ulcers)"],"Clostridial enteritis":["Clostridial hemorrhagic enterotoxemia","Clostridium difficile-associated enterocolitis"],"Lawsonia-associated proliferative enteropathy":["Lawsonia intracellularis proliferative enteropathy in pigs","Equine Lawsonia proliferative enteropathy"],"Rhodococcus equi enteric disease":["Rhodococcus equi ileal Peyer patch enteritis"],"Paratuberculosis (Johne's disease)":["Johne disease (paratuberculosis)"],"Duodenitis-proximal jejunitis":["Equine proximal enteritis (DPJ)"],"Peracute hemorrhagic gastroenteritis":["Peracute hemorrhagic gastroenteritis of small dogs"],"Inflammatory bowel disease":["Chronic enteropathy (historical IBD) — supplemental framework"]},"63":{"Canine parvovirus and feline panleukopenia":["Canine parvoviral fibrinohemorrhagic enteritis","Feline panleukopenia enteritis"],"Rotavirus enteritis":["Group A rotaviral enteritis"],"Coronavirus enteritis":["Neonatal coronavirus enterocolitis","Canine coronavirus and rotavirus mild enteritis"],"Equine coronavirus":["Equine coronavirus enterocolitis"],"Transmissible gastroenteritis of pigs":["Porcine transmissible gastroenteritis (TGE)"],"Feline infectious peritonitis: effusive versus noneffusive":["Feline infectious peritonitis — effusive and noneffusive"]},"64":{"Congenital and acquired megacolon":["Congenital aganglionic megacolon (lethal white foal syndrome)","Acquired megacolon"],"Histiocytic ulcerative colitis":["Histiocytic ulcerative colitis (Boxer colitis)"],"Lethal white foal syndrome and aganglionosis":["Congenital aganglionic megacolon (lethal white foal syndrome)"],"Colitis X in horses":["Equine colitis X (acute severe typhlocolitis syndrome)"],"Equine large-colon displacement and volvulus":["Equine large-colon displacement and volvulus — supplemental comparison"],"Enterolith-related obstruction":["Equine enterolith-related obstruction — supplemental pattern"],"Rectal prolapse":["Rectal prolapse — supplemental gross pattern"],"Swine dysentery":["Swine dysentery — supplemental colitis pattern"]},"65":{"Coccidiosis and species-specific intestinal lesions":["Intestinal coccidiosis","Proliferative intestinal coccidiosis in small ruminants","Avian intestinal coccidiosis — lesion distribution"],"Cryptosporidiosis":["Cryptosporidium-associated enteritis"],"Giardiasis":["Giardia-associated malabsorptive diarrhea"],"Ascarid larval migration":["Ascaris suum larval migration (milk spots)","Parascaris-associated small intestinal impaction in foals"],"Hookworms and whipworms":["Hookworm hemorrhagic enteritis","Trichuris-associated typhlocolitis"],"Equine bots and Anoplocephala perfoliata":["Gasterophilus gastric bot infestation","Anoplocephala perfoliata-associated intussusception"],"Strongylus vulgaris":["Strongylus vulgaris verminous arteritis"],"Haemonchus contortus":["Haemonchus contortus abomasal parasitism"],"Potomac horse fever":["Potomac horse fever (Neorickettsia risticii)"]},"66":{"Atresia and intestinal developmental anomalies":["Intestinal atresia"],"Fistula versus diverticulum":["Intestinal fistula","Intestinal diverticulum"],"Antemortem versus postmortem intussusception":["Antemortem intestinal intussusception","Postmortem intestinal intussusception"],"Herniation, incarceration and strangulation":["Intestinal herniation with incarceration and strangulation"],"Equine ileal hypertrophy and eosinophilic enteritis":["Equine ileal muscular hypertrophy","Idiopathic focal eosinophilic enteritis of horses"],"Drug-associated and cantharidin injury":["Equine right dorsal colitis associated with NSAIDs","Cantharidin toxicity in horses"],"Gastrointestinal neoplasms":["Gastric adenocarcinoma of dogs","Intestinal adenocarcinoma of dogs","Gastrointestinal malignant lymphoma","Small intestinal gastrointestinal stromal tumor (GIST)"],"Obstruction and impaction":["Intestinal obstruction and impaction — supplemental framework"],"Ileus and intestinal displacement":["Functional ileus vs intestinal displacement — supplemental comparison"],"Volvulus versus torsion":["Volvulus versus torsion — supplemental terminology"]}};
function links(lecture,topic){
 const l=String(lecture),names=mapping[l]?.[topic]||[];
 const sections=window.VPQ_PATH_LECTURE_LEARN?.[l]?.sections||[];
 return names.map(title=>{
  const index=sections.findIndex(s=>s.diseaseAtlas&&s.title===title);
  return index>=0?{title,index}:null;
 }).filter(Boolean);
}
function status(){
 let indexed=0,connected=0,edges=0;
 for(const [lecture,topics] of Object.entries(mapping)){
  for(const topic of Object.keys(topics)){
   indexed++;
   const found=links(lecture,topic);
   if(found.length){connected++;edges+=found.length}
  }
 }
 return {mappedIndexTopics:indexed,connectedTopics:connected,atlasLinks:edges};
}
return Object.freeze({links,status});
})();