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
