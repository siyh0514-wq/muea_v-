# ME= 직원제 운영 / People Operations

## Roles and ownership

The separate HR skill people-operations coordinates nine specialists (one base slot each). See config/employee_roster.json for department, duty, deliverable and capacity. Every task belongs to one role; HR does not perform specialist work. Existing six roles remain unchanged. Three new roles split evidence gathering, editorial writing and independent release acceptance away from overloaded analysis, design and skill evaluation.

## Planning cycle

Use Node.js 22 (standard library only). No external API key is required.

    node people_operations.cjs workflows/employee_tasks.example.json
    node tests/test_people_operations.cjs

For a real project create a task JSON snapshot following the example, with status pending/running/done/blocked. Running tasks must name a valid worker; done tasks must include evidence and finished dependencies. The caller must verify evidence and update state. Plan results are not execution records. A plan can be saved to a new file as the optional second CLI argument; existing files are not overwritten.

Default capacity is 8 estimated effort points per worker per planning cycle (not measured time). Higher priority tasks are assigned first; one worker never exceeds capacity. Existing running work is reserved. When eligible demand exceeds specialist capacity, up to one additional temporary slot per role and three across the project are assigned. Staff are not real independent processes. Blocked dependencies, oversized tasks and attempts at or above three do not cause hiring. Oversized tasks must be decomposed; repeated failure requires evidence or escalation. The planner validates DAG cycles, IDs, role, status, input limits and dependencies. Independent QA depends on upstream work.

## Source comparison (2026-12-12 KST)

Public GitHub metadata and README source inspected:
- [Paperclip](https://github.com/paperclipai/paperclip), 121188 stars, README blob 0bfdad1a5c6be0b1625860c7525beb04bed99f7e: role hierarchy, task ownership, budget/approval gates and staffing. Adapted to a bounded local planner; no external service installed.
- [OpenAI Symphony](https://github.com/openai/symphony), 28389 stars, README blob e0f24a048407bb6a9524d6560c2e0070a392a4ce: isolated implementation runs; retained separation of task owners.
- [Superpowers](https://github.com/obra/superpowers), 336514 stars, README blob 881663f720be7160e1502c790eab011796d3f278: focused tasks and review gates.
- [mattpocock/skills](https://github.com/mattpocock/skills), 345129 stars, README blob f7038f139299985eea6c3e18398dbafb379a0010: narrow composable skills.
- [OpenAI orchestration guidance](https://developers.openai.com/api/docs/guides/agents/orchestration): manager retains ownership while using specialists.

Stars are a popularity snapshot, not adoption or quality. This is original implementation, not third-party code installation or a complete trending ranking. Existing nine-project source comparison is retained in SKILL_BENCHMARK_2026-12-12.md.

## Safety and delivery

No automatic API calls, social posts, credential changes, CI bypass, new subscriptions or autonomous agent spawning. Use independent QA and real test evidence. Existing GitHub runner issue remains a separate administrative blocker. The planner allocates work only; persistent distributed execution, real agent hiring and automatic retry execution are not implemented.
