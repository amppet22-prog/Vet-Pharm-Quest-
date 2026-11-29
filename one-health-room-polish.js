/* One Health art-only polish. Separate from the specialist-room SVG string.
   Drawn atop the scene only in the isolation room. No gameplay handlers change. */
(() => {
  'use strict';
  const overlay = `
<g id="vpqOhPolishOverlay" pointer-events="none" aria-label="One Health PPE and hygiene room details">
  <!-- Phase 3: lightly shaded architectural finish on the two quieter bays.
       These are intentionally non-interactive and never placed over the monitor. -->
  <g aria-label="Isolation ward architectural details" opacity="0.72">
    <!-- recessed glass threshold: gives isolation a washable clinical perimeter -->
    <path d="M85 376h347" stroke="#4d8199" stroke-width="4" opacity=".55"/>
    <path d="M90 380h336" stroke="#e9fcff" stroke-width="2.5"/>
    <!-- glass door vertical edge and subtle stainless hinges -->
    <path d="M111 190v176" stroke="#7caabb" stroke-width="2" opacity=".6"/>
    <rect x="109" y="234" width="4" height="15" rx="1" fill="#98bec7"/>
    <rect x="109" y="324" width="4" height="15" rx="1" fill="#98bec7"/>
    <!-- compact wall caution plaque, safely below zone header -->
    <rect x="296" y="217" width="32" height="28" rx="4" fill="#fff6dc" stroke="#bf9c65" stroke-width="1.6"/>
    <path d="M312 221l-9 16h18Z" fill="#f5d58d" stroke="#a77c43" stroke-width="1.1"/>
    <text x="312" y="234" text-anchor="middle" font-size="10" font-weight="900" font-family="Arial" fill="#845b32">!</text>
    <!-- cabinetry grounding and gentle floor reflections -->
    <path d="M119 366h276" stroke="#6397a8" stroke-width="3" opacity=".45"/>
    <path d="M137 385h239" stroke="#f9ffff" stroke-width="2" opacity=".58"/>
  </g>
  <g aria-label="Diagnostic bay equipment finish" opacity="0.72">
    <path d="M449 376h282" stroke="#54899c" stroke-width="3.4" opacity=".54"/>
    <path d="M454 380h272" stroke="#eefcff" stroke-width="2"/>
    <!-- cabinet handles and distinction between chilled/sample drawers -->
    <g stroke="#5e91a8" stroke-width="2" stroke-linecap="round">
      <path d="M467 357h23M517 357h21M568 357h22M631 357h29"/>
    </g>
    <!-- cart wheel casters have a small metal hub -->
    <circle cx="571" cy="418" r="2.4" fill="#c5e0e9"/>
    <circle cx="714" cy="418" r="2.4" fill="#c5e0e9"/>
    <!-- laboratory worktop edge as a restrained blue accent -->
    <path d="M458 320h271" stroke="#4c8199" stroke-width="2.4" opacity=".5"/>
    <path d="M462 323h261" stroke="#ffffff" stroke-width="1.6" opacity=".8"/>
  </g>
  <!-- Physical PPE cabinet; larger legible shelves without intruding on isolation bay -->
  <rect x="7" y="180" width="69" height="174" rx="9" fill="#9ccaca" stroke="#477f94" stroke-width="3"/>
  <path d="M12 185h59v162H12Z" fill="#dbf0ed" stroke="#a1ccce" stroke-width="1.5"/>
  <rect x="11" y="184" width="61" height="24" rx="6" fill="#f1fcf6" stroke="#79b2ae" stroke-width="1.3"/>
  <text x="42" y="195" font-family="Arial" font-size="10.5" font-weight="900" text-anchor="middle" fill="#285e73">PPE</text>
  <text x="42" y="204" font-family="Arial" font-size="7.8" font-weight="900" text-anchor="middle" fill="#285e73">STATION</text>
  <g fill="#f8ffff" stroke="#8caeb8" stroke-width="1">
    <rect x="12" y="211" width="59" height="26" rx="5"/>
    <rect x="12" y="239" width="59" height="26" rx="5"/>
    <rect x="12" y="267" width="59" height="26" rx="5"/>
    <rect x="12" y="295" width="59" height="26" rx="5"/>
    <rect x="12" y="323" width="59" height="25" rx="5"/>
  </g>
  <g font-family="Arial" font-size="8" font-weight="900" fill="#315d72">
    <path d="M17 220l6-4h11l6 4-3 9H20Z" fill="#b2d6e7" stroke="#648da5" stroke-width="1.3"/>
    <text x="44" y="226">MASK</text>
    <rect x="19" y="246" width="19" height="10" rx="3" fill="#caecf5" stroke="#688fa8" stroke-width="1.5"/>
    <path d="M19 248l-4 3m23-3 4 3" stroke="#688fa8" stroke-width="1.1"/>
    <text x="44" y="254" font-size="7.1">SHIELD</text>
    <path d="M20 284l-1-12 3-1 2 7 1-10 3 0 1 10 2-8 3 1-1 13-6 6Z" fill="#b190d4" stroke="#8464a9" stroke-width="1.1"/>
    <text x="44" y="282" font-size="7.5">GLOVES</text>
    <path d="M26 302l-9 5 4 7 5-3v7h15v-7l5 3 3-7-9-5-4 4h-6Z" fill="#9fc6e6" stroke="#668da7" stroke-width="1.3"/>
    <text x="45" y="319" font-size="7.4">GOWN</text>
    <path d="M19 328v12h13v-5h-5v-7m9 0v12h13v-5h-5v-7" fill="#aed4e6" stroke="#668fa5" stroke-width="1.3"/>
    <text x="43" y="345" text-anchor="middle" font-size="7">BOOTIES</text>
  </g>
  <path d="M13 349h57" stroke="#699ca9" stroke-width="2"/>
  <!-- right wall hygiene cabinet: actual visible fittings and separated labels -->
  <rect x="942" y="169" width="56" height="207" rx="9" fill="#b7d4df" stroke="#557d98" stroke-width="3.2"/>
  <rect x="946" y="173" width="49" height="25" rx="6" fill="#fff2da" stroke="#cb9d64" stroke-width="1.6"/>
  <text x="970" y="184" font-size="8.3" font-weight="900" font-family="Arial" text-anchor="middle" fill="#775037">DOFF PPE</text>
  <text x="970" y="193" font-size="7" font-weight="900" font-family="Arial" text-anchor="middle" fill="#775037">&amp; CLEAN</text>
  <g fill="#f6fbff" stroke="#8aa9bc" stroke-width="1.3">
    <rect x="946" y="203" width="49" height="40" rx="5"/>
    <rect x="946" y="247" width="49" height="47" rx="5"/>
    <rect x="946" y="298" width="49" height="45" rx="5"/>
  </g>
  <g font-family="Arial" font-weight="900" text-anchor="middle" fill="#3c6077">
    <text x="970" y="213" font-size="7.8">REMOVE</text>
    <text x="970" y="257" font-size="7.3">WASH</text>
    <text x="970" y="308" font-size="7.5">DISPOSE</text>
  </g>
  <!-- PPE removal icon: hanging gown and glove -->
  <path d="M954 223l6-4h7l5 4-2 9h-14Z" fill="#efd18a" stroke="#b78d58" stroke-width="1.2"/>
  <path d="M977 225l-1-5h2l2 4 1-5h2l1 5 2-4h2l-1 11h-9Z" fill="#c3a3da" stroke="#9177b1" stroke-width="1"/>
  <!-- wall faucet and bowl with soap dispenser -->
  <rect x="950" y="268" width="9" height="17" rx="2" fill="#d6eef3" stroke="#78a1b5" stroke-width="1"/>
  <rect x="951" y="263" width="7" height="6" rx="1" fill="#8ec8d6"/>
  <path d="M963 269v-8q0-4 5-4h10m-5 4v10" fill="none" stroke="#628ca4" stroke-width="2.6"/>
  <path d="M960 275q15 10 29 0v8q-15 10-29 0Z" fill="#c7e4f0" stroke="#789dac" stroke-width="1.5"/>
  <path d="M973 267v6" stroke="#57b7cc" stroke-width="1.6" stroke-dasharray="2 2"/>
  <!-- distinct waste versus regular receptacle -->
  <rect x="951" y="317" width="18" height="21" rx="2" fill="#e5a6b0" stroke="#a56d7b" stroke-width="1.3"/>
  <rect x="950" y="315" width="20" height="5" rx="2" fill="#be7c90"/>
  <text x="960" y="330" font-size="11" text-anchor="middle" fill="#743f4c">☣</text>
  <rect x="975" y="317" width="15" height="21" rx="2" fill="#e1eef1" stroke="#8b9faa" stroke-width="1.3"/>
  <rect x="974" y="315" width="17" height="5" rx="2" fill="#a6b7bf"/>
  <path d="M978 324h10m-10 4h10" stroke="#a2b5c2" stroke-width="1.5"/>
  <rect x="946" y="348" width="49" height="21" rx="5" fill="#ddf8e8" stroke="#7ab89e" stroke-width="1.5"/>
  <text x="970" y="361" font-family="Arial" font-size="7.8" font-weight="900" text-anchor="middle" fill="#366e61">CLEAN EXIT</text>
  <!-- subtle striped biosecurity threshold, not a new navigation region -->
  <rect x="943" y="375" width="55" height="8" rx="2" fill="#e4c46d"/>
  <path d="M946 382l7-7m5 7 7-7m5 7 7-7m5 7 7-7m5 7 7-7" stroke="#815f3e" stroke-width="3"/>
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
    if (!svg || svg.dataset.vpqOhImage === '1' || svg.querySelector('#vpqOhPolishOverlay')) return;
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
