# ME= Creator Automation / AI 숏폼 자동화

An early-stage Python toolkit for preparing short-form video from an image and a script, with a focus on Korean-speaking independent creators. This repository is a prototype, not a production-ready publishing platform.

## 빠른 시작 및 기존 사용 가이드

| 가이드 | 경로 |
|---|---|
| 설치 | [INSTALLATION.md](INSTALLATION.md) |
| 즉시 시작 | [START_NOW.md](START_NOW.md) |
| API 설정 | [API_SETUP_GUIDE.md](docs/API_SETUP_GUIDE.md) |
| 키워드 추천·선택 | [KEYWORD_SELECTOR.md](docs/KEYWORD_SELECTOR.md) |
| 웹 UI | [WEB_UI_GUIDE.md](docs/WEB_UI_GUIDE.md) |
| 설명란 자동 생성 | [DESCRIPTION_GUIDE.md](docs/DESCRIPTION_GUIDE.md) |
| 자동화 구성 | [AUTOMATION_STRUCTURE.md](AUTOMATION_STRUCTURE.md) |
| 화면 예시 | [WEB_UI_SCREENSHOTS.md](docs/WEB_UI_SCREENSHOTS.md) |

기존 README 원문 317줄은 [역사적 원문](docs/archive/README-original.md)에 그대로 보존했습니다. 과거의 예상 수익·비용·CTR·조회수·실행 시간은 현재 실측 결과가 아니며, 기존 가이드의 실제 기능 여부는 아래 구현 현황을 기준으로 구분합니다.

## Current implementation / 구현 상태

| Component | Status |
|---|---|
| Image/script pairing, JSON metadata | Implemented; offline regression coverage is partial |
| Gemini image analysis and metadata suggestions | API integration exists; live testing pending |
| Thumbnail | Basic image copy; not a full text-overlay renderer |
| D-ID video | API request and polling code exists; live testing pending |
| Product research | Placeholder; availability and price unverified |
| YouTube publishing | Placeholder; no confirmed upload |
| Keyword CLI and web interface | Source files present; runtime verification pending |
| Workflow JSON templates | Configuration examples; not verified deployments |

A nonempty `.mp4` path is only a basic file check, not proof of playable media. Failed video generation preserves the original inputs. AI-generated suggestions require human review. No measured revenue, view count, conversion improvement, or fixed cost guarantee is claimed.

## Offline tests (no API keys)

```bash
python -m venv .venv
# Activate the environment for your operating system.
python -m unittest discover -s tests -v
```

The standard-library-only tests cover unverified product results, simulated upload behavior, preview/thumbnail extension preservation and source-file preservation when a video is not generated. External APIs are mocked where applicable. CI configuration is provided in `.github/workflows/tests.yml`; see the Actions tab for actual run status.

## Experimental live workflow

```bash
python -m pip install -r requirements.txt
```

Copy `.env.example` to `.env` locally and configure your own provider credentials. Live APIs may incur costs, send input media to third-party providers, and require compatible models and account permissions. Do not commit credentials or media without permission.

Place matching files such as `input/images/example.jpg` and `input/scripts/example.json` in the input directories. Example script:

```json
{"title":"Example video","script_text":"A short sample script.","duration":30,"category":"general"}
```

Run `python main.py`. Review the output in `output/optimized/`, `output/thumbnails/` and `output/videos/`. Do not assume the result was published. The optional entry points are `python main.py --keyword` and `python main.py --web`; their live behavior is not yet verified. 

## Structure

- `main.py`: core workflow
- `keyword_selector.py`, `keyword_selector_web.py`, `multilingual_selector.py`: selection interfaces and language-related code
- `config/`, `prompts/`, `workflows/`: configuration and workflow examples
- `tests/`: offline regression tests
- `docs/` and `INSTALLATION.md`: existing reference material (some older examples and performance assumptions have not yet been independently validated)

