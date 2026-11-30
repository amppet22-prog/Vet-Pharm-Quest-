# Phase 2 — Graded Pathology & Clinical Pathology Pilot (draft)
Date: 2026-11-29 · PR #164 · Branch: `feature/quest-mastery-foundation-20261129` · **NOT MERGED OR DEPLOYED**

## Implemented source-backed pilot sets
Both are OPTIONAL (required:false), so the two small sets cannot falsely trigger Bronze/Platinum or the Master Gamer achievement. No new rewards: `payoutsEnabled:false`.

| Frozen ID | Curriculum | Case IDs | Graded event | Score |
| --- | --- | --- | --- | --- |
| `pathology.exam7.leading-diagnosis-pilot.v1` | Pathology Exam 7 | `n68-brainstem`, `n68-feedlot`, `n69-white-matter` | Student presses Submit diagnosis / View comparisons in `necropsy-differential-lab.js` after selecting a leading etiology | 1 correct or 0 correct out of 1 **leading diagnosis decision** |
| `clinpath.exam3.case-decisions-pilot.v1` | Clinical Pathology Exam 3 | `creamsicle`, `reginald`, `scout` | Student answers every case step and presses Finish case in `clinpath-interactive-cases.js` | Sum of correct saved decisions / exact number of steps (4, 3, 3 respectively) |

Registered source is verified at runtime against the native Pathology case bank and Clinical Pathology case array. A source mismatch leaves the pilot set unregistered rather than inventing IDs or completions. Frozen version: `pilot-2026-11-v1`.

**Important educational limits:** The Pathology pilot measures one best leading etiology, not a fully scored morphologic diagnosis, DDx ranking, histology rationale or testing workup. It must NOT be labeled comprehensive Pathology case mastery. Clinical Pathology tracks its existing multiple-choice steps, not a new clinical competency assessment. These do not constitute formal veterinary credentials. Neither set is required for room tiers until an owner-reviewed full curriculum mapping exists.

## Status and retry semantics
- Existing `recordActivity()` rejects invalid or unregistered IDs and impossible scores; it retains the best score/mastered flag, records attempts in `state.questProgress`, and persists via the existing core `persist()` method.
- At 80% or higher, mastery first becomes true. Failed -> passed is permitted. Later failed/duplicate passing attempts cannot unmaster a set or re-earn a first mastery.
- The Pathology final submission event fires once per review presentation (phase<2), not on case opening, image zoom, histology reveal or optional ungraded questions.
- Clinical Pathology event fires only if every case decision is answered and the Finish case control is reached. Its three tracked cases expose an explicit `Retake graded case` button; original completed-case history is not deleted.
- The dashboard shows pilot progress separately from room mastery. Existing first-correct XP and first-core-case coin bonuses are unchanged and separately owned.

## Executed static / isolated testing
- JavaScript parser validation: `quest-mastery-foundation.js`, `necropsy-differential-lab.js`, `clinpath-interactive-cases.js`, and source data files: passed in an isolated V8 runtime.
- Foundation loaded AFTER both real source modules. Both sets registered with 3 source IDs each.
- Pathology incorrect 0/1 then correct 1/1: first mastery false, then true; repeat correct did not award a second first mastery.
- Clinical Pathology 3/4 (75%) then 4/4 (100%): not mastered, then mastered.
- Both sets reached 1/3 (33%) with correctly preserved roomStatus=unconfigured; no false tier.
- Shared wallet stayed 55 XP and 25 coins across five mock activity records, with zero newly granted payouts.
- Dashboard source has an optional pilot section; cache query strings were updated for the 3 changed scripts.

## Remaining blockers before merge/Phase 3
1. **Browser and real click-flow QA:** test on desktop/mobile, including actual modal controls, image/clinic navigation and keyboard accessibility.
2. **Persistence and cloud QA:** verify reload, old account with legacy `state.clinpathCasePractice`, opt-in cloud backup/restore, account switching, two devices/tabs, revision conflict and >480KB cloud limit. Isolated in-memory persistence is not equivalent to live browser/cloud verification.
3. **Curriculum and scoring:** determine a real DDx rubric covering top diagnosis, ranked differentials, morphology and confirmatory testing before treating the full Pathology case as mastered.
4. **Canonical rewards ownership and idempotency:** inspect all existing XP/coin pathways; do not add payouts or register required tier sets until a versioned one-time wallet ledger is crash-safe and verified.
5. **Remaining Phase 1 corpus:** 381 of 424 cataloged JS files remain outside the first-pass source scan; do not interpret this pilot as a complete repository audit.
6. **Owner signoff:** retain draft PR #164, keep `main` and all published progress untouched until explicitly approved.

No Supabase schema, existing purchases, original activities, decorations, levels, or educational access rules were intentionally changed.
