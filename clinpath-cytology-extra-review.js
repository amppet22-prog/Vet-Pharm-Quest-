/* Cytology Exam 5 — extra review and device-local question drafts.
 * Source: student-supplied historical quiz (paraphrased); extra explanation:
 * Zachary & McGavin, Pathologic Basis of Veterinary Disease, Ch. 6 Table 6.4; eClinpath.
 * Existing quiz engine is single-select; matching/multiple-answer adapted to one-best-answer.
 * Draft questions are private to this device; not public/published or synced.
 */
(function(){'use strict';
const KEY='vpq-cytology-added-questions-v1';
const CATEGORIES={cell:'Cell ID',infl:'Name the inflammation',cat:'Neoplasm category',bugs:'Infectious agents',fluid:'Classify the fluid',art:'Artifact or real?',tech:'Technique & submission',extra:'Extra review'};
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const seeded=[
 ['q01','Should routine unstained cytopathology smears be heat-fixed before submitting them for staining and evaluation?','No; air-dry the slides before routine staining',['No; air-dry the slides before routine staining','Yes; briefly heat-fix to improve cell adhesion','Yes; immediately wet-fix in alcohol for all stains','Yes; expose slides to formalin vapor before shipping'],'Routine Romanowsky-type cytology smears are air-dried. Heating can distort cellular detail. Do not confuse cytology smears with microbiology preparation protocols.','tech'],
 ['q02','How should dried, unstained cytology slides be stored before routine submission?','Dry at room temperature',['Dry at room temperature','Refrigerated in an airtight slide holder','Frozen in a sealed rigid slide holder','Stored with formalin-fixed biopsy containers'],'Dry slides remain at room temperature in rigid protective holders. Condensation can affect staining; formalin fumes can damage cytologic staining. Liquid samples may need refrigeration if delayed.','tech'],
 ['q03','Which inflammatory pattern is characterized by macrophages and multinucleated giant cells?','Granulomatous',['Pyogranulomatous','Granulomatous','Purulent','Eosinophilic'],'Granulomatous inflammation is macrophage dominated and may contain multinucleated giant cells. Pyogranulomatous adds a substantial neutrophil component; histiocytic means mainly macrophages. Course terminology may overlap.','infl'],
 ['q04','Which pair of neoplastic categories most characteristically exfoliates in cohesive clusters or packets?','Epithelial and endocrine/neuroendocrine',['Epithelial and endocrine/neuroendocrine','Epithelial and round cell','Mesenchymal and endocrine/neuroendocrine','Mesenchymal and round cell'],'Epithelial cells form cohesive sheets/clusters; endocrine/neuroendocrine cells form packets, nests or rosettes. Their fragile cells may rupture, leaving naked nuclei. Naked nuclei describe an appearance, not a separate neoplastic cell lineage. Compare Zachary & McGavin Ch. 6 Table 6.4 and eClinpath.','cat'],
 ['q05','Which combination contains three cytologic criteria supporting malignancy?','Anisocytosis, anisokaryosis and increased mitotic activity',['Anisocytosis, anisokaryosis and increased mitotic activity','Anisocytosis, nuclear streaming and increased mitotic activity','Anisokaryosis, anisocytosis and nuclear streaming','Nuclear streaming, increased mitotic activity and anisokaryosis'],'Variation in cell size (anisocytosis), nuclear size (anisokaryosis), and increased/abnormal mitotic activity can support malignancy. Nuclear streaming is usually a smear artifact and not the same as genuine spindle-cell tissue architecture.','cat'],
 ['q06','Relative to a typical canine RBC, what is the approximate diameter of a small lymphocyte?','1–1.5 times RBC diameter',['1–1.5 times RBC diameter','2–2.5 times RBC diameter','3–3.5 times RBC diameter','4–4.5 times RBC diameter'],'A small lymphocyte is approximately RBC-sized or slightly larger, with dense chromatin and scant cytoplasm. These are relative diameters, not volume ratios.','cell'],
 ['q07','Why do typical mesenchymal tumors often yield less cellular aspirates than round-cell neoplasms?','Their cells adhere to extracellular matrix',['Their cells adhere to extracellular matrix','Their cells lack intercellular adhesion entirely','Their cytoplasm is uniformly fragile during smearing','Their cells routinely aggregate into cohesive sheets'],'Mesenchymal cells often remain anchored in extracellular matrix and exfoliate poorly, whereas many round-cell tumors exfoliate readily as discrete cells. There are exceptions.','cat'],
 ['q08','A clear abdominal effusion has 700 nucleated cells/µL and total protein 1.6 g/dL. How is it classified?','Transudate',['Transudate','Modified transudate','Exudate','Chylous effusion'],'Low cellularity and low protein support a transudate. Historical quiz thresholds: transudate <1,500 cells/µL and TP <2.5 g/dL; these are course-specific cutoffs, and current laboratory classification ranges can differ.','fluid'],
 ['q09','Abdominal fluid creatinine is 2.3 times the paired serum creatinine concentration. Which condition does this support?','Uroabdomen',['Uroabdomen','Bile peritonitis','Chylous effusion','Pure hemorrhagic effusion'],'An abdominal fluid-to-serum creatinine ratio at or above 2:1 strongly supports uroabdomen. Pair samples near the same time and evaluate the clinical situation.','fluid'],
 ['q10','Which pathogen may appear as unstained or negatively staining bacilli within macrophages on routine cytology?','Mycobacterium',['Mycobacterium','Blastomyces','Salmonella','Rhodococcus equi'],'Mycobacteria have mycolic acid-rich cell walls and may be poorly stained by routine Romanowsky stains. Acid-fast stains and appropriate laboratory tests help confirmation.','bugs']
];
function drafts(){try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(a)?a.filter(x=>x&&typeof x.q==='string'&&Array.isArray(x.o)):[]}catch(e){return []}}
function items(){return seeded.map(([id,q,a,o,ex,skill])=>({id:'cy:extra-'+id,q,a,o,ex,img:[],src:'Historical cytopathology quiz · extra study explanation',skill})).concat(drafts().map(x=>({...x,img:[],src:'Personal question · local draft'})))}
function sectionItems(){const groups={};for(const x of items()){(groups[x.skill]||(groups[x.skill]=[])).push(x)}return groups}
function formHtml(){const opts=Object.entries(CATEGORIES).map(([k,v])=>'<option value="'+k+'">'+E(v)+'</option>').join('');
 return '<p style="font-size:12px;color:#59677b">Add a single-answer multiple-choice question (four choices, one correct) to a skill section. It also appears in Mixed Practice automatically. Saved only in this browser, not published or synced.</p>'+
 '<div style="display:grid;gap:8px"><label>Section<select id="cyadd-section" style="display:block;width:100%">'+opts+'</select></label>'+
 '<label>Question<textarea id="cyadd-stem" rows="3" style="display:block;width:100%"></textarea></label>'+
 [0,1,2,3].map(i=>'<label>Choice '+(i+1)+'<input id="cyadd-opt'+i+'" style="display:block;width:100%" maxlength="300"></label>').join('')+
 '<label>One correct answer<select id="cyadd-key" style="display:block;width:100%">'+[0,1,2,3].map(i=>'<option value="'+i+'">Choice '+(i+1)+'</option>').join('')+'</select></label>'+
 '<label>Explanation and extra learning<textarea id="cyadd-ex" rows="4" style="display:block;width:100%"></textarea></label>'+
 '<button type="button" data-vpqcy="add-save">Save question locally</button></div>';
}
function saveFrom(root){const val=id=>String(root.querySelector('#'+id)?.value||'').trim(),q=val('cyadd-stem'),o=[0,1,2,3].map(i=>val('cyadd-opt'+i)),ex=val('cyadd-ex'),skill=val('cyadd-section'),k=Number(val('cyadd-key'));
 if(!q||o.some(x=>!x)||!ex||!CATEGORIES[skill]||!Number.isInteger(k)||k<0||k>3||new Set(o.map(x=>x.toLowerCase())).size!==4)return {ok:false,message:'Please provide a question, four distinct answers, a correct choice, and an explanation.'};
 const list=drafts(),id='cy:user-'+Date.now()+'-'+list.length;
 list.push({id,q,o,a:o[k],ex,skill});
 try{localStorage.setItem(KEY,JSON.stringify(list));return {ok:true,message:'Question saved on this device. It will appear in '+CATEGORIES[skill]+' and Mixed Practice.'}}catch(e){return {ok:false,message:'Local browser storage is unavailable; question not saved.'}}
}
window.VPQ_CYTOLOGY_EXTRA=Object.freeze({items,sectionItems,formHtml,saveFrom,count:()=>items().length});
})();
