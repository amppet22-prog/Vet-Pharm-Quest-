# Phase 3 — Reward Milestone Dry-Run / Release Gate
Date: 2026-11-29 · PR #164 · **DRAFT / payouts NOT enabled**

## Implemented
- `quest-rewards-phase3-dryrun.js` is an **isolated, unimported prototype**, not a live reward service. It does not modify `index.html`, `masterQuestion`, `award`, `persist`, `state.xp`, `state.coins`, or any cloud table.
- Pure `candidates(input)` proposes frozen, versioned milestone keys only when an explicit `rewardApproved:true` flag accompanies a genuine mastered set, configured room tier or eligible level crossing. This flag is an internal test fixture parameter, **not a production authorization or security boundary**.
- Pure `simulate(snapshot,plan)` clones the input, calculates one-time rewards using a nested ledger and returns a hypothetical next state; it **does not write to storage**. The simulated ledger is under `questProgress.milestones`.
- Distinct milestone namespaces: `quest:set:<version>:<id>`, `quest:room:<version>:<room>:<tier>`, `quest:level:<version>:<level>`; no collision with original `rewardLedger` study keys.
- Standard set 100, advanced set 200, room tiers 50/75/100/125 = 350 cumulative, level 10/20/… 100 coins each.
- No XP bonus added: existing 10 XP first-correct, 10 coins per 100 qualifying study XP, and first-completed core case 45 XP + 20 coins remain separate.
- No historical level backfill: an approved `baselineLevel`, valid prior/current crossing and cohort version must first be established; baseline cannot be retroactively inferred from existing XP.
- Phase 2 pilot sets remain **not reward-approved**, and no required room mapping is enabled. All new game payouts remain OFF.

## Executed isolated V8 tests
1. Two explicitly approved test sets yielded 100 + 200; completed approved test room yielded 350 cumulatively; level crossing 9→20 yielded 200: **850 hypothetical coins**.
2. Repeating the claim packet on the simulated next state yielded 0 additional coins.
3. Original snapshot stayed unchanged (27 coins, 2480 XP, previous purchase and legacy study ledger preserved); simulated balance 877 coins.
4. Unapproved pilot, unconfigured room and unapproved level crossing yielded zero.
5. Historical prior-level mismatch yielded zero; duplicate claim packet rejected.
6. Script parsed successfully. **No live browser, cloud, concurrent device or actual wallet write test has been claimed.**

## Critical blockers to integrating or enabling
- Pure client-side local ledger is not a cloud transaction. Two devices can have divergent eligible snapshots and create duplicate award proposals. Needs audited Supabase/app account revision strategy, restore/merge tests and duplicate prevention.
- `persist()` silently catches storage exceptions, so claim+balance may not durably save on quota failure. A production implementation needs success/failure reporting, recovery and atomic account-level semantics.
- Local prototype's caller-supplied `rewardApproved` is suitable only for dry runs. A production service must receive decisions from a frozen owner-reviewed curriculum manifest and validated completion events; do not expose a client flag to unlock rewards.
- Need authoritative level claim source, no-backfill cohort launch rules, and frozen room-set version before enabling tiers/levels.
- Verify existing XP/coin callers and all direct wallet mutations; avoid duplicate payouts for core clinical cases and first-correct questions.
- Browser/mobile/account switching, 2-tab, 2-device, cloud save restore and >480KB failure tests remain outstanding.
- Confirm owner signoff before any merge or live payout. `POLICY.payoutsEnabled` remains `false` in `quest-mastery-foundation.js`.

## Format reference for later (no educational content edits made)
The approved Clinical Pathology Cytology Exam 5 implementation (`clinpath-cytology-unit.js`; PRs #152–154) is the **reference interaction pattern**: **Start here / Learn → Practice by skill → Step-by-step clinical cases**, with clear progress, next recommended activity, images and provenance badges. Preserve its UI/entry structure for future scaffold work while Claude handles slide-photo selection/extraction and lecture-content integration. Do not clone Cytology questions or images into other modules, rewrite existing case content, or merge educational UI work into PR #164 without explicit request. The Clinical Pathology Reference Map discoverability issue is tracked conceptually, not addressed by this phase.
