# Development, QA & Deployment Standards

**Status:** Owner-approved (Dec 2026). Applies to every assistant (Claude, ChatGPT/Codex) and contributor. Root `AGENTS.md` rules still apply.

## 1. Architecture
- **GitHub is the source of truth** for code and approved content.
- **Look before adding:** inspect the implementation that is actually active before adding modules or patches. Reuse existing components; don't build a competing renderer, editor, study engine or question bank.
- **One owner per feature:** keep one authoritative source for each feature, question bank and room layout. Fix root causes instead of stacking CSS/JS overrides.
- **Avoid waste:** no duplicate assets, redundant loaders or unneeded scripts. Optimize images without losing diagnostic quality. Don't flash old room designs or loading screens before the current one appears.
- **Compatibility:** keep content, settings and player saves backward compatible. Audit dependencies before removing legacy code; hide or redirect instead of deleting lecture material or case workflows.
- **Off-limits without explicit need and an audit:** Supabase, authentication, save structure, reward values and global movement.
- **Cache keys:** bump `?v=` cache keys in `index.html` for every changed file.

## 2. Workflow
- **Before starting:** review the current repo, active plans and open issues (coordination issue #40).
- **Multi-phase work:** keep a checklist. Report completed, partial, untested and blocked items separately.
- **Keep moving:** continue through authorized phases without asking for approval on routine decisions. Involve the owner only when a permission, source or real decision is missing. Flag uncertain medical content and carry on with other work.
- **Coordinate** with the other assistant through issue #40 so no one builds the same thing twice.
- **Stay in scope:** don't slip unrelated changes into a targeted fix.

## 3. Branches, PRs and merging
- **Branches:** work on a branch and open a PR with a clear description and a verification section.
- **Merging (owner authorization, Dec 4, 2026):** assistants may merge their own PRs once the required checks below pass and the PR description is accurate. The owner can withdraw this at any time.
- **Before merging, at minimum:**
  - syntax checks
  - `scripts/verify-game-build.py`
  - the relevant mocks or tests
  - an in-browser functional test of the changed feature
- **Don't merge:** changes to saves, auth, Supabase or reward values, or a PR that touches the other assistant's open work, until the owner approves.
- **Stacked PRs:** merge in order, base first.

## 4. Verification levels — report only what was actually done
| Level | What it establishes |
|---|---|
| Source checked | Educational claims are supported by the named material |
| Content implemented | Questions, lessons, cases or images are added to the code |
| Syntax checked | Changed code parses |
| Functional tested | The intended behavior passes automated or in-browser tests |
| Visually tested | The layout was inspected in a real rendered interface (say which screen sizes) |
| Deployment verified | The change was confirmed on the live GitHub Pages site |

A commit, an uploaded asset or a passing syntax check is not proof that a feature works in the live game. Before calling anything done, check that new photos and questions actually appear where they belong.

## 5. Cross-session continuity and efficiency (mandatory, all contributors)
- At the start of a new chat, Work session, scheduled run or resumed task, inspect current main, the relevant active PR and its head/base, applicable standards, relevant plans and issue #40 handoff comments. Do not assume a previous conversation describes the current deployment. Record the inspected commit/ref.
- Use [ARCHITECTURE_REGISTRY.md](ARCHITECTURE_REGISTRY.md) as a navigation index, not a substitute for tracing actual code. Review only the relevant area; do not repeatedly inventory the entire game for a small edit.
- Before adding a file, loader, renderer, question bank, editor, event handler or state store, identify its existing equivalent and explain why reuse or a small extension is insufficient. Trace entry points, load order, shared state, callers and legacy fallbacks. Do not introduce parallel systems solely because a chat lacks context.
- Claim a bounded scope in issue #40 before overlapping/nontrivial edits: branch, intended files, goal, dependencies and PR. Check current open PRs before writing. Reconcile with current main rather than overwriting concurrent changes. If another contributor owns the same files, coordinate or work independently elsewhere.
- Use the [handoff template](DEVELOPMENT_HANDOFF.md) in the existing PR description or issue #40 at each meaningful checkpoint and before stopping. Do not create a new log file per conversation. Resume at the last verified checkpoint; inspect prior failure evidence before repeating a test or fix. Distinguish hypothesis from root cause.
- Keep work proportional: small corrections need a brief trace and focused tests; architectural changes need dependency inventory, baseline and regression coverage. Break large tasks into independently testable increments. Do not add unrelated features or speculative refactors to unblock a PR.
- Performance: measure cold and warm startup and in-app navigation separately where feasible; record request counts, transferred bytes, timings and relevant browser/console errors. Distinguish network fetch, parsing/execution, rendering and state restoration. Load only required resources when safe; defer optional course banks and lazy-load images without reducing original diagnostic quality. Preserve execution order and cross-course links; never blanket-defer scripts or delete legacy assets without dependency proof.
- Navigation: verify target view identity, not just presence of generic UI. Reproduce stale-page flashes, rapid transitions and return/resume flows. Inspect exceptions, competing handlers and stale async work before increasing timeouts or masking symptoms. Add regression tests without weakening existing assertions.
- End each increment with scope, changed files, evidence, limitations and next actionable step. Record verified deployment separately from source, test and merge status. Update registry entries only when their responsibilities or evidence change; use links to existing plans rather than duplicate content.

## 6. Stabilization and publication flow (owner priority, Dec 6, 2026)
- Stabilize current main before broad feature expansion. Preserve learning-critical work; defer optional new systems while shared publication blockers remain.
- Maintain one publication queue in coordination issue #40 using existing PRs and course plans. Do not create duplicate implementation branches or independent backlog systems. Record head/base, ownership, dependencies, check run, blocker and next step for each pending PR.
- When unrelated PRs fail the same check, compare against the current main baseline and investigate the shared failure once on a narrowly scoped repair branch. Do not weaken assertions, bypass required checks or label a failure inherited without evidence. Reconcile dependent PRs against the verified repair in order.
- Prefer small independently verified merges; check current base and head before merging, verify the resulting main and live deployment where applicable. Keep draft-only work and sensitive changes subject to existing approval rules.
- Keep the centralized verification and optimization task focused on pending authorized PRs, concrete shared blockers and measured performance; report meaningful milestones and genuine owner decisions. A scheduled run is not proof of work or deployment.
