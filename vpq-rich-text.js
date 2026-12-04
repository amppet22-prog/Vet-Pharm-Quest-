/* Shared rich text for study questions (FLASHCARD_STUDY_REQUIREMENTS §1, §11).
   Authoring tokens: **bold**, *italic*, __underline__, ==highlight==, blank line = new paragraph.
   render(text) escapes everything first, then applies only these allow-listed tokens, so
   raw HTML in a question is shown as text, never executed.
   Editors: any textarea/input marked data-rich (or a known editor id) gets a toolbar
   (Bold, Italic, Underline, Highlight, Paragraph, Clear) and a live preview. */
window.VPQ_RICH=(function(){'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function inline(h){
 h=h.replace(/\*\*([^*\n](?:[^\n]*?[^*\n])?)\*\*/g,'<strong>$1</strong>');
 h=h.replace(/(^|[^*\w])\*([^*\s\n](?:[^*\n]*?[^*\s\n])?)\*(?=[^*\w]|$)/g,'$1<em>$2</em>');
 h=h.replace(/__([^_\n](?:[^\n]*?[^_\n])?)__/g,'<u>$1</u>');
 h=h.replace(/==([^=\n](?:[^\n]*?[^=\n])?)==/g,'<mark style="background:#fff1a8;color:#2b2b2b;padding:0 2px;border-radius:3px">$1</mark>');
 return h}
function render(text){
 const t=String(text??'').replace(/\r\n?/g,'\n');
 if(!/[*_=\n]/.test(t))return esc(t);
 return t.split(/\n{2,}/).map(p=>inline(esc(p)).replace(/\n/g,'<br>')).join('<br><br>');
}
function plain(text){return String(text??'').replace(/\*\*|__|==/g,'').replace(/(^|[^*])\*([^*\n]+)\*/g,'$1$2')}
// ---- editor toolbar ----
const TOOLS=[['b','<b>B</b>','Bold (**text**)'],['i','<i>I</i>','Italic (*text*)'],['u','<u>U</u>','Underline (__text__)'],['h','<mark style="background:#fff1a8">H</mark>','Highlight (==text==)'],['p','¶','New paragraph'],['c','✕ Clear','Remove formatting from the selection']];
const WRAP={b:'**',i:'*',u:'__',h:'=='};
const KNOWN=/^(?:e[1-5]ed|cyed|fined|e3ed)-(?:q|ex|back|cap|why|a)$/;
let lastOpt=null;
function bar(forId){return '<div class="vpqRichBar" role="toolbar" aria-label="Text formatting" data-rich-for="'+esc(forId||'')+'" style="display:flex;flex-wrap:wrap;gap:4px;margin:4px 0 2px">'+TOOLS.map(([k,l,t])=>'<button type="button" data-rich-tool="'+k+'" title="'+esc(t)+'" aria-label="'+esc(t)+'" style="min-width:36px;min-height:32px;padding:2px 8px;font-size:14px">'+l+'</button>').join('')+'</div>'}
function apply(el,tool){
 if(!el)return;const v=el.value,s=el.selectionStart??v.length,e=el.selectionEnd??v.length;let sel=v.slice(s,e),out,ns,ne;
 if(tool==='p'){out=v.slice(0,s)+'\n\n'+v.slice(e);ns=ne=s+2}
 else if(tool==='c'){const c=plain(sel);out=v.slice(0,s)+c+v.slice(e);ns=s;ne=s+c.length}
 else{const w=WRAP[tool];
  if(sel.startsWith(w)&&sel.endsWith(w)&&sel.length>=2*w.length){const inner=sel.slice(w.length,sel.length-w.length);out=v.slice(0,s)+inner+v.slice(e);ns=s;ne=s+inner.length}
  else{const lead=sel.match(/^\s*/)[0],trail=sel.match(/\s*$/)[0],core=sel.trim()||'text';out=v.slice(0,s)+lead+w+core+w+trail+v.slice(e);ns=s+lead.length+w.length;ne=ns+core.length}}
 el.value=out;el.focus();try{el.setSelectionRange(ns,ne)}catch(_){}
 el.dispatchEvent(new Event('input',{bubbles:true}));
}
function preview(el){const p=el.parentNode&&el.parentNode.querySelector(':scope > .vpqRichPreview[data-for="'+el.dataset.richId+'"]');if(p)p.innerHTML='<small style="color:#6b7a90">Preview:</small> '+(el.value.trim()?render(el.value):'<i style="color:#8a99ad">empty</i>')}
let n=0;
function enhance(root){
 (root||document).querySelectorAll('textarea[data-rich],textarea[id]').forEach(el=>{
  if(el.dataset.richReady||!(el.hasAttribute('data-rich')||KNOWN.test(el.id)))return;
  el.dataset.richReady='1';el.dataset.richId=el.dataset.richId||('r'+(++n));
  el.insertAdjacentHTML('beforebegin',bar(el.dataset.richId));
  if(/-(ex|why)$/.test(el.id)&&(+el.rows||0)<8)el.rows=8;
  el.insertAdjacentHTML('afterend','<div class="vpqRichPreview" data-for="'+el.dataset.richId+'" style="margin:4px 0 8px;padding:6px 8px;border:1px dashed #c9d8ec;border-radius:8px;background:#fbfcff;font-weight:400;font-size:13.5px;line-height:1.45"></div>');
  preview(el);
 });
 // multiple-choice option inputs share one toolbar that acts on the last-focused option
 const opts=(root||document).querySelectorAll('input[data-e1ed-opt],input[data-e2ed-opt],input[data-e3ed-opt],input[data-e4ed-opt],input[data-rich-opt]');
 opts.forEach(el=>el.setAttribute('autocomplete','off'));
 if(opts.length&&!document.querySelector('.vpqRichBar[data-rich-for="opts"]')){const lab=opts[0].closest('label')||opts[0];lab.insertAdjacentHTML('beforebegin',bar('opts').replace('aria-label="Text formatting"','aria-label="Answer-choice formatting"')+'<small style="display:block;color:#6b7a90;margin:0 0 2px">Click in an answer choice, select text, then format.</small>')}
}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-rich-tool]');if(!b)return;e.preventDefault();e.stopPropagation();
 const barEl=b.closest('.vpqRichBar'),id=barEl&&barEl.dataset.richFor;
 const el=id==='opts'?lastOpt:document.querySelector('textarea[data-rich-id="'+id+'"]');apply(el,b.dataset.richTool);if(el&&el.dataset.richId)preview(el)},true);
document.addEventListener('mousedown',e=>{if(e.target.closest&&e.target.closest('[data-rich-tool]'))e.preventDefault()},true); // keep the text selection
document.addEventListener('focusin',e=>{const t=e.target;if(t&&t.tagName==='INPUT'&&(t.matches('[data-e1ed-opt],[data-e2ed-opt],[data-e3ed-opt],[data-e4ed-opt],[data-rich-opt]')))lastOpt=t});
document.addEventListener('input',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.richId)preview(t)});
function start(){enhance(document);try{new MutationObserver(ms=>{for(const m of ms)if(m.addedNodes.length){enhance(document);break}}).observe(document.body,{childList:true,subtree:true})}catch(_){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
return {render,plain,enhance,apply};
})();
