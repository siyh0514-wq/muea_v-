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

## 2차 비판적 감사 및 개선 (2026-12-12)
기존 인사팀과 9개 전문 역할을 유지하고 performance-metrics, regression-testing, visual-quality를 추가했다. 총 13개 스킬(인사팀 1, 전문 역할 12). 기존 배정 코드에서 같은 경로를 수정하는 두 업무가 동시에 배정되는 결함을 실제 재현했다. 최종 독립 검수 장부 게이트도 없었다. 두 문제를 수정하고 기존 테스트를 보존했다.

- reads/writes: 단일 저장소 기준 정규 상대 경로. 동일 경로 및 상하위 경로의 읽기/쓰기 충돌은 대기 처리한다. 대소문자는 충돌 비교에만 정규화한다. 검수 업무는 검수 대상의 쓰기 경로를 자동 읽기 잠금으로 포함한다. 이 기능은 계획 단계의 충돌 검사이며 OS 권한 강제가 아니다.
- acceptance: 업무별 합격 기준. 기존 입력은 역할의 output을 기본값으로 사용한다. reviews: 독립 검수의 직접 선행 업무. 검수 직원은 생산 파일 수정 금지.
- max_active_workers: 기본 8, 예시 4, 허용 1–20. 같은 우선순위에서는 현재 역할 업무량이 적은 쪽을 우선한다. 기존 8점/직원, 추가 슬롯 역할당 1개·전체 3개 제한 유지. 같은 직원에게 배정된 여러 업무는 sequence 순서대로 실행하며 동시에 실행하지 않는다.
- failed: 실패 증거와 시도 횟수 필수. 3회 제한 유지. 재시도는 새로운 근거 또는 수정 가설이 있을 때만 실제 수행한다. 하위 검수는 수정 시 무효화하고 재실행한다.
- ledger_ready: 모든 업무가 done이고 쓰기 업무마다 release-verification의 명시적 완료 검수가 있을 때만 true. 장부의 증거는 호출자가 공급하며 실제 실행·CI 검증을 대체하지 않는다. 외부 검증과 사용자 승인 필수.

### 추가 역분석 근거
- [Superpowers parallel dispatch](https://github.com/obra/superpowers/blob/main/skills/dispatching-parallel-agents/SKILL.md), blob 3fa091b348bbe0a18eaa0e17e9092c97f7005cbe: 독립 업무, 제한된 소유 범위. [subagent-driven development](https://github.com/obra/superpowers/blob/main/skills/subagent-driven-development/SKILL.md), blob a58a66434953139af6c04fde9afd69028f96eb80: 구현과 검수 분리. GitHub API 336,515 stars, MIT.
- [wshobson/agents task coordination](https://github.com/wshobson/agents/blob/main/plugins/agent-teams/skills/task-coordination-strategies/SKILL.md), blob d1bb370779a10c6177f58453d67bb318c8b3705d: 의존성·파일 소유·합격 기준. [team composition](https://github.com/wshobson/agents/blob/main/plugins/agent-teams/skills/team-composition-patterns/SKILL.md), blob fc9ae1c523630d9ac00c692d17c0a101c0523d85: 최소 팀과 전문화. GitHub API 43,471 stars, MIT.
- Stars는 2026-12-12 조회 시점의 관심 지표이며 성능이나 실제 설치량이 아니다. 원본 코드를 복제하지 않고 기존 시스템에 구조를 적용했다.

### 실제 검증 범위
기존 13개 JS 배정 테스트 + 신규 7개 = 20개를 실제 V8 JavaScript 실행 환경에서 통과했다. Node CLI 및 GitHub CI 전체 실행은 별도 확인이 필요하다. 예시 업무 배정도 실행했다. 실제 직원 프로세스·자동 배포·외부 API는 실행하지 않았다.

### 3차 검수 보완
읽기 전용 조사만 완료된 장부가 독립 최종 검수 없이 ready가 되는 오류를 재현하고 수정했다. 이제 모든 업무는 완료된 release-verification의 의존성 범위에 포함되어야 한다. 변경 업무의 명시적 검수 요건도 유지한다. 누락된 업무는 missing_final_coverage에 표시된다. 기존 20개와 추가 1개, 총 21개 JavaScript 테스트 통과 (V8 환경). 실제 CI와 외부 실행은 별도 검증 대상이다.

### 인사팀 업무 분리 및 과부하 최종 재검수

인사팀이 전문 업무 대기열에 중복 등록되는 잘못된 명부와 산출물 정의가 없는 직원이 허용되는 문제를 실제 이전 코드에서 재현 후 차단했다. 역할별 부하, 배정 용량, 사용률, 용량 대기 업무 수·잔여 작업량을 출력한다. 기존 21개에 신규 3개 테스트를 추가했으며, 그중 하나는 100개 결정론적 배정 사례를 확인한다. 정확한 JS 소스와 명부를 격리된 V8 실행 환경에서 검증했다. 실제 Node CLI 파일 입출력 및 GitHub CI는 미검증 상태다.

## File-specific organization
See [FILE_STAFFING.md](FILE_STAFFING.md). The new file ownership registry and intake router complement the existing planner. 25 skill roles including separate HR. Preserve original files, independent review and existing tests. No paid agent runtime is started.
