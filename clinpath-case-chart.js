/* Clinical Pathology · shared patient chart for unit cases (Exams 1–4, cytology, final).
   Renders a case's history in the referral-patient layout: a collapsible History & physical exam box,
   then "Ancillary testing" tables (Test / Patient / Reference, abnormal values bold with an arrow).
   Input: a case with `history` text (prose, then lab panels written as "CBC: HCT 32% (37–60) · …"),
   or explicit `panels:[{name,rows:[[test,value,ref]]}]`. Anything that does not parse stays as text,
   so no case loses information. Display only — no saves, no scoring. */
(function(){
'use strict';
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CSS='.cpc{margin:0 0 8px}.cpc details{border:1px solid #cddbea;border-radius:11px;background:#fff;margin:6px 0;overflow:hidden}'+
'.cpc summary{padding:9px 12px;cursor:pointer;font-weight:900;color:#315b80;background:#f2f7fc;font-size:15px;list-style-position:inside}'+
'.cpc details[open]>summary{border-bottom:1px solid #d4e1ed}.cpc .cpcb{padding:9px 12px}.cpc .cpcb p{margin:3px 0}'+
'.cpc h4{margin:10px 2px 4px;font-size:15px;color:#235f79}.cpc .cpcgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px;align-items:start}'+
'.cpc .cpcgrid details{margin:0}.cpc .cpcgrid summary{background:#e6f4fa;color:#235f79}'+
'.cpc table{border-collapse:collapse;width:100%;font-size:14px;line-height:1.28}.cpc th{background:#eaf2fa;text-align:left;padding:6px 8px;font-size:13px}'+
'.cpc td{padding:5px 8px;border-bottom:1px solid #dce8f0;text-align:left;vertical-align:top}.cpc td.ab{font-weight:900;color:#7a1f35}'+
'.cpc .cpcnote{font-size:13px;color:#4d6178;margin:6px 2px}.cpc ul{margin:4px 0 0 18px;padding:0}.cpc li{margin:2px 0}';
let styled=false;
function style(){if(styled||typeof document==='undefined'||!document.head)return;styled=true;const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s)}

/* Panel labels the cases use. Order matters only for display names. */
const LABEL=/(^|[.;]\s+|\s)((?:CBC|Hemogram|Erythrogram|Leukogram|Chem(?:istry)?(?: panel)?|Biochemistry|Electrolytes|Blood gas(?: \([^)]*\))?|Venous blood gas|Arterial blood gas|UA(?: \([^)]*\))?|Urinalysis(?: \([^)]*\))?|Urine(?: \([^)]*\))?|Coag(?:ulation)?(?: panel)?|Coags|Hemostasis|Endocrine|Thyroid(?: panel)?|Fluid(?: analysis)?|Effusion|Abdominal fluid|Pleural fluid|Peritoneal fluid|Cytology|Smear|Blood smear|Specialized(?: tests)?|Other tests|Additional tests|Bile acids|Serum|Plasma|PE|Exam|Physical exam)):\s/g;
const PANEL_NAMES={PE:'Physical exam',Exam:'Physical exam','Physical exam':'Physical exam'};
const isPE=n=>/^(PE|Exam|Physical exam)$/.test(n);

