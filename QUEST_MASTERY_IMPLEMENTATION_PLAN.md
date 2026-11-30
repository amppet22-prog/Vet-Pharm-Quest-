# VET PHARM QUEST — QUESTS, MASTERY & PROGRESSION CONTRACT
Status: **DRAFT foundation / not approved for live deployment** · Date: 2026-11-29
Owner approval is required before enabling payout rules or deploying to main.

## Mandatory instructions for Claude, ChatGPT, and future game contributors
1. GitHub `main` is the source of truth for the live game; inspect live source and existing inventory before editing. For this feature, work in a separate branch and draft PR until approval.
2. Never replace `state.xp`, `state.coins`, `LEVEL_THRESH`, `masterQuestion`, `award`, `state.upgrades`, or `persist`. Existing IDs, activity completion, and cloud-save behavior must remain intact.
3. Educational content and rooms are always accessible. Only OPTIONAL cosmetics and layout variants may be level- or coin-gated. No avatar cosmetics as progression rewards. Keep flags free.
4. Preserve existing purchase IDs and fixed decoration slots; use approved backgrounds + individual transparent overlays when artistic customization expands. Never return to drag/free move.
5. No coin/XP exploit: every eligible payout needs a unique versioned milestone ID and a persistent one-time ledger entry. Wrong answers give no first-mastery rewards. Retakes remain available.
6. Distinguish **attempted**, **completed** and **mastered**. A quiz set must have a validated result from its real educational activity. Opening a screen/atlas card does NOT count as case mastery.
7. Do not infer mastery from previous XP or a user's number of page visits. Existing `rewardLedger` proves first-correct question rewards, and `state.completed` may prove case finishes; neither proves a room-specific set without an auditable mapping.
8. On rewards: use shared wallet, persist once per transaction, refresh HUD, and update the dashboard. Cloud save must be checked on at least two devices.
9. Case sets require stable immutable IDs. Register sets using known activity IDs from real game data, never guessed or duplicate IDs. Do not adjust historical milestone definitions when new curriculum is added.
10. Owner-approved user rewards, not arbitrary task timers. Keep score threshold accessible (proposed 80%) with unlimited retries; no negative punishments.
11. Every new room/module must register curriculum mapping and reward instrumentation only after question IDs and activity completion events are verified.
12. Verify JavaScript syntax, cross-room navigation, refresh, duplicate claims, and live browser visuals before calling anything implemented or published.

## Fixed design decisions
- Room mastery tiers: Bronze ≥25%, Silver ≥50%, Gold ≥75%, Platinum 100% of declared required *quest sets*.
- Tier coin awards: Bronze 50; Silver 75; Gold 100; Platinum 125 = **350 total**, NOT 350 more after Platinum.
- Standard set one-time payout: 100 coins; difficult/advanced one-time payout: 200 coins.
- Every 10th player level from level 10: one-time 100 coins, only after the owner approves backfill policy and level source audit.
- Existing study first-correct reward: 10 EXP; every 100 earned study EXP awards 10 coins, per `GAME_REWARDS_RULES.md`. Keep these intact.
- Feedback-for-coins / review incentive: deliberately OUT OF SCOPE. Never promise or silently add it.
- Master Gamer certificate: after completing a **versioned core curriculum** with Platinum in every required core room. Cosmetic/game achievement only, not a veterinary qualification.
- Previously attained certificates are never revoked when new optional question sets are added.
- Paid coin themes may be expanded later, but *this foundation does not add new theme art or layouts*.
- Scope of pilot: Necropsy Lab / Pathology case sets first, then Clinical Pathology and others.

