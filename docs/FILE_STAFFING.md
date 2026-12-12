# 파일별 AI 직원 운영 — 2026-12-12

직원은 Agent Skills의 전문 직무입니다. 인사팀은 파일 소유권, 독립 작업, 업무량, 의존성을 관리합니다. 실제 AI 실행 프로세스 고용은 별도의 호스트/어댑터가 필요합니다.

## 최신 구조 분석
| 프로젝트 | GitHub Stars (2026-12-12 조회) | 확인한 구조 | 적용 |
|---|---:|---|---|
| [Paperclip](https://github.com/paperclipai/paperclip) | 121,189 | [직원·업무·승인·예산](https://docs.paperclip.ing/guides/welcome/key-concepts/) | 직무 분리, 파일 소유권, 결재 및 실제 실행 분리 |
| [Superpowers](https://github.com/obra/superpowers) | 336,521 | 기존 스킬 벤치마크의 병렬 독립 작업·검수 | 파일 충돌 차단, QA 분리 |
| [n8n](https://github.com/n8n-io/n8n) | 213,893 | [작업자 큐와 동시성](https://github.com/n8n-io/n8n-docs/blob/main/docs/deploy/host-n8n/configure-n8n/scaling/enable-queue-mode.md) | 기존 용량 제한·가상 추가 슬롯 유지 |
| [LangGraph](https://github.com/langchain-ai/langgraph) | 46,210 | [상태 보존과 복구](https://langchain-ai.github.io/langgraph/concepts/persistence/) | 선행 업무와 재시도 장부; 실제 영속 실행은 미구현 |
| [Cloudflare Security Audit](https://github.com/cloudflare/security-audit-skill) | 85,429 | 기존 보안 검토 스킬 | 파일 경계와 최소 권한 |

[Skill Leaderboard](https://www.skillleaderboard.com/) 조회에서 Superpowers 약 336k, 최근 30일 +20.2k; Cloudflare 약 84.5k, +14.6k. 외부 집계의 근사값이며 위 GitHub 직접 조회 시점과 다를 수 있습니다. Stars는 설치 수·업무 성과가 아닙니다. 독립 구현이며 외부 프레임워크 설치·실행 또는 최신 전체 순위 입증은 하지 않았습니다.

## 직원별 책임
- **ci-repair** (인프라 운영팀): GitHub Actions 실행 장애 진단 → 실패 로그·실행 서버·정책 증거
- **evidence-debugging** (개발팀): 코드 결함 재현 및 최소 수정 → 재현 사례·패치·회귀 테스트
- **secure-review** (정보보안팀): 권한·입력·파일·의존성 보안 검토 → 취약점 근거·보안 수정 요구
- **trend-research** (시장조사팀): 최신 공개 자료·콘텐츠·스킬 조사 → 날짜·출처·관측값 원본
- **viral-reverse-analysis** (데이터분석팀): 검증된 조사·지표를 전략과 실험 가설로 종합 → 비교표·검증 가능한 가설
- **creative-copy** (콘텐츠기획팀): 근거에 맞는 후킹·카피·대본 설계 → 검토 가능한 원고·스토리 JSON
- **cardnews-production** (디자인팀): 승인 원고 기반 Figma·SVG 카드뉴스 제작 → 편집 가능한 결과물·레이아웃 확인
- **skill-evaluation** (인재교육팀): 스킬 구조·평가 사례·교육 및 개선 → 스킬 변경·평가 기록
- **release-verification** (독립 품질관리팀): 독립 최종 감사 및 출시 여부 판정 → 실행 증거·미해결 결함·승인 요청
- **performance-metrics** (데이터분석팀): 관측 데이터 정규화·분모 검증·지표 계산 → 계산식·비교 가능성·누락값
- **regression-testing** (품질검수팀): 독립 회귀 테스트 실행 → 실제 테스트 로그·종료 상태·검증 범위
- **visual-quality** (품질검수팀): 실제 카드뉴스 시각 검수 → 카드별 통과·실패·수정 요청
- **pipeline-engineering** (자동화 개발팀): main.py 처리 흐름, 메타데이터, 입력·완료 상태 → 실행 경로·상태 회귀 테스트
- **video-engineering** (영상 제작 기술팀): 영상 생성 API와 숏폼 제작 코드, 실제 출력 상태 → 검증된 파일·미완료 상태·API 테스트 범위
- **keyword-engineering** (키워드 기술팀): 키워드 추천·선택·대본 엔진 → 선택 검증·출처 구분·회귀 사례
- **localization-engineering** (다국어 기술팀): 언어·버전 생성 및 고유 파일 저장 → 언어별 원고·버전 보존 테스트
- **web-engineering** (웹 개발팀): 웹 UI·API·HTML 렌더링 → 입력 검증·안전 렌더링·실행 결과
- **configuration-engineering** (설정관리팀): API·모델·환경 설정 구조 검증 → 설정 스키마·의존성·민감정보 비노출 기록
- **workflow-engineering** (워크플로 기술팀): 노코드·자동화 JSON 및 도구 간 연결 검증 → 입출력 계약·오류 처리·수동 승인 경계
- **dependency-maintenance** (설치·공급망팀): 패키지·설치 스크립트·환경 보안 → 의존성 검증·설치 오류·공급망 근거
- **documentation-maintenance** (문서관리팀): README와 상세 사용법 동기화, 원문 보존 → 기존 구조 대비 검증·링크·사실 상태
- **artifact-custody** (데이터보존팀): 입력·출력·캐시·예시 자료의 보존 및 위험 검토 → 파일 목록·보존 상태·안전 처리 제안
- **staffing-engineering** (인사시스템 개발팀): 인사팀 배정 엔진·직원 명부·파일 소유권·작업 장부 → 배정 코드·정책 검증·충돌 테스트
- **test-engineering** (테스트 개발팀): 회귀 테스트 작성 및 구조 검증 코드 유지 → 추가 테스트·실패 재현·실행 명령
- **people-operations**: 업무 접수, 분해, 파일 소유권 확인, 과부하 조정, 검수 의존성 관리. 구현 및 최종 승인 금지.

## 사용
```bash
node file_staffing.cjs --check
node file_staffing.cjs --audit
node file_staffing.cjs workflows/file_staffing.example.json
node tests/test_file_staffing.cjs
``
--check는 Git 추적 파일과 명부의 정확한 일치만 확인합니다. --audit는 전 파일 점검에 필요한 미완료 업무를 생성합니다. 각 업무의 실제 결과는 후속 호출자가 증거를 기록해야 합니다. tasks JSON의 role:auto는 대상 파일의 동일 소유자로 자동 결정됩니다. 쓰기 권한은 명부의 maintain 및 동일 역할로 제한됩니다. 여러 소유자에 걸친 수정은 HR에서 나누어야 합니다. preserve 파일은 이 라우터로 수정할 수 없습니다. 읽기 전용 검수자는 명부에 등록된 파일을 검토할 수 있습니다. 추가 인력은 기존 정책(직무당 1, 전체 3, 활성 8)에 따라 임시 역할 슬롯으로 계획합니다. 실행·고용·배포는 하지 않습니다. 경로 제한은 계획 계층이며 OS 샌드박스를 대체하지 않습니다.

## 보안 수정
shorts_creator.py의 상품명 기반 경로와 반복 덮어쓰기를 제거하고, 매 작업 고유 디렉터리를 사용합니다. Studio는 수동 이동 링크로만 표시합니다. multilingual_selector.py도 작업별 고유 디렉터리에 순번 파일을 배치합니다. 데이터값을 파일명에 쓰지 않습니다. 회귀 테스트는 tests/test_output_safety.py에 포함합니다. GitHub 전체 CI 및 실제 외부 API 검증은 미완료입니다.

## 2차 비판적 검수
기존 파일 배분에서 스킬관리 29개·문서관리 20개가 집중되고 모든 QA 배치가 회귀검수 직무 하나로 몰리는 문제를 확인했습니다. 별도 스킬 계약 기술·기술문서·독립 보안검수·독립 문서검수 4개 역할로 분리했습니다. QA는 명부의 실제 reviewer별로 최대 6개 파일씩 배정하고 검수 파일 읽기 범위를 명시합니다. QA 직원은 쓰기 금지, 파일 소유권을 벗어난 일반 직원의 대상 배정은 거절합니다. 총 29개 역할, 110개 추적 파일. 외부 실행은 미구현입니다.
