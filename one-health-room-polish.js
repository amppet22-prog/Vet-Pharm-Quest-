/* One Health art-only polish. Separate from the specialist-room SVG string.
   Drawn atop the scene only in the isolation room. No gameplay handlers change. */
(() => {
  'use strict';
  const overlay = `
<g id="vpqOhPolishOverlay" pointer-events="none" aria-label="One Health PPE and hygiene room details">
  <!-- PPE organizer: compact raised cabinet, with clearer labels and contrast -->
  <rect x="8" y="181" width="56" height="171" rx="9" fill="#c5e5e4" stroke="#4c909a" stroke-width="2.8"/>
  <rect x="11" y="184" width="50" height="23" rx="6" fill="#e8f9f5" stroke="#9cccca"/>
  <text x="36" y="194" font-family="Arial" font-size="9.5" font-weight="900" text-anchor="middle" fill="#296877">PPE</text>
  <text x="36" y="203" font-family="Arial" font-size="7.3" font-weight="900" text-anchor="middle" fill="#296877">STATION</text>
  <g fill="#f7fdff" stroke="#85b5bd" stroke-width="1.2">
    <rect x="12" y="211" width="48" height="26" rx="4"/><rect x="12" y="239" width="48" height="26" rx="4"/>
    <rect x="12" y="267" width="48" height="26" rx="4"/><rect x="12" y="295" width="48" height="26" rx="4"/>
    <rect x="12" y="323" width="48" height="25" rx="4"/>
  </g>
  <g font-family="Arial" fill="#2e6577" font-weight="900" font-size="7.4">
    <path d="M16 219l5-4h10l5 4-3 9H19Z" fill="#aad4e7" stroke="#6d9fad" stroke-width="1"/><text x="38" y="227">MASK</text>
    <rect x="17" y="246" width="17" height="10" rx="3" fill="#caedfa" stroke="#6d9fad"/><path d="M17 248l-3 3m20-3 3 3" stroke="#6d9fad"/><text x="37" y="255" font-size="6.5">SHIELD</text>
    <text x="15" y="284" font-size="15">🧤</text><text x="38" y="283">GLOVES</text>
    <path d="M25 302l-8 4 4 6 4-2v8h16v-8l4 2 4-6-8-4-3 3h-10Z" fill="#a1cde6" stroke="#6d9fad"/><text x="36" y="319">GOWN</text>
    <path d="M18 328v11h12v-4h-4v-7m9 0v11h12v-4h-4v-7" fill="#9ac9df" stroke="#6798ab" stroke-width="1.3"/><text x="36" y="346" text-anchor="middle" font-size="6.9">BOOTIES</text>
  </g>
  <!-- Decontamination column: upgraded pictograms and readable short labels -->
  <rect x="943" y="169" width="55" height="207" rx="9" fill="#bcdce0" stroke="#608fa7" stroke-width="3"/>
  <rect x="946" y="173" width="49" height="25" rx="6" fill="#fff0d2" stroke="#c39664" stroke-width="1.4"/>
  <text x="970" y="184" font-size="8" font-weight="900" font-family="Arial" text-anchor="middle" fill="#815035">DOFF PPE</text>
  <text x="970" y="193" font-size="7.2" font-weight="900" font-family="Arial" text-anchor="middle" fill="#815035">&amp; CLEAN</text>
  <g stroke="#8caebe" stroke-width="1.4" fill="#f9fdff">
    <rect x="947" y="204" width="47" height="39" rx="5"/>
    <rect x="947" y="247" width="47" height="47" rx="5"/>
    <rect x="947" y="298" width="47" height="46" rx="5"/>
  </g>
  <g font-family="Arial" font-weight="900" font-size="7.5" text-anchor="middle" fill="#385f78">
    <text x="970" y="214">REMOVE</text><text x="970" y="257">HAND WASH</text><text x="970" y="308">DISPOSE</text>
  </g>
  <path d="M955 222h29m-27 4h25m-22 4h20" stroke="#7096aa" stroke-width="2"/>
  <path d="M960 268v-6q0-4 5-4h13m-4 3v11" fill="none" stroke="#668da2" stroke-width="2.5"/>
  <path d="M953 275q17 10 34 0v7q-17 10-34 0Z" fill="#c4e7f1" stroke="#739da9" stroke-width="1.7"/>
  <path d="M973 267v8" stroke="#60b6d0" stroke-width="1.7" stroke-dasharray="2 2"/>
  <rect x="953" y="314" width="15" height="23" rx="2" fill="#e7a2ae" stroke="#ae6f80" stroke-width="1.5"/>
  <rect x="952" y="312" width="17" height="5" rx="2" fill="#b87989"/>
  <text x="960" y="331" font-size="11" text-anchor="middle" fill="#75394a">☣</text>
  <rect x="975" y="314" width="13" height="23" rx="2" fill="#dce9ed" stroke="#879da9" stroke-width="1.5"/>
  <rect x="974" y="312" width="15" height="5" rx="2" fill="#9dadaf"/>
  <rect x="947" y="348" width="47" height="20" rx="5" fill="#d9f5e6" stroke="#70b2a0" stroke-width="1.6"/>
  <text x="970" y="361" font-size="7.5" font-family="Arial" font-weight="900" text-anchor="middle" fill="#367667">CLEAN EXIT</text>
  <!-- restrained One Health/biosecurity wall accents, away from main labels -->
  <rect x="319" y="111" width="47" height="23" rx="5" fill="#fff0ca" stroke="#be975b" stroke-width="1.7"/>
  <text x="342" y="122" font-family="Arial" font-size="12" text-anchor="middle" fill="#8b652f">⚠</text>
  <text x="342" y="130" font-family="Arial" font-size="6.5" font-weight="900" text-anchor="middle" fill="#8b652f">CAUTION</text>
  <rect x="713" y="111" width="59" height="23" rx="5" fill="#fff0ca" stroke="#be975b" stroke-width="1.7"/>
  <text x="742" y="122" font-family="Arial" font-size="12" text-anchor="middle" fill="#8b652f">☣</text>
  <text x="742" y="130" font-family="Arial" font-size="6.5" font-weight="900" text-anchor="middle" fill="#8b652f">BIOSECURITY</text>
</g>`;
  const apply = () => {
    const stage = document.getElementById('stage');
    if (!stage || stage.dataset.room !== 'isolation') return;
    const svg = stage.querySelector('svg.vpqSpecArt');
    if (!svg || svg.querySelector('#vpqOhPolishOverlay')) return;
    svg.insertAdjacentHTML('beforeend', overlay);
  };
  const init = () => {
    const stage = document.getElementById('stage');
    if (!stage) return;
    new MutationObserver(apply).observe(stage, {subtree:true,childList:true,attributes:true,attributeFilter:['data-room']});
    apply();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