## What is ACTUALLY implemented on the draft branch
- `quest-mastery-foundation.js` defines stable rooms, tiers, a quest-set registry (`registerSet`), validated educational outcome tracking (`recordActivity`), set status, room status, and snapshot.
- Main Clinic Dashboard displays actual XP, coins, level, and observed historical totals from shared game state, plus an expandable room progress section.
- `updateHUD()` refreshes the quest panel when the existing XP/coin HUD refreshes.
- `recordActivity` does **not** grant XP or coins. Policy `payoutsEnabled:false` is hard-coded until the reward ledger and save migration have been tested.
- No case-set registry has been activated against unknown/unverified activity IDs. Blank room mastery is clearly marked as pending mapping.
- No new cosmetics, purchases, certificates, or level milestones have been activated.
- No cloud table or server modifications. Dashboard uses existing client `state`, whose established save/cloud mechanisms require integration verification.

## API / future integration contract
```js
VPQ_QUESTS.registerSet({
  id: "pathology.exam7.gross-set-01.v1", // example ID only; replace after inventory
  room: "necropsy",
  title: "Gross Lesion Foundations",
  course: "Pathology Exam 7",
  difficulty: "standard",    // or "advanced"
  activityIds: ["real-stable-case-id-1","real-stable-case-id-2"],
  passPercent: 80,
  required: true,
  version: "curriculum-2026-1"
});
// Only after a genuine graded activity closes:
VPQ_QUESTS.recordActivity({
  setId: "pathology.exam7.gross-set-01.v1",
  activityId: "real-stable-case-id-1",
  correct: 4,
  total: 5
});
```
These values are EXAMPLES, not registered real content. Register only known activity IDs from sources. The API intentionally refuses unregistered IDs and invalid scores.

## Release blockers (must all be cleared)
- Comprehensive audit of XP/coin transactions, case completion calls, save restore/merge paths, rewardLedger collisions, and existing legacy progress.
- Actual stable question/case sets selected and registered with syllabus/source provenance.
- Score definitions for image atlases, DDx ranking cases, and mixed-proficiency cases validated.
- Owner approval of tier weights, rewards, retroactivity, purchase costs, and certificate definition.
- A single reward transaction function with crash-safe/idempotent ledger handling integrated into existing wallet. Never award twice.
- Staging tests: correct/incorrect, retries, refresh, logged-in/cloud restore, two tabs/devices, level milestone, old account with prior XP.
- Browser screenshots for the Clinic Dashboard on desktop and mobile, room navigation and accessibility.
- Draft PR reviewed; no direct merge to main before explicit owner approval.

## Phase-in plan
| Phase | Work | Acceptance criteria |
|---|---|---|
| 0 (this branch) | Rules, state-safe registry, snapshot, dashboard placeholder, draft PR | No payout, no old-save reset, syntax/tests, no deployment |
| 1 | Content map of all rooms, stable case/quiz IDs; existing rewards audit | Published spreadsheet/manifest with duplicate-ID and missing-event report |
| 2 | Pilot Pathology and ClinPath set registration; record real attempts/masteries | ≥5 genuine activities tracked, 80% threshold, retries, refresh |
| 3 | Idempotent wallet rewards, tier bonuses, 10-level milestone policy | One reward per unique ID, correct wallet/HUD/cloud sync |
| 4 | Add course/lecture/exam progress tabs and room quest boards | No educational locks; accessible and consistent dashboard |
| 5 | Cosmetic mastery unlocks within existing collection + fixed slots | Inventory preservation, no duplicate art, approved assets only |
| 6 | Master Gamer certificate tied to a frozen curriculum version | One-time claim, downloadable certificate, no revoked progress |
| 7 | Wider rollout across rooms with audit after each batch | QA across browsers, devices, and account restores |

## Design and QA notes
- Progress percentage uses registered **required quest sets** as the denominator, not the expanding total number of questions or images.
- New content is optional until incorporated into a new frozen version, so old platinum/certificates are not invalidated.
- A set is complete when every required activity in that set has earned mastery evidence; pass threshold can be tuned only before cohort release.
- On an unfinished room mapping, show "Awaiting verified case-set mapping" rather than a fabricated 0% or a room tier.
- Retake feedback and missed-question study remain always available.