## 한국어 안내

이미지와 대본을 바탕으로 숏폼 제작을 지원하는 초기 개발 단계의 Python 프로젝트입니다. 현재 제품 판매 여부와 YouTube 업로드는 실제 구현이 완료되지 않았으며, 수익·조회수·비용 관련 수치를 보장하지 않습니다. 외부 API를 호출하지 않는 테스트와 실제 연동 테스트를 구분합니다. 영상 생성이 실패하거나 미리보기만 반환되는 경우 입력 원본을 보존합니다.

## Contributing and licensing

See [CONTRIBUTING.md](CONTRIBUTING.md). A repository-wide open-source license has not yet been granted; redistribution rights must be verified before adoption. The public repository is not automatically open source merely because its code is visible.

## Roadmap (not implemented claims)

- Validate media contents and add explicit dry-run status.
- Implement provider-independent adapters and reproducible offline workflows.
- Verify real integrations with explicit user approval.
- Audit third-party rights, adopt a suitable license, and prepare a versioned release.

## 상세 사용 흐름 및 보존된 기능

1. 로컬 Python 환경을 구성하고 필요한 패키지만 설치합니다. API 키는 환경변수 또는 로컬 .env에 보관합니다.
2. 이미지와 같은 이름의 JSON 대본을 input 폴더에 넣습니다. [대본 양식](input/scripts/script_template.json), [예시](input/scripts/examples.json)를 참고합니다.
3. 이미지 분석, 키워드 제안, 메타데이터 저장, 썸네일용 이미지 복사, D-ID 호출 코드는 유지됩니다. 실제 API 호출은 비용과 권한이 필요한 실험 기능입니다.
4. 결과가 미완료인 경우 입력을 보존합니다. 완료 입력은 이전 작업을 덮어쓰지 않는 별도 작업 폴더에 보관합니다. 파일의 존재만으로 재생 가능 여부까지 보장하지 않습니다.
5. 키워드 터미널 모드: `python main.py --keyword`; 웹 모드: `python main.py --web` (127.0.0.1 로컬 전용). 웹 입력 검증, 분석 토큰, HTML 이스케이프를 적용했습니다. 배포형 서비스 인증은 구현되지 않았습니다.
6. 다국어·영상 품질 선택: `python auto_video_creator.py --help`; 실제 영상이 생성되지 않으면 성공으로 표시하지 않습니다. 라이브 API와 4K 결과는 미검증입니다.
7. 제품 판매 여부와 실제 YouTube 업로드는 검증되지 않은 구현 또는 계획입니다. 기존 노코드 워크플로 예시는 [workflows](workflows/)에 보존합니다. 자동 게시하지 않습니다.

## Independent creator tools / 독립 모듈

