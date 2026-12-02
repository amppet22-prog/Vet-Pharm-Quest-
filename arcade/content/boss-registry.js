/* Stable boss families. Art paths remain null until approved crops are installed and verified. */
(function(root){
'use strict';
const families=[
 ['BB01','Bacillus Baron','bug-battles','Bacterial rods'],
 ['BB02','Viral Villain','bug-battles','Viruses'],
 ['BB03','Parasite Prince','bug-battles','Parasites'],
 ['BB04','Cocci Commander','bug-battles','Cocci'],
 ['BB05','Fungal Fiend','bug-battles','Fungi'],
 ['BB06','Protozoan Phantom','bug-battles','Protozoa'],
 ['PP01','Crimson Chaos','pathology-pursuit','Erythrocytes'],
 ['PP02','Neoplasia Nemesis','pathology-pursuit','Neoplasia'],
 ['PP03','Gastric Gremlin','pathology-pursuit','Gastric pathology'],
 ['PP04','Renal Rogue','pathology-pursuit','Renal pathology'],
 ['PP05','Hepatic Havoc','pathology-pursuit','Hepatic pathology'],
 ['PP06','Coagulation Colossus','pathology-pursuit','Hemostasis'],
 ['PP07','Leukocyte Legion','pathology-pursuit','Leukocytes'],
 ['PP08','Cellular Shapeshifter','pathology-pursuit','Cellular morphology'],
 ['PF01','Pain Phantom','pharma-fighters','Analgesia'],
 ['PF02','Inflammation Inferno','pharma-fighters','Inflammation'],
 ['PF03','Glucose Goblin','pharma-fighters','Glucose regulation'],
 ['PF04','Cardiac Catastrophe','pharma-fighters','Cardiovascular pharmacology'],
 ['PF05','Neuro Nemesis','pharma-fighters','Neurologic pharmacology']
].map(([id,name,mode,topic])=>Object.freeze({id,name,mode,topic,artPath:null,assetStatus:'pending-install',archived:false}));
const byId=Object.freeze(Object.fromEntries(families.map(b=>[b.id,b])));
const api=Object.freeze({families:Object.freeze(families),get:id=>Object.hasOwn(byId,id)?byId[id]:null});
if(typeof module==='object'&&module.exports)module.exports=api;else root.VPQArcadeBosses=api;
})(typeof globalThis==='object'?globalThis:this);
