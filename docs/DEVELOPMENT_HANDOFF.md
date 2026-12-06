# Development handoff — reusable checkpoint template

Use this template inside the existing PR or coordination issue #40, not as a new file per chat. Keep it concise and update at a meaningful checkpoint. Link existing plans and tests rather than copying them.

- Goal / authorized scope:
- Current main SHA and working branch / PR:
- Relevant standards and active implementation inspected:
- Existing systems reused; justification for any new module:
- Concurrent work / intended files:
- Completed changes and why:
- Evidence: commit, tests, workflow links, measured performance (if relevant):
- Status: implemented / tested / merged / live (separate):
- Known failures, suspected vs confirmed cause, approaches already attempted:
- Remaining risks / owner decisions:
- Next smallest actionable step:

## Resume protocol

Read current main and the relevant checkpoint first; check for newer commits, PR status, conflicting edits and actual deployment. Reuse the existing implementation. Do not restart a completed phase or rerun a failed approach without a reason. For small edits a short PR note is sufficient. For large changes split into independently testable increments and preserve the existing verification gates.