- [S](https://github.com/siyh0514-wq/S): 제공된 Instagram/YouTube 분석 CSV의 관측값 비교.
- [muea.v](https://github.com/siyh0514-wq/muea.v): 분석 JSON → 카드 원고 → SVG 및 Figma 개발용 플러그인. 사용자별 강조 수치와 색상을 유지합니다.
- [youtube-prompt-generator](https://github.com/siyh0514-wq/youtube-prompt-generator): 제작 원고 프롬프트.
- [youtube-auto](https://github.com/siyh0514-wq/youtube-auto): 로컬 작업 대기열.
- [k-genre-renderer](https://github.com/siyh0514-wq/k-genre-renderer): Remotion 기반 로컬 렌더러 (실제 렌더 미검증).

각 저장소는 독립 설치 및 실행이 필요한 모듈입니다. 통합 배포 및 자동 연결이 완성되었다는 의미는 아닙니다.

## Agent Skills and regression gate

[AGENTS.md](AGENTS.md) → [.agents/skills](.agents/skills/)의 13개 역할별 스킬(인사팀 1개, 전문 직원 12개). 조사 기록: [구조 벤치마크](docs/SKILL_BENCHMARK_2026-12-12.md).

```bash
python verify_project.py
python -m unittest discover -s tests -v
node --test tests/test_web_rendering.cjs
node tests/test_people_operations.cjs
```

첫 명령은 저장소의 Python 소스 문법, JSON 파싱, 스킬 이름·참조·평가 경로를 검사하는 오프라인 사전 검사입니다. input/output 사용자 데이터는 대상에서 제외합니다. 나머지 명령은 Python, 웹 렌더링, 직원 배정의 동작 회귀 검사입니다. GitHub Actions의 Python 3.11/3.12 검사와 원래 실패 기록을 유지합니다.

### Current blocker / 현재 장애

PR #4의 GitHub Actions는 Runner ID 0, 빈 실행 단계, 다운로드 로그 404로 실패했습니다. 코드가 실행된 증거가 없으며, 근본적인 계정/실행 정책 오류 메시지는 현재 연결에서 읽을 수 없습니다. 저장소 전수 실행, 실계정 API, 원본 브랜치 병합은 미완료입니다. 로컬 검증 결과와 GitHub CI 결과를 혼동하지 않습니다.

## AI 직원 조직 및 인사팀 / People Operations

사용자(대표)의 요청을 인사팀이 분해하고, 전문 직원에게 전담 업무를 배정합니다. 제작과 검수는 분리합니다. 직원은 스킬 역할이며 실제 고용 인원이나 실행 중인 AI 프로세스를 의미하지 않습니다.

### 직원 명부 (13개 역할)

| 직원 스킬 | 부서 | 담당 업무 | 산출물 |
|---|---|---|---|
| [people-operations](.agents/skills/people-operations/SKILL.md) | 인사팀 | 업무 분해·배분·과부하·추가 슬롯 관리 | 배정표·대기 사유·검수 의존성 |
| [ci-repair](.agents/skills/ci-repair/SKILL.md) | 인프라 운영팀 | GitHub Actions 실행 장애 진단 | 실패 로그·실행 서버·정책 증거 |
| [evidence-debugging](.agents/skills/evidence-debugging/SKILL.md) | 개발팀 | 코드 결함 재현 및 최소 수정 | 재현 사례·패치·회귀 테스트 |
| [secure-review](.agents/skills/secure-review/SKILL.md) | 정보보안팀 | 권한·입력·파일·의존성 보안 검토 | 취약점 근거·보안 수정 요구 |
| [trend-research](.agents/skills/trend-research/SKILL.md) | 시장조사팀 | 최신 공개 자료·콘텐츠·스킬 조사 | 날짜·출처·관측값 원본 |
| [viral-reverse-analysis](.agents/skills/viral-reverse-analysis/SKILL.md) | 데이터분석팀 | 검증된 조사·지표를 전략과 실험 가설로 종합 | 비교표·검증 가능한 가설 |
| [creative-copy](.agents/skills/creative-copy/SKILL.md) | 콘텐츠기획팀 | 근거에 맞는 후킹·카피·대본 설계 | 검토 가능한 원고·스토리 JSON |
| [cardnews-production](.agents/skills/cardnews-production/SKILL.md) | 디자인팀 | 승인 원고 기반 Figma·SVG 카드뉴스 제작 | 편집 가능한 결과물·레이아웃 확인 |
| [skill-evaluation](.agents/skills/skill-evaluation/SKILL.md) | 인재교육팀 | 스킬 구조·평가 사례·교육 및 개선 | 스킬 변경·평가 기록 |
| [release-verification](.agents/skills/release-verification/SKILL.md) | 독립 품질관리팀 | 독립 최종 감사 및 출시 여부 판정 | 실행 증거·미해결 결함·승인 요청 |
| [performance-metrics](.agents/skills/performance-metrics/SKILL.md) | 데이터분석팀 | 관측 데이터 정규화·분모 검증·지표 계산 | 계산식·비교 가능성·누락값 |
| [regression-testing](.agents/skills/regression-testing/SKILL.md) | 품질검수팀 | 독립 회귀 테스트 실행 | 실제 테스트 로그·종료 상태·검증 범위 |
| [visual-quality](.agents/skills/visual-quality/SKILL.md) | 품질검수팀 | 실제 카드뉴스 시각 검수 | 카드별 통과·실패·수정 요청 |

### 업무 분배 및 과부하 대응

- 직원당 계획 업무량: 8점. 시간이나 비용의 실측 단위가 아닙니다.
- 직무당 추가 슬롯 최대 1개, 전체 추가 슬롯 최대 3개.
- 기본 동시 활성 직원 한도 8개. 우선순위와 역할별 현재 부하를 고려합니다.
- 선행 업무, 파일 읽기·쓰기 충돌, 직원별 작업 순서, 용량 제한을 확인합니다.
- 실패 시 근거를 기록하고 담당 직원에게 재배정합니다. 동일 문제는 최대 3회 시도 후 별도 장애로 분류합니다.
- 독립 회귀 테스트와 시각 검수를 거쳐 최종 감사가 모든 업무를 포함해야 장부 완료 조건이 충족됩니다. 장부 완료는 실제 실행·CI 성공 증명이 아닙니다.

### 실행 방법 (Node.js 22, 외부 API 불필요)

```bash
node people_operations.cjs workflows/employee_tasks.example.json
node tests/test_people_operations.cjs
```

첫 번째 명령은 예시 배정 계획을 출력하고, 두 번째 명령은 배정 엔진의 회귀 테스트를 실행합니다. 실제 업무에서는 별도 작업 JSON에 담당 역할, 목적, 우선순위, 업무량, 선행 조건, 파일 범위, 합격 기준, 실제 증거를 기록합니다. 새 결과 파일을 선택적으로 저장할 수 있으며 기존 파일은 덮어쓰지 않습니다.

### 업무 흐름

요청 → 인사팀 → 자료 조사·개발·보안 → 지표 계산 → 바이럴 전략 → 카피 → 디자인 → 독립 회귀 및 시각 검수 → 최종 감사 → 사용자 승인.

실패한 작업은 담당 직원에게 돌아갑니다. 실제 병렬 실행과 자동 재시도는 지원하는 에이전트 호스트가 필요합니다. 이 저장소의 인사관리 실행 코드는 배정 계획을 생성하며, 독립 에이전트 실행·유료 고용·외부 게시를 직접 시작하지 않습니다.

### 인사관리 파일

- [직원 명부](config/employee_roster.json)
- [배정 엔진](people_operations.cjs)
- [업무 예시](workflows/employee_tasks.example.json)
- [회귀 테스트](tests/test_people_operations.cjs)
- [운영 매뉴얼 및 조사 근거](docs/PEOPLE_OPERATIONS.md)
- [인기 스킬 구조 벤치마크](docs/SKILL_BENCHMARK_2026-12-12.md)

### 검증 기록 (2026-12-12)

- 검증 대상 코드 기준 커밋: `23634ced07e9631161c06e44748152f9db7cf22c`.
- 해당 커밋에서 인사관리 소스와 테스트를 직접 읽어 V8 JavaScript 실행 환경에서 24개 배정 테스트를 통과했습니다. Node CLI 전체, GitHub Actions 및 전체 서비스 실행 검증을 대체하지 않습니다.
- 예시 계획: 12개 업무 중 4개 배정, 8개 대기, 추가 가상 슬롯 1개. 이는 실제 업무 수행 결과가 아닙니다.
- GitHub Actions 오류는 별도 미해결 장애로 유지합니다. 검사 삭제, 강제 통과, 원본 브랜치 강제 병합을 하지 않습니다.
- 기존 README 원문은 [보존 문서](docs/archive/README-original.md)에서 확인할 수 있습니다.
