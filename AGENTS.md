# Contributor and AI Agent Instructions — Vet Pharm Quest

**Read first:** `GAME_REWARDS_RULES.md` and `QUEST_MASTERY_IMPLEMENTATION_PLAN.md`, particularly the mandatory cross-assistant contract, release blockers, and Phase 0 vs. Phase 1 distinctions.

Game source of truth: GitHub `main`. Prototype progression on `feature/quest-mastery-foundation-20261129`; no merge/publish until the owner approves. Never reset or replace persistent state, purchases, ledger, cloud save, companion system, or functioning educational modules. XP/coins belong to the existing shared wallet. No rewards for repeated first-mastery IDs, no student-content level gates, no imagined completion events, and no unverified live claims. The `VPQ_QUESTS` API is a gated foundation for future registered case sets. Do not enable payout rules before full audit and testing. Preserve versioned room mastery and existing account histories.

This file intentionally aligns all AI coding contributors, including ChatGPT and Claude, with the same rules.

## Phase 1 follow-up is mandatory
Read `docs/QUEST_PHASE1_AUDIT_AND_PHASE2_HANDOFF.md`, `docs/QUEST_PHASE1_CANDIDATE_MANIFEST.json`, and the Phase 1 CSV inventories before registering sets. The complete repository catalog identifies 381 JS files that have not yet been source-scanned. Candidate ID counts are not evidence of actual gradeable completions. Phase 2 must establish legitimate scoring/terminal case events and test cloud-save behavior before any payouts.

## Phase 3 draft and educational UI reference
Read `docs/QUEST_PHASE3_REWARD_DRYRUN_AND_RELEASE_GATES.md`. `quest-rewards-phase3-dryrun.js` is unimported, read-only simulation code, not a live wallet API. Do not enable quest payouts, merge PR #164, or treat a local milestone ledger as cloud-safe. Owner authorization, versioned curriculum approval and cross-device/save tests are outstanding.

For future educational UI scaffolding, treat `clinpath-cytology-unit.js` (Cytology Exam 5) as the approved *organizational* reference: Start Here / Learn → Practice by Skill → Step-by-Step Cases, visible progress and source labels. Preserve actual teaching content and photographs; Claude handles lecture-photo and content integration unless separately assigned. Do not reformat existing modules under this reward PR.