function splitItems(body){
 // split on " · " first, then on ", " when the next chunk starts a new "Name number" pair
 const out=[];
 body.split(/\s+·\s+/).forEach(seg=>{
  seg=seg.trim().replace(/[.;]\s*$/,'');if(!seg)return;
  if(/\.\s+[A-Z]/.test(seg)){seg.split(/\.\s+(?=[A-Z])/).forEach(x=>{x=x.trim().replace(/[.;]\s*$/,'');if(x)out.push(...splitItems(x))});return}
  const parts=seg.split(/,\s+(?=[A-Za-zα-ωΑ-Ω][A-Za-z0-9α-ωΑ-Ω₀-₉⁺⁻²³ /:.'’-]{0,24}\s[<>≈~]?\d)/);
  parts.forEach(p=>{p=p.trim();if(p)out.push(p)});
 });
 return out;
}
const NUM=/^([<>≤≥≈~]?\s?-?\d[\d,]*(?:\.\d+)?(?:\s?[–-]\s?\d[\d,]*(?:\.\d+)?)?)/;
function parseItem(t){
 // "WBC 28.7 (4.0–15.5)", "Na 137 ↓ (144–160)", "MCV 52 fL (↑; 1-day RI 36–46)", "glucose 41 ↓", "Resting cortisol <0.5 µg/dL"
 const m=t.match(/^(.+?)\s+([<>≤≥≈~]?\s?-?\d[\d,]*(?:\.\d+)?(?:\s?[–-]\s?\d[\d,]*(?:\.\d+)?)?)(.*)$/);
 if(!m)return null;
 let name=m[1].trim(),val=m[2].trim(),rest=m[3]||'';const sp=name.lastIndexOf('. ');if(sp>=0)name=name.slice(sp+2);
 if(name.length>40||/\d{3,}/.test(name))return null;
 let unit='',ref='',flag='',extra='';
 const um=rest.match(/^\s*((?:×\s?10\S*|x10\S*|%|fL|pg|g\/dL|mg\/dL|µg\/dL|ug\/dL|ng\/mL|mmol\/L|mEq\/L|U\/L|IU\/L|\/µL|\/uL|\/hpf|\/lpf|s|sec|mOsm\/kg|mm\s?Hg|mmHg|g\/L|µmol\/L|pmol\/L|nmol\/L|°[CF]|K\/µL)(?:\/\S+)?)/);
 if(um){unit=um[1];rest=rest.slice(um[0].length)}
 const ar=rest.match(/^\s*([↑↓]+)/);if(ar){flag=ar[1];rest=rest.slice(ar[0].length)}
 const pm=rest.match(/^\s*\(([^)]*)\)/);
 if(pm){
  let inside=pm[1].trim();rest=rest.slice(pm[0].length);
  const a=inside.match(/^([↑↓]+|N)(?=[;,\s]|$)[;,]?\s*(.*)$/);
  if(a){if(a[1]!=='N')flag=flag||a[1];inside=a[2]}
  if(/^(RI\s*)?[<>≤≥]?\s?-?\d/.test(inside)||/\bRI\b/.test(inside))ref=inside.replace(/^RI\s*/,'');else if(inside)extra=inside;
 }
 rest=rest.trim().replace(/^[,;]\s*/,'');
 if(rest)extra=(extra?extra+'; ':'')+rest;
 // numeric check against a simple "a–b" reference
 if(!flag&&ref){const r=ref.match(/(-?\d[\d,]*(?:\.\d+)?)\s?[–-]\s?(-?\d[\d,]*(?:\.\d+)?)/),v=parseFloat(val.replace(/[<>≤≥≈~,\s]/g,''));
  if(r&&!isNaN(v)){const lo=parseFloat(r[1].replace(/,/g,'')),hi=parseFloat(r[2].replace(/,/g,''));if(v<lo)flag='↓';else if(v>hi)flag='↑'}}
 return {name:/^[a-z][a-z]/.test(name)?name[0].toUpperCase()+name.slice(1):name,value:(val+(unit?' '+unit:'')).trim(),flag,ref,extra};
}
function parse(text){
 text=String(text||'').trim();
 const marks=[];let m;LABEL.lastIndex=0;
 while((m=LABEL.exec(text))){marks.push({at:m.index+m[1].length,name:m[2],start:m.index+m[0].length})}
 let prose='',chunks=[];
 if(marks.length){prose=text.slice(0,marks[0].at).trim();marks.forEach((k,i)=>chunks.push({name:k.name,body:text.slice(k.start,i+1<marks.length?marks[i+1].at:text.length).trim()}))}
 else{
  // no labels: the lab list starts at the first sentence that contains " · "
  const dot=text.indexOf(' · ');
  if(dot<0)return {prose:text,pe:'',panels:[],loose:[]};
  const cut=Math.max(text.lastIndexOf('. ',dot),text.lastIndexOf('; ',dot));
  prose=cut>=0?text.slice(0,cut+1).trim():'';chunks.push({name:'Laboratory results',body:(cut>=0?text.slice(cut+2):text).trim()});
 }
 let pe='';const panels=[],loose=[];
 chunks.forEach(ch=>{
  if(isPE(ch.name)){pe=(pe?pe+' ':'')+ch.body;return}
  const rows=[],notes=[];
  if(!/·/.test(ch.body)&&!NUM.test(ch.body.replace(/^\D+/,''))){notes.push(ch.body);}
  else splitItems(ch.body).forEach(it=>{const r=parseItem(it);if(r)rows.push(r);else notes.push(it)});
  panels.push({name:PANEL_NAMES[ch.name]||ch.name,rows,notes});
 });
 return {prose,pe,panels,loose};
}
function table(p,open){
 const rows=p.rows.map(r=>{const ab=!!r.flag;return '<tr><td>'+E(r.name)+(r.extra?'<div style="font-size:12px;color:#5b6d80">'+E(r.extra)+'</div>':'')+'</td><td class="'+(ab?'ab':'')+'">'+E(r.value)+(ab?' '+E(r.flag):'')+'</td><td>'+E(r.ref||'')+'</td></tr>'}).join('');
 return '<details '+(open?'open':'')+'><summary>'+E(p.name)+'</summary><div class="cpcb">'+
  (rows?'<table><thead><tr><th>Test</th><th>Patient</th><th>Reference</th></tr></thead><tbody>'+rows+'</tbody></table>':'')+
  (p.notes&&p.notes.length?'<p class="cpcnote"><b>'+(rows?'Also reported':'Findings')+':</b></p><ul>'+p.notes.map(n=>'<li>'+E(n)+'</li>').join('')+'</ul>':'')+'</div></details>';
}
/* c: case object. o: {title:'History and physical examination', species, src, extraHtml} */
function render(c,o){
 style();o=o||{};
 const P=c.panels&&c.panels.length?{prose:c.history||'',pe:c.exam||'',panels:c.panels.map(p=>({name:p.name,rows:(p.rows||[]).map(r=>Array.isArray(r)?{name:r[0],value:r[1],ref:r[2]||'',flag:r[3]||'',extra:r[4]||''}:r),notes:p.notes||[]})),loose:[]}:parse(c.history);
 const sig=o.species!==undefined?o.species:(c.species||'');
 let h='<div class="cpc"><details open><summary>🐾 '+E(o.title||'History and physical examination')+'</summary><div class="cpcb">'+
  (sig?'<p><b>Signalment:</b> '+E(sig)+'</p>':'')+
  (P.prose?'<p><b>History:</b> '+E(P.prose)+'</p>':'')+
  (P.pe?'<p><b>Exam:</b> '+E(P.pe)+'</p>':'')+
  (o.src?'<p style="font-size:12px;color:#6b7b8c;margin-top:6px">Source: '+E(o.src)+'</p>':'')+
  (o.extraHtml||'')+'</div></details>';
 if(P.panels.length)h+='<h4>🧪 Ancillary testing</h4><div class="cpcgrid">'+P.panels.map((p,i)=>table(p,true)).join('')+'</div>';
 return h+'</div>';
}
/* Phone polish (Dec 2026): unit navigation buttons break between words, not inside them ("Previo|us"); table headers stay on one line. */
try{if(!document.getElementById('vpq-cpchart-css')){const s=document.createElement('style');s.id='vpq-cpchart-css';s.textContent='#modalBody button[data-vpqe1],#modalBody button[data-vpqe2],#modalBody button[data-vpqe3],#modalBody button[data-vpqe4],#modalBody button[data-vpqcy],#modalBody button[data-vpqfin]{overflow-wrap:normal;word-break:keep-all}#modalBody .cpc th{white-space:nowrap}';document.head.appendChild(s)}}catch(e){}
window.VPQ_CP_CHART={render,parse};
})();
