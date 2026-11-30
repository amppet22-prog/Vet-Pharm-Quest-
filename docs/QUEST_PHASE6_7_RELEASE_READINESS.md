# Phases 6–7 — Release readiness and publication gates
Date: 2026-11-30 · PR #164 · Draft only, main unaffected

## Phase 6 — versioned Master Gamer achievement framework
- `quest-phase6-certificate.js` adds a *read-only* achievement-readiness view to the existing progress dashboard.
- This is NOT the existing shop item `id:'certificate'` ('Hall of Mastery'), which remains an ordinary cosmetic purchase.
- Pure `eligible(manifest,roomData,receipts)` requires a non-empty, unique room list, explicit `approved:true`, `enabled:true`, frozen `curriculum-...` version, and exactly 100% / Platinum in each specified core room. A candidate receipt ID is `master-gamer:<curriculumVersion>`.
- `FROZEN_RELEASE=null`: intentionally no issued/claimed/downloadable certificate. The existing 3+3 optional pilot activities are not an approved complete curriculum. Do not fabricate or backfill Platinum achievements.
- No new unlocks, no rewards, no save migration, no XP/coin changes, and no clinical/educational credential claims.
- Future printable/downloadable certificate UI belongs after manifest sign-off and issuance persistence; until then the module only displays the locked readiness state.

## Avoid duplicate cosmetic systems
- Removed `quest-phase5-cosmetics.js` from `index.html` imports and removed its Phase 4 render hook. The file remains in this draft for audit history, but does NOT run in the game.
- Existing Level Rewards / My Collection / themed furniture IDs and room-specific placement slots remain authoritative. No invented furniture or new art.

## Phase 7 — regression and compatibility
- Added `tests/quest-release-regression.cjs` with a command for checked-out repo: `node tests/quest-release-regression.cjs`.
- Test covers source module parsing, order, two source-verified pilot sets, read-only UI mounts, Scout 2/3 fail → 3/3 first mastery → 3/3 replay not first mastery, unregistered activity rejection, zero new XP/coin awards, legacy purchases/study rewards, no falsely configured full-room tier, cumulative room tier reward simulation and repeat no-op, certificate frozen-manifest gating, and disabled production payouts.
- Independently executed V8 harness (GitHub source fetched on 2026-11-30) confirmed: Phase 6 render, ineligible current curriculum, synthetic eligible/incomplete/unsigned branches, existing inventory/wallet unchanged, zero save calls from the UI, and reward script not imported.
- The checked-in Node test has **not** itself been executed in Node or CI in this session. Browser/real account tests are also outstanding.

## Specific cloud-save risk found during source audit
- `player-cloud-saves.js` opt-in saves include `vpq-v2-clinic-state`, which will contain `state.questProgress`. The maximum payload is 480000 bytes.
- In `upload()`, the game fetches `player_saves.save_data, updated_at`, checks the remote revision vs the locally remembered revision, then issues an independent unconditional `upsert({user_id,save_data})`.
- That *read-then-upsert* sequence is NOT an atomic compare-and-swap; two devices with the same earlier revision can both pass the read and the later write can overwrite the earlier one. Existing conflict UI protects some stale saves, but it does not guarantee idempotent coin claims under simultaneous writes.
- `persist()` in `index.html` catches localStorage quota errors silently. A production wallet transaction must detect failed persistence and avoid presenting an unsaved coin payout as durable.
- Therefore **do not** activate Phase 3 currency/tier/level payouts without an audited server-side atomic claim policy, user/account-scoped immutable keys, safe migration of existing saves, and 2-device concurrent test.
- Do not modify Supabase policies/schema or current cloud-save functions on the live branch without isolating and reviewing the backend changes.

## Publication readiness matrix
| Feature | Draft built | Safe to enable? | Remaining |
|---|---|---|---|
| Phase 2 verified case mastery | Yes | Needs browser/cloud QA | Real click flows, persistence, account switching |
| Phase 3 set/tier/level bonus coins | Dry-run only | **No** | Transactional persistence, concurrent device/idempotency, owner decisions |
| Phase 4 pilot learning dashboard | Yes | Needs browser QA | Desktop/mobile, keyboard/modal routes |
| Existing cosmetic collection | Already live | Keep as-is | No duplicate preview |
| Phase 6 certificate | Read-only eligibility | **No issuance** | Owner-approved frozen core manifest, immutable receipt and printable/export artifact |
| Phase 7 wider curriculum rollout | Not complete | **No** | Source-specific graded event mapping, regression per room |

## Minimum verification before publishing even read-only UI
1. Run checked-in Node test in working Git checkout/CI; investigate any failure before merge.
2. Desktop and mobile browsers: Clinic Dashboard card rendering, course tab switching, path to Scout and Pathology challenge, no broken room navigation, keyboard.
3. Refresh: a graded Scout run persists, retake does not create second first mastery; wrong/partial pass unchanged.
4. Signed-in and guest users; export/import existing saves; cloud restore; account switch; large clinic save under limit; two tabs/devices. Verify original purchased furniture remains owned, placed, and visible.
5. Review PR conflict/merge status and head diff against *current* main after any Claude changes. Do not overwrite concurrent educational content or image changes.
6. Owner reviews the actual screenshots and approves deployment. Until then keep PR #164 draft and `payoutsEnabled:false`.

## Future rollout order
- Publish audited **read-only progress** first if full QA passes, independently of any coin payouts.
- Add source-backed graded sets room by room, never claiming full exam competence from small pilots.
- Implement account-safe claim ledger, then turn on approved currency rewards with a release flag.
- Freeze whole-core requirements, create a certificate issue/download flow, then expand to all rooms.

## Educational-content division
Cytology Exam 5 is the approved visual/teaching scaffold (Learn → Practice by Skill → Cases). Claude handles lecture photos/content unless asked otherwise. This quest project does not rewrite those materials.

## Follow-up regression hardening
- Added `.github/workflows/quest-progression-regression.yml`: pull-request/manual read-only CI runner using Node 22, no credentials or write privileges. Commit created; workflow run result was **not available in this session**, so do not claim CI green yet.
- Corrected `quest-mastery-foundation.js`: `status()` and `details()` now use `readStore()` rather than the mutating `store()` initializer. Opening dashboard or checking pilot status no longer writes new `questProgress` into an old in-memory save before a graded attempt.
- Re-ran isolated V8 bootstrap and case test after that fix: all three dashboard cards mounted, `state` unchanged on initial render, zero persistence calls on opening, a first Scout mastery produced one first-mastery event and a replay did not, wallet/owned furniture unchanged.
- Still need checked-in Node regression run and browser/cloud QA; the suite and workflow are *prepared*, not verified green.
