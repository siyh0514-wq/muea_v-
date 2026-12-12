# Claude Code 연결 안내

기존 29개 역할을 Claude Code 프로젝트 스킬 및 서브에이전트로 연결합니다. 기존 .agents 원문과 인사 배정 엔진을 보존합니다.

## 실행
```bash
git clone --branch fix/verified-workflow-status https://github.com/siyh0514-wq/muea_v-.git
cd muea_v-
claude
```
Claude Code 설치·로그인과 GitHub 접근 권한 승인은 사용자 계정에서 진행해야 합니다. 기존 복제본은 로컬 변경을 보존하고 개선 브랜치를 선택하세요. Claude Code에서 /agents로 직원 정의를 확인하고 /people-operations로 인사팀을 호출합니다. 예시: 현재 파일 소유권을 확인하고 오류 수정 업무를 전문 직원에게 배정해 독립 검수까지 진행해.

CLAUDE.md는 AGENTS.md를 연결합니다. .claude/skills/<role>/SKILL.md는 원본 스킬을 참조하며 .claude/agents/<role>.md는 실제 Claude Code용 서브에이전트 정의입니다. 직원 명부와 file_staffing.cjs, people_operations.cjs는 기존 배정 규칙을 유지합니다.

```bash
node tests/test_claude_compat.cjs
node file_staffing.cjs --check
node tests/test_people_operations.cjs
node tests/test_file_staffing.cjs
```
Claude 일반 채팅의 ZIP 업로드와는 다른 프로젝트 연결 방식입니다. 호환 구조 검사는 실제 Claude 로그인, Agent 호출 또는 전체 CI 실행을 증명하지 않습니다. 외부 도구는 사용자가 별도 연결해야 합니다. 기존 CI 장애는 해결된 것으로 처리하지 않습니다.

공식 문서: https://code.claude.com/docs/en/skills , https://code.claude.com/docs/en/sub-agents , https://code.claude.com/docs/en/memory .
