/* Run with: node scripts/verify-illustrated-room-layout.cjs
 * Static regression checks only; in-browser layout and click testing remain required.
 */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = (path) => fs.readFileSync(path, 'utf8');
const polish = read('game-experience-polish.css');
const specialist = read('specialist-clinic-wings.js');
const treatment = read('walkable-clinic-rooms-treatment-v7.js');
const proportions = read('clinical-room-art-proportions.js');
const html = read('index.html');

// The original regression came from a bottom-docked, relative/flex surgery layout.
assert(!polish.includes('bottom-docked actions'), 'Old Surgery footer layout reintroduced');
assert(polish.includes('#stage[data-room="surgery"] #vpqSpecHits>.vpqSpecHit{\n position:absolute!important'),
  'Surgery stations must be positioned over the image');
assert(polish.includes('content:"?";position:absolute'), 'Surgery station help markers missing');

// These IDs must continue to route to the same activities.
for (const action of ['surgPrep', 'surgMonitor', 'surgSim', 'surgRecovery', 'surgCases']) {
  assert(specialist.includes("action:'" + action + "'"), 'Missing Surgery action: ' + action);
}
for (const action of ['unifiedPatientRecords', 'advancedPatientJourney', 'hospitalAdjust',
                      'hospitalMonitor', 'treatmentDiagnostics', 'microscopeDetective']) {
  assert(treatment.includes("action:'" + action + "'"), 'Missing Treatment action: ' + action);
}

// Keep one style owner for Treatment hotspots; proportions owns image dimensions only.
assert(!proportions.includes('#vpq25Hotspots'), 'Treatment hotspot rules leaked into proportions');
assert(treatment.includes('#stage[data-room="treatment"] #vpq25Hotspots .vpq25Hit'),
  'Treatment renderer missing its room-scoped style rules');
assert(proportions.includes('aspect-ratio:1672/941') && proportions.includes('aspect-ratio:1671/941'),
  'Approved illustrated aspect ratios were removed');

for (const [name, source] of [
  ['specialist-clinic-wings.js', specialist],
  ['walkable-clinic-rooms-treatment-v7.js', treatment],
  ['clinical-room-art-proportions.js', proportions]
]) {
  new vm.Script(source, {filename: name});
}
assert(html.includes('20261201-single-owner-ward-v7'), 'Treatment renderer cache tag stale');
assert(html.includes('20261201-ratios-only-v6'), 'Proportions cache tag stale');
console.log('Illustrated room source-regression checks passed. Browser verification still required.');
