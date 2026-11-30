# Claude Code — Vet Pharm Quest

Before ANY game edit read `QUEST_MASTERY_IMPLEMENTATION_PLAN.md` and `GAME_REWARDS_RULES.md` together. Those two are binding project instructions for quest/progression edits. The quest system is a DRAFT until the owner approves merging its draft PR.

Rules: live `main` is source of truth; work source-first/non-destructively; do not delete or reset old purchases, saved progress, XP, coins, rooms or cloud state. Never lock education behind levels. Add only optional room cosmetics for level unlocks; do not add avatar cosmetic reward gates. Preserve fixed item placement and approved graphics. Implement rewards only after verified source activity mapping, one-time ledger + cloud QA. For new challenges use the existing `VPQ_QUESTS` contract; do not invent activity IDs or claim rewards enabled. Check code syntax and deployed browser before stating changes are live.

The detailed phased rollout and reward amounts are in `QUEST_MASTERY_IMPLEMENTATION_PLAN.md`. Do not bypass `payoutsEnabled:false` without explicit owner approval.

## Phase 1 follow-up is mandatory
Read `docs/QUEST_PHASE1_AUDIT_AND_PHASE2_HANDOFF.md`, `docs/QUEST_PHASE1_CANDIDATE_MANIFEST.json`, and the Phase 1 CSV inventories before registering sets. The complete repository catalog identifies 381 JS files that have not yet been source-scanned. Candidate ID counts are not evidence of actual gradeable completions. Phase 2 must establish legitimate scoring/terminal case events and test cloud-save behavior before any payouts.

## Phase 3 draft and educational UI reference
Read `docs/QUEST_PHASE3_REWARD_DRYRUN_AND_RELEASE_GATES.md`. `quest-rewards-phase3-dryrun.js` is unimported, read-only simulation code, not a live wallet API. Do not enable quest payouts, merge PR #164, or treat a local milestone ledger as cloud-safe. Owner authorization, versioned curriculum approval and cross-device/save tests are outstanding.

For future educational UI scaffolding, treat `clinpath-cytology-unit.js` (Cytology Exam 5) as the approved *organizational* reference: Start Here / Learn → Practice by Skill → Step-by-Step Cases, visible progress and source labels. Preserve actual teaching content and photographs; Claude handles lecture-photo and content integration unless separately assigned. Do not reformat existing modules under this reward PR.
