# Phase 1 — Quest/XP/Coin/Save Audit and Phase 2 Handoff
Date: 2026-11-29 | Branch: feature/quest-mastery-foundation-20261129 | Status: first-pass source audit; unpublished

## Scope and proof limits
The complete GitHub tree has 424 JavaScript files (11.3 MB). This phase source-scanned 43 of those plus index.html, emphasizing the core game, eight mastery areas, and cloud save. The remaining 381 JS files are explicitly labeled NOT SOURCE SCANNED in docs/QUEST_PHASE1_REPOSITORY_JS_CATALOG.csv. Heuristic IDs are NOT automatically valid game challenge IDs. No claim of exhaustive runtime inspection, collision freedom, browser tests or cloud QA.

Committed evidence:
- docs/QUEST_PHASE1_REPOSITORY_JS_CATALOG.csv: complete filename/size catalog and audit status.
- docs/QUEST_PHASE1_ACTIVITY_INVENTORY_PART_A.csv: core, Pathology and ClinPath ID signals.
- docs/QUEST_PHASE1_ACTIVITY_INVENTORY_PART_B.csv: Pharmacology and Imaging ID signals.
- docs/QUEST_PHASE1_ACTIVITY_INVENTORY_PART_C.csv: One Health, clinical journeys, Surgery, Farm, animal care and cloud.
- docs/QUEST_PHASE1_CANDIDATE_MANIFEST.json: source-backed candidate content organized by eight rooms; absolutely NOT an enabled production quest list.

## Main economy evidence
1. index.html main wallet uses state.xp, state.coins, persist(), updateHUD() and localStorage key vpq-v2-clinic-state.
2. Main level uses LEVEL_THRESH=130 and floor(xp / 130)+1. Level 10/20/... bonuses are NOT implemented.
3. masterQuestion(namespace,id,correct) records unique namespace:id in rewardLedger, pays first-correct 10 XP, and converts each 100 qualifying study XP into 10 coins. This is a proven code path, not proof all modules use it.
4. Existing core clinical case completion (advanceCase) uses state.completed, adds 45 XP and 20 coins for an as-yet-uncompleted case, and calculates score. Current completion reward does not depend on achieving ≥80% score. Do not confuse completion with mastery.
5. radiology-case-player.js and surgery-necropsy-learning.js call a shared awardQuestion adapter for first correct; they do not yet emit verified full-set mastery.
6. feline-enrichment-game.js and feline-behavior-game.js directly modify main XP and coin fields and persist. These are existing economy paths to preserve, then normalize without double-paying.
7. advanced-patient-journey.js records finished case IDs and attempts separately; it calls the first-correct reward hook for a perfect full journey. A journey should have one canonical reward owner, not several overlapping rooms.

## Candidate activity source findings (NOT validated set definitions)
| Area | Module | IDs observed | Required verification |
|---|---|---|---|
| Pathology | necropsy-differential-cases.js | 127 unique literal candidate IDs, including n68-brainstem and n68-feedlot | Confirm final ranked DDx grading and exact completion event |
| Pathology Exam 7 | necropsy-differential-exam7-navle-cases.js | 49 literal candidate IDs, e.g. exam7-navle-n1 | Check runtime append collisions against base banks |
| Pathology drills | necropsy-differential-drills.js | 27 explicit candidates, e.g. drill-loc-lung-cranioventral | Need terminal graded result |
| ClinPath | clinpath-interactive-cases.js | 19 explicit candidates, including creamsicle, reginald | Verify case finish/score |
| ClinPath reference | clinpath-referral-case-library.js | 150 literal id tokens including 1.2, 2.1 | Mixed IDs; do not treat all as patient cases |
| ClinPath exercises | clinpath-station-bank.js | 76 explicit candidate IDs e.g. CO.1 | Map questions to verifiable set end |
| Pharmacology | pharm-carlson-186.js | 186 unique source question IDs such as carlson186-001 | Avoid double first-correct payouts |
| Pharmacology Exam 2 | pharm-exam2-pdf-practice.js and pharm-exam2-patient-cases-uploaded.js | 96 and 48 literal candidates | Need curated case-set roster and scoring |
| Imaging | radiology-case-player.js | Uses a shared question award hook and separate local progress | Distinguish opened, revealed and correctly graded |
| One Health | one-health-final-navle-80.js | 80 source disease-objective question IDs such as oh3-navle-01-transmission | Verify mock and per-question finish semantics |
| Surgery | surgery-necropsy-learning.js | Q helper IDs including timeout, bp, station result screen | Need terminal set completion tracking |
| Farm | farm-campus-live.js | Campus station/navigation interactions | Opening a station must not count as mastery |
| NAVLE / clinical | advanced-patient-journey.js, hospital-patient-journeys-20261121.js | 3 and 8 explicit source case IDs | Cross-room cases require unambiguous curriculum owner |

