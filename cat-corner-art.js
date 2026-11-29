/* Vet Pharm Quest · approved 2.5D feline lounge. Background is vector art;
   the existing stations, owned decor overlays, avatar and behavior lessons remain separate. */
(function(){
'use strict';
window.VPQ_CAT_CORNER_ART=function(){
let s=`<svg class="vpqWingArt" viewBox="0 0 1000 500" preserveAspectRatio="none" role="img" aria-label="Cozy cat-friendly veterinary lounge with elevated bridges, climbing structures, hideouts, puzzle toys and a safe window seat">
<defs>
 <linearGradient id="catWall3" x2="0" y2="1"><stop stop-color="#fff2f1"/><stop offset="1" stop-color="#edd8ec"/></linearGradient>
 <linearGradient id="catFloor3" x2="0" y2="1"><stop stop-color="#f9e0d8"/><stop offset="1" stop-color="#d8bbce"/></linearGradient>
 <linearGradient id="catWood3" x2="0" y2="1"><stop stop-color="#f7d5a4"/><stop offset="1" stop-color="#b97d5b"/></linearGradient>
 <linearGradient id="catPurple3" x2="0" y2="1"><stop stop-color="#e2c0ef"/><stop offset="1" stop-color="#ad83c2"/></linearGradient>
 <filter id="catDrop3" x="-20%" y="-30%" width="150%" height="170%"><feDropShadow dx="1" dy="4" stdDeviation="3" flood-color="#674c6c" flood-opacity=".24"/></filter>
</defs>
<rect width="1000" height="500" fill="url(#catWall3)"/>
<polygon points="0,0 1000,0 946,60 53,60" fill="#fff8f7"/>
<polygon points="0,0 53,60 53,342 0,411" fill="#dbc1d3"/>
<polygon points="1000,0 946,60 946,342 1000,411" fill="#dbc1d3"/>
<rect x="53" y="61" width="893" height="286" fill="url(#catWall3)"/>
<polygon points="53,347 946,347 1000,500 0,500" fill="url(#catFloor3)"/>
<path d="M53 349H946M53 349L0 500M946 349L1000 500M252 349L207 500M500 348V500M748 349L789 500M0 416H1000M0 463H1000" fill="none" stroke="#ffeff5" stroke-width="3" opacity=".75"/>
<path d="M53 347H946" stroke="#bd98b8" stroke-width="9"/>
<!-- suspended string lighting -->
<path d="M50 94Q255 136 460 92T948 90" fill="none" stroke="#a681a2" stroke-width="3"/>
<g fill="#ffe9b2" stroke="#f5caa0" stroke-width="2">
`;
for(let i=0;i<15;i++){const x=66+i*63,y=Math.round(96+22*Math.sin(i*.55));s+=`<circle cx="${x}" cy="${y}" r="7"/>`}
s+=`</g>
<!-- inset rear window and cushioned reading nook -->
<g filter="url(#catDrop3)">
 <rect x="787" y="126" width="168" height="183" rx="15" fill="#f3faff" stroke="#be9bb8" stroke-width="9"/>
 <rect x="800" y="138" width="141" height="153" rx="7" fill="#b8e4ee"/>
 <path d="M802 233Q841 181 876 220Q902 187 941 215V292H802Z" fill="#afd2ab"/>
 <path d="M869 138v155M800 211h141" stroke="#fff4fa" stroke-width="8"/>
 <circle cx="912" cy="173" r="21" fill="#fff3c1"/>
 <path d="M778 318h183" stroke="#d8a9a2" stroke-width="12" stroke-linecap="round"/>
 <rect x="791" y="314" width="163" height="50" rx="8" fill="#ddaeac" stroke="#b783a0" stroke-width="4"/>
 <rect x="797" y="305" width="154" height="28" rx="13" fill="#f5cbdc"/>
 <path d="M800 311q20-17 35 0v17h-35ZM914 310q20-15 36 0v17h-36Z" fill="#fff0e4"/>
</g>
<!-- room title above climbing system -->
<g filter="url(#catDrop3)">
 <path d="M395 67l15-20 24 16M605 67l-15-20-24 16" fill="#f6d8ae" stroke="#af8b87" stroke-width="4"/>
 <rect x="382" y="71" width="240" height="61" rx="23" fill="#fff4e0" stroke="#c8989b" stroke-width="5"/>
 <text x="502" y="99" font-family="Arial" font-size="23" font-weight="900" text-anchor="middle" fill="#86618b">THE COZY CAT</text>
 <text x="502" y="119" font-family="Arial" font-size="18" font-weight="900" text-anchor="middle" fill="#ad82a6">LOUNGE ♡</text>
</g>
<!-- wall steps, cat bridges and elevated climbing path -->
<g filter="url(#catDrop3)" stroke-linecap="round" stroke-linejoin="round">
 <path d="M93 260h74M135 222h60M173 187h72M240 158h91" stroke="#b07b61" stroke-width="10"/>
 <path d="M97 253h70M137 215h59M173 180h70M243 150h85" stroke="#ffd8a9" stroke-width="9"/>
 <path d="M314 156Q355 184 397 154" stroke="#c28b69" stroke-width="8" fill="none"/>
 <path d="M314 148Q355 176 397 146" stroke="#ffe2b7" stroke-width="6" fill="none"/>
 <path d="M314 154v-14M327 162v-17M340 169v-18M353 170v-19M366 166v-18M380 159v-17M393 152v-14" stroke="#a97962" stroke-width="2"/>
 <path d="M631 159Q671 186 723 156" stroke="#be8b72" stroke-width="9" fill="none"/>
 <path d="M630 151Q673 179 721 148" stroke="#f5dbb7" stroke-width="6" fill="none"/>
 <path d="M636 160v-18M652 169v-18M671 174v-19M689 172v-18M706 163v-16" stroke="#a97962" stroke-width="2"/>
 <path d="M730 190h51M756 225h38M723 267h69" stroke="#b9856f" stroke-width="11"/>
 <path d="M732 183h49M757 218h37M725 260h67" stroke="#ffdda9" stroke-width="9"/>
</g>
<!-- left hideout: cat-ear shaped enclosed bed -->
<g filter="url(#catDrop3)">
 <path d="M88 346V274Q88 247 120 232L133 206L161 224Q192 214 221 226L247 206L263 235Q289 251 289 275V347Z" fill="#f6d4b8" stroke="#c18f9e" stroke-width="6"/>
 <path d="M107 337v-58Q107 249 146 249h91q35 0 35 30v58Z" fill="#876a9d" stroke="#e0bbd8" stroke-width="5"/>
 <ellipse cx="192" cy="331" rx="83" ry="19" fill="#f5bdd7"/>
 <ellipse cx="195" cy="324" rx="62" ry="12" fill="#fce2ec"/>
</g>
<!-- sturdy multi-level cat tree with sisal posts and cushioned steps -->
<g filter="url(#catDrop3)">
 <path d="M373 363v-181M489 360V162M592 354V186" stroke="#b78e61" stroke-width="27"/>
 <path d="M373 363v-181M489 360V162M592 354V186" stroke="#efd6a2" stroke-width="18" stroke-dasharray="4 4"/>
 <rect x="338" y="170" width="111" height="16" rx="8" fill="#c49bca" stroke="#a180b5" stroke-width="4"/>
 <rect x="434" y="137" width="127" height="16" rx="8" fill="#d3a1d7" stroke="#a180b5" stroke-width="4"/>
 <rect x="542" y="198" width="104" height="16" rx="8" fill="#c49bca" stroke="#a180b5" stroke-width="4"/>
 <rect x="327" y="277" width="113" height="16" rx="8" fill="#d4acd9" stroke="#a180b5" stroke-width="4"/>
 <rect x="445" y="263" width="118" height="16" rx="8" fill="#d4acd9" stroke="#a180b5" stroke-width="4"/>
 <rect x="435" y="299" width="107" height="72" rx="9" fill="url(#catWood3)" stroke="#b98c80" stroke-width="5"/>
 <path d="M467 358v-22q0-20 22-20t22 20v22Z" fill="#735675"/>
 <ellipse cx="489" cy="362" rx="72" ry="11" fill="#b884ac"/>
 <path d="M401 352l69-66" stroke="#dba976" stroke-width="12"/>
 <path d="M406 353l70-68" stroke="#f8dfb4" stroke-width="6"/>
</g>
<!-- quiet cubbies, mushroom hide, tunnel, and basket -->
<g filter="url(#catDrop3)">
 <path d="M648 334q5-58 74-58q66 0 70 58Z" fill="#eb99aa" stroke="#b7819f" stroke-width="5"/>
 <ellipse cx="720" cy="309" rx="65" ry="19" fill="#f7bed0"/>
 <path d="M681 355v-43q0-22 35-22t35 22v43" fill="#f7e4cb" stroke="#ca9cab" stroke-width="5"/>
 <ellipse cx="718" cy="355" rx="35" ry="14" fill="#f3bbd8"/>
 <rect x="564" y="326" width="80" height="48" rx="23" fill="#ad89c7" stroke="#8969a5" stroke-width="6"/>
 <ellipse cx="569" cy="351" rx="21" ry="26" fill="#695585" stroke="#e0bfe4" stroke-width="5"/>
 <ellipse cx="630" cy="351" rx="13" ry="22" fill="#6d5889" stroke="#e0bfe4" stroke-width="4"/>
 <ellipse cx="318" cy="381" rx="72" ry="27" fill="#d9a8b8" stroke="#bf8a90" stroke-width="6"/>
 <ellipse cx="318" cy="374" rx="60" ry="18" fill="#ffe1dc"/>
</g>
<!-- Anchored climbing furniture: brackets, recessed hide openings and soft washable landings -->
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <path d="M346 188v15M438 188v15M450 153v13M551 154v13M549 214v15M637 214v15" stroke="#a88599" stroke-width="3"/>
 <path d="M349 199h17M435 199h-14M553 224h16M629 224h-16" stroke="#e8cddd" stroke-width="4"/>
</g>
<!-- Separate, wall-fixed upper cat hide with partial privacy and a lookout -->
<g filter="url(#catDrop3)" transform="translate(95 0)">
 <path d="M561 92l10-18h51l12 18v42h-73Z" fill="#e7c4d7" stroke="#b58ba8" stroke-width="4"/>
 <path d="M578 128v-19q0-13 19-13t19 13v19Z" fill="#7a598b"/>
 <ellipse cx="597" cy="131" rx="30" ry="7" fill="#efbfd9"/>
 <path d="M565 91h64" stroke="#f8e2ed" stroke-width="3"/>
</g>
<!-- Cozy washable soft bedding and a clear deep tunnel portal -->
<path d="M650 353q27-10 54 1" fill="none" stroke="#f8e0d9" stroke-width="5" opacity=".85"/>
<ellipse cx="569" cy="352" rx="12" ry="20" fill="none" stroke="#e8c9ef" stroke-width="2.5" opacity=".85"/>
<!-- easy-to-understand cat enrichment objects, low on the floor -->
<g filter="url(#catDrop3)">
 <ellipse cx="500" cy="449" rx="214" ry="35" fill="#e9bfd7" stroke="#bd96ca" stroke-width="7"/>
 <ellipse cx="500" cy="445" rx="190" ry="28" fill="none" stroke="#fff6f6" stroke-width="4" stroke-dasharray="7 11"/>
 <ellipse cx="502" cy="442" rx="16" ry="10" fill="#b18ac7"/><circle cx="482" cy="432" r="7" fill="#b18ac7"/><circle cx="494" cy="426" r="7" fill="#b18ac7"/><circle cx="509" cy="426" r="7" fill="#b18ac7"/><circle cx="522" cy="432" r="7" fill="#b18ac7"/>
 <ellipse cx="552" cy="393" rx="37" ry="13" fill="#a782cc" stroke="#8c69ad" stroke-width="4"/>
 <ellipse cx="553" cy="387" rx="30" ry="8" fill="#ffe6c4"/>
 <rect x="542" y="365" width="22" height="20" rx="8" fill="#b990e1"/>
 <ellipse cx="553" cy="360" rx="27" ry="10" fill="#c6a0ed" stroke="#8c69ad" stroke-width="3"/>
 <circle cx="575" cy="381" r="5" fill="#f6ba75"/><circle cx="534" cy="389" r="4" fill="#a8dcbd"/>
 <circle cx="367" cy="402" r="15" fill="#f0b866" stroke="#d79875" stroke-width="4"/>
 <path d="M357 395l19 16M376 395l-19 16" stroke="#fff4e7" stroke-width="3"/>
 <path d="M643 400q16-29 42-10" stroke="#a67fbd" stroke-width="5" fill="none"/>
 <path d="M666 389l14 9-16 6Z" fill="#e7a7cc"/>
 <rect x="712" y="391" width="76" height="14" rx="7" fill="#ebc397" stroke="#c49484" stroke-width="3"/>
 <circle cx="727" cy="398" r="5" fill="#ad8ac7"/><circle cx="746" cy="398" r="5" fill="#9ac9b9"/><circle cx="765" cy="398" r="5" fill="#d79e9d"/>
</g>
<!-- plant pots flanking climbing space, away from play walking lane -->
<g filter="url(#catDrop3)">
 <path d="M304 297h46l-7 32h-32Z" fill="#dfaead" stroke="#bd8e9d" stroke-width="3"/>
 <path d="M327 301q-32-38-15-54q23 11 15 54M327 301q31-41 43-28q-3 19-43 28M327 301q-5-46 17-50q10 26-17 50" fill="#82b99b" stroke="#6f9e87" stroke-width="3"/>
 <path d="M737 281h35l-5 22h-27Z" fill="#e7b9a3" stroke="#bc8b86" stroke-width="2"/>
 <path d="M753 281q-23-37-10-40q20 9 10 40M754 281q17-41 29-32q-1 22-29 32" fill="#82b99b" stroke="#6f9e87" stroke-width="2"/>
</g>
<!-- illustrated upper-room additions from approved lounge concept: usable-looking wall cubbies and a rope hammock, away from floor controls -->
<g filter="url(#catDrop3)">
 <!-- wall-mounted enclosed cubby at left, integrated with the climbing steps -->
 <path d="M158 171l11-15h59l11 15v48h-81Z" fill="#e9c8b8" stroke="#b88e9c" stroke-width="4"/>
 <path d="M175 211v-19q0-16 22-16t22 16v19Z" fill="#82628e" stroke="#ccafd1" stroke-width="4"/>
 <ellipse cx="198" cy="209" rx="22" ry="8" fill="#dcb0d0"/>
 <!-- suspended hammock supported by two existing structural wall points -->
 <path d="M253 213L309 230L361 210" fill="none" stroke="#b58396" stroke-width="4"/>
 <path d="M252 213Q303 268 360 211Q308 258 252 213Z" fill="#e0b2d3" stroke="#ba8ead" stroke-width="3"/>
 <path d="M254 214L260 192M357 212L355 194" stroke="#b3889c" stroke-width="3"/>
 <!-- upper right wall cube hide connected to existing cat wall steps -->
 <path d="M709 196l12-20h54l11 20v58h-77Z" fill="#f5cfaf" stroke="#c49a99" stroke-width="4"/>
 <path d="M727 245v-23q0-20 20-20t20 20v23Z" fill="#946c9b"/>
 <ellipse cx="747" cy="245" rx="29" ry="8" fill="#e9b4d6"/>
 <!-- cozy window seat gets a padded backrest and folded blanket -->
 <path d="M798 302q23-21 42-5v22h-42Z" fill="#f8e0d7" stroke="#dcafb9" stroke-width="2"/>
 <path d="M908 302q27-20 39-1v19h-39Z" fill="#fce6da" stroke="#dcafb9" stroke-width="2"/>
 <path d="M854 324q21-13 37 0" fill="none" stroke="#fff5f3" stroke-width="5"/>
</g>
<!-- enrichment varied by function: kicker toy, rolling ball and puzzle feeder rather than repeated generic clutter -->
<g filter="url(#catDrop3)">
 <path d="M267 397q24-16 36 9l-7 12q-17-4-29-21Z" fill="#b6cce0" stroke="#91afc9" stroke-width="3"/>
 <path d="M273 398l20 15M281 391l15 18" stroke="#f9f8f5" stroke-width="2"/>
 <circle cx="813" cy="396" r="13" fill="#f0b9a5" stroke="#c88f9b" stroke-width="3"/>
 <path d="M801 395h24M814 384v24" stroke="#f6decb" stroke-width="3"/>
 <rect x="687" y="367" width="70" height="16" rx="8" fill="#d8b5e2" stroke="#a584c2" stroke-width="3"/>
 <circle cx="703" cy="373" r="4" fill="#f7c47e"/><circle cx="723" cy="373" r="4" fill="#92c6a8"/><circle cx="742" cy="373" r="4" fill="#f1aeca"/>
</g>
<!-- Grounded feline resources: scratching surface and wall water shelf away from hides and toys -->
<g filter="url(#catDrop3)">
 <!-- Vertical wall scratcher on left angled wall; floor area remains walkable -->
 <polygon points="60,247 86,256 86,336 60,348" fill="#d9bfa6" stroke="#b68e8c" stroke-width="3"/>
 <path d="M65 255l16 5M65 264l16 5M65 273l16 5M65 282l16 5M65 291l16 5M65 300l16 5M65 309l16 5M65 318l16 5M65 327l16 5" stroke="#b08f79" stroke-width="2"/>
 <!-- Wall-mounted shallow water station, distant from the resting hide -->
 <path d="M661 277h39" stroke="#b48ea7" stroke-width="7"/>
 <rect x="666" y="259" width="30" height="15" rx="6" fill="#b7dce8" stroke="#94bfc7" stroke-width="3"/>
 <ellipse cx="681" cy="259" rx="15" ry="5" fill="#e0f8fa" stroke="#92c3ce" stroke-width="2"/>
 <path d="M681 259v-17" stroke="#9cbebf" stroke-width="3"/>
 <circle cx="681" cy="241" r="4" fill="#c7edef"/>
</g>
<!-- Additional interactive-looking feline enrichment: climbing tunnel, quiet retreat and varied toys -->
<g aria-label="Enclosed upper climbing tunnel, anchored to wall">
 <rect x="284" y="112" width="118" height="43" rx="20" fill="#e4bfd5" stroke="#ab82a5" stroke-width="5"/>
 <ellipse cx="303" cy="133" rx="18" ry="18" fill="#694f72" stroke="#c88bb3" stroke-width="5"/>
 <ellipse cx="387" cy="133" rx="14" ry="16" fill="#71567b" stroke="#c88bb3" stroke-width="4"/>
 <path d="M319 114q35-12 60 0" fill="none" stroke="#fff2e8" stroke-width="5" opacity=".8"/>
 <path d="M302 155v14M383 155v14" stroke="#b28ca5" stroke-width="7"/>
</g>
<g aria-label="Low privacy hide with washable cushion">
 <path d="M563 321Q565 285 601 285H648Q678 288 677 325V359H563Z" fill="#d5b6dd" stroke="#9c80b5" stroke-width="5"/>
 <path d="M584 354V328Q584 306 610 306Q640 306 642 329V354Z" fill="#776083" stroke="#ae90b9" stroke-width="3"/>
 <ellipse cx="612" cy="350" rx="30" ry="8" fill="#f3c8d8"/>
 <path d="M572 299l13-18 15 14M648 294l16-16 9 24" fill="#d5b6dd" stroke="#9c80b5" stroke-width="4"/>
</g>
<g aria-label="Feline toys and enrichment">
 <path d="M461 385q22-12 48 0" fill="none" stroke="#c68ea9" stroke-width="5"/>
 <circle cx="484" cy="377" r="11" fill="#b5dce6" stroke="#88b2c3" stroke-width="3"/>
 <path d="M484 367v20M474 377h20" stroke="#f9f7fa" stroke-width="2"/>
 <rect x="710" y="381" width="55" height="17" rx="9" fill="#e4b9a7" stroke="#b98d85" stroke-width="3"/>
 <circle cx="722" cy="383" r="5" fill="#9cbdb5"/><circle cx="751" cy="383" r="5" fill="#9cbdb5"/>
 <path d="M728 349q12-18 25 0" fill="none" stroke="#ab83af" stroke-width="4"/>
 <path d="M741 347v23" stroke="#ab83af" stroke-width="3" stroke-dasharray="4 3"/>
 <path d="M732 371q10-10 18 0l-9 12Z" fill="#f2b4c8" stroke="#c18ca1" stroke-width="2"/>
</g>
<!-- Veterinary-grade feline comfort details: separate privacy, water and litter resources -->
<g aria-label="Separated cat litter alcove" filter="url(#catDrop3)">
 <path d="M77 352V319Q77 302 93 302H160Q179 302 179 320V357Z" fill="#e6d3dd" stroke="#b7a0b1" stroke-width="4"/>
 <rect x="93" y="333" width="69" height="26" rx="8" fill="#d5e6e3" stroke="#92b4b0" stroke-width="3"/>
 <path d="M101 340Q127 334 152 340" fill="none" stroke="#f0e0cb" stroke-width="5"/>
 <path d="M103 319h48" stroke="#fdf8f2" stroke-width="4" stroke-linecap="round"/>
</g>
<g aria-label="Wall mounted cat water and feeding station">
 <path d="M860 353H925" stroke="#af97ae" stroke-width="7" stroke-linecap="round"/>
 <ellipse cx="877" cy="349" rx="19" ry="7" fill="#9dc9c6" stroke="#78a7a5" stroke-width="3"/>
 <ellipse cx="914" cy="349" rx="15" ry="6" fill="#d4bba4" stroke="#ac947e" stroke-width="3"/>
 <path d="M866 348h23M902 348h24" stroke="#f6faf8" stroke-width="2"/>
</g>
<g aria-label="Washable slip-resistant climbing steps and sturdy support brackets">
 <path d="M170 207l-11 14m87-57-10 13m495 19-11 12" stroke="#95899f" stroke-width="5"/>
 <path d="M151 198h60M227 164h56M701 211h64" stroke="#e9c4d9" stroke-width="4" stroke-linecap="round"/>
</g>
<!-- Ceiling corner returns, side-wall edging and shelf supports improve the 2.5D room depth -->
<path d="M53 61h893M55 68v278M945 68v277" fill="none" stroke="#fff8f6" stroke-width="5" opacity=".65"/>
<path d="M53 345l-53 67M945 345l55 67" stroke="#ad93ad" stroke-width="5" opacity=".42"/>
<path d="M172 186v-13M241 157v-14M729 191v-13M771 267v-13" stroke="#b49a95" stroke-width="3" opacity=".75"/>
<!-- suspended toys under perches -->
<path d="M427 187v45M608 212v34M753 270v30" stroke="#bd9dbb" stroke-width="2" stroke-dasharray="3 3"/>
<circle cx="427" cy="238" r="10" fill="#e7afd4" stroke="#bc89af" stroke-width="3"/>
<path d="M598 246q14-14 23 0l-7 16h-9Z" fill="#f6c1d8" stroke="#c58ba7" stroke-width="2"/>
<circle cx="753" cy="305" r="8" fill="#b9d7e6" stroke="#8eb6c7" stroke-width="3"/>
<!-- Additional fixed enrichment: no painted-in cats; owned cats remain dynamic overlays. -->
<g aria-label="Cozy covered hide, padded climbing steps and floor toys" pointer-events="none">
 <ellipse cx="555" cy="435" rx="68" ry="12" fill="#a78f9c" opacity=".16"/>
 <path d="M516 425V389Q516 364 540 364H578Q602 364 602 389V425Z" fill="#caacc5" stroke="#a087af" stroke-width="5"/>
 <path d="M537 423v-29q0-19 22-19t23 19v29Z" fill="#705a77"/>
 <ellipse cx="560" cy="426" rx="22" ry="5" fill="#dfc7dd"/>
 <rect x="308" y="272" width="66" height="12" rx="6" fill="#d0afbc" stroke="#ae92a4" stroke-width="3"/>
 <rect x="329" y="247" width="65" height="12" rx="6" fill="#dfc5a8" stroke="#b69a89" stroke-width="3"/>
 <rect x="350" y="223" width="58" height="12" rx="6" fill="#b6d1bd" stroke="#90af9a" stroke-width="3"/>
 <path d="M328 282v33m48-58v53m21-76v70" stroke="#ad9498" stroke-width="6"/>
 <circle cx="633" cy="425" r="14" fill="#e8b3d5" stroke="#bd86b0" stroke-width="3"/>
 <path d="M633 414v22m-11-11h22" stroke="#fff5fa" stroke-width="3"/>
 <path d="M655 426q30-13 49 2" fill="none" stroke="#a7c8bf" stroke-width="6" stroke-linecap="round"/>
 <path d="M696 422q12-10 19 0l-10 12Z" fill="#f5d5ab" stroke="#bc9d80" stroke-width="3"/>
</g>
`;
return s;
};
})();