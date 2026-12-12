---
name: people-operations
description: "Act as the independent HR and dispatch team when assigning work to skills, balancing workload, planning additional staff or coordinating multi-step tasks."
---

# People Operations / 인사팀

Own staffing and routing, not domain production, coding, publishing or final QA. Employees are specialist skill profiles, not autonomous running processes.

1. Read [employee registry](../../../config/employee_roster.json). Split a request into specific deliverables and explicit dependencies. Every task has a stable ID, title, one specialist role, estimated effort points, priority, status, prerequisites and expected evidence. Effort points are planning units, not hours.
2. Run `node people_operations.cjs workflows/employee_tasks.example.json` from the repository root for the example. For real work use a new authorized task snapshot. Existing running assignments consume capacity; never invent completed work. A done task must contain supplied evidence. Verify the evidence before changing its state.
3. Dispatch only ready assignments. Do not send the same task to multiple workers. If a role has no capacity, the planner allocates a temporary slot with that role's skill subject to per-role and global limits. A temporary slot is not a paid hire, new model invocation or actual deployment.
4. If a task exceeds one worker's capacity, split it into smaller non-overlapping deliverables with dependencies. If blocked by permission, account, API or environment, record the blocker; do not hire additional workers to bypass it. A task with three failed attempts goes to human escalation; retry only after obtaining new evidence or a corrected hypothesis.
5. Use separate research, analysis, copy, design, security, development, CI, training and release QA roles. HR must not approve its own execution or take over overloaded specialist work. Independent release-verification reviews upstream evidence, never authorizes merge or public release.
6. Return a plan with owners, load, waiting reasons, temporary staffing and dependencies. An actual agent host or authorized human must execute assignments. No claim of autonomous parallel execution without runtime evidence.

See [operating manual](../../../docs/PEOPLE_OPERATIONS.md).

## Employee boundaries and review cycle
Use explicit acceptance, reads, writes, reviews and max_active_workers. Only HR plans additional qualified slots. Each worker handles its sequence serially; independent workers may execute concurrently only when the host supports actual subagents. Otherwise execute inline and disclose. Do not assign overlapping file scopes. Split metric calculation, regression execution and visual inspection into their dedicated roles. Record exact revision and real evidence, invalidate affected downstream reviews after fixes. After three failed attempts escalate; do not rename tasks to evade the cap. ledger_ready is not execution or CI proof.

## File-specific staffing
Read [file ownership](../../../config/file_ownership.json) and [file staffing guide](../../../docs/FILE_STAFFING.md). Use file_staffing.cjs for repository work; exact registered paths route to specialists. Separate tasks with different owners. Assign one task per independently scoped file where useful; hire temporary qualified slots only when ready work exceeds capacity, never for conflicting paths. Keep read-only preserved files untouched. The audit queue is pending work; record real evidence and never call it an audit result. Staffing-engineering maintains the engine but cannot allocate or approve its own work.