### ID duplicates and uniqueness
The simple literal ID scan saw no within-file duplicate entries in the 127-case Pathology bank, its 49-case Exam 7 append bank, the 80-item One Health expansion, or the 186 Pharmacology question bank. This does NOT prove uniqueness after multiple injected source files load together. Generic source ID tokens in index.html and necropsy-differential-lab.js include repeated placeholders/prefixes that are not proven question collisions. Both feline behavior and enrichment use short names such as mochi; use separately namespaced progression keys. A full runtime assembled-bank collision test is required before registration.

## Cloud/save audit
- player-cloud-saves.js has an explicit 13-key backup allowlist, which includes vpq-v2-clinic-state; new questProgress is inside the existing clinic state, not a separate top-level storage key.
- Cloud saving is opt-in and rejects total save payloads exceeding 480000 bytes. A growing question-level quest ledger could cross this limit; design compact records and test existing heavily used accounts.
- game-cloud-restore-boot.js restores allowlisted keys on page boot; full-format restores can replace or delete keys. Check that nested quest data survives and is not silently reset.
- radiology-case-player.js stores its own progress at vpq-lecture-case-progress-v1, which is NOT in the cloud allowlist. Radiology progress therefore is not guaranteed across devices.
- Pharmacology recall marks, Pathology Atlas stars and other per-module localStorage records are not automatically proof of mastery and may not be backed up.
- Cloud has a revision/conflict check, not an atomic XP-and-coins transaction. Two tabs or devices may claim at the same time. Do not enable once-only milestone payouts before conflict/restore tests.

## Mandatory Phase 2 integrations
1. Confirm exact live case/question object shape for each target set and its import order. Never register all regex-extracted IDs.
2. Implement one genuine graded activity-finished event for a Pathology DDx pilot and a ClinPath pilot, without rewriting those activities.
3. DDx rankings need an agreed rubric (e.g., top diagnosis, appropriate DDx rank, relevant tests and morphologic diagnosis), not fabricated correct/total.
4. Keep attempted, completed and mastered distinct. UI open/reveal/reading a card never pays. Retakes are unlimited; best passing result is recorded only once.
5. Check overlap with existing first-correct XP and 45XP/20coin case bonuses before introducing any new set bonus.
6. Explicitly establish production manifest IDs, frozen set membership, required vs optional, curriculum version, course/exam scope and ownership for cross-room cases.
7. Add collision-free, persistent once-only reward ledger and crash-safe cloud tests. **No payouts while this remains unverified.**
8. Test return visits, offline local save, opt-in cloud backup, restore, account switching, multiple-device conflicts, >480KB failures and old-save migration.
9. Keep the Clinical Dashboard status honest: an unconfigured room should not claim 0% mastery. Review mobile layout and accessibility before merge.

## Consistent release rules
- Room tier thresholds: Bronze 25%, Silver 50%, Gold 75%, Platinum 100% of frozen required quest sets.
- Room tier bonuses: 50 + 75 + 100 + 125 = 350 total. Do not add 350 again on Platinum.
- Standard-set bonus proposed 100 coins; advanced 200; level 10/20/30/... 100 each. All still disabled.
- No educational access locks; cosmetics only; preserve purchases, coins, XP, avatars, companions, cloud saves and original exercise flow.
- No reviews-for-coins feature. No new special-theme work in this phase.
- Master Gamer certificate remains a versioned future achievement, never revoked for adding new optional content.

## Phase 1 result
The candidate manifest, main reward/save risks, and audit status catalog are committed to the draft branch. The Phase 0 foundation room key 'barn' was corrected to the real 'farm' room key. Production set registration is zero and payouts remain disabled. This is a valid Phase 2 handoff, NOT a claim of exhaustive audit or a completed releasable quest system.

Contributors (Claude/ChatGPT): read QUEST_MASTERY_IMPLEMENTATION_PLAN.md, GAME_REWARDS_RULES.md, CLAUDE.md, AGENTS.md, this report, and the candidate manifest BEFORE implementing quests. Source is the only reliable authority for actual completion semantics.
