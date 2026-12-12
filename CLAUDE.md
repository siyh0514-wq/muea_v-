# ME= Creator Automation — Claude Code

@AGENTS.md

## Employee workflow
- Start multi-step requests with /people-operations. The main Claude session coordinates named employees, using the HR plan.
- Run `node file_staffing.cjs --check` and `node file_staffing.cjs <tasks.json>` to validate exact file ownership and obtain assignments. Respect dependency, capacity, retry and file-conflict gates.
- Use the Agent tool with the named project subagent matching each ready assignment. An extra employee slot means another invocation of the same qualified agent. Only independent scopes may run concurrently. If parallel execution is unsupported, work sequentially and disclose this.
- Pass task ID, exact revision, approved file paths and acceptance criteria. Workers cannot delegate recursively. Record actual results, replan and invalidate stale reviews after fixes. Independent QA must verify the exact revision before release.
- Never delete checks, bypass permissions, disclose credentials, publish, merge, deploy or incur additional paid API calls without owner approval. A plan is not evidence of execution.
- Canonical definitions remain under .agents/skills; Claude wrappers refer to them. File ownership and reviewer boundaries are procedural safeguards, not OS sandbox enforcement.
