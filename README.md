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

[AGENTS.md](AGENTS.md) → [.agents/skills](.agents/skills/)의 6개 역할별 스킬. 조사 기록: [구조 벤치마크](docs/SKILL_BENCHMARK_2026-12-12.md).

```bash
python verify_project.py
python -m unittest discover -s tests -v
node --test tests/test_web_rendering.cjs
```

첫 명령은 저장소의 Python 소스 문법, JSON 파싱, 스킬 이름·참조·평가 경로를 검사하는 오프라인 사전 검사입니다. input/output 사용자 데이터는 대상에서 제외합니다. 두 번째와 세 번째 명령은 동작 회귀 검사입니다. GitHub Actions의 Python 3.11/3.12 검사와 원래 실패 기록을 유지합니다.

### Current blocker / 현재 장애

PR #4의 GitHub Actions는 Runner ID 0, 빈 실행 단계, 다운로드 로그 404로 실패했습니다. 코드가 실행된 증거가 없으며, 근본적인 계정/실행 정책 오류 메시지는 현재 연결에서 읽을 수 없습니다. 저장소 전수 실행, 실계정 API, 원본 브랜치 병합은 미완료입니다. 로컬 검증 결과와 GitHub CI 결과를 혼동하지 않습니다.

## 인사팀 및 직원 배정

[운영 매뉴얼](docs/PEOPLE_OPERATIONS.md) · [직원 명부](config/employee_roster.json). 기존 6개 전문 스킬을 유지하고, 시장조사·카피·독립 QA를 분리했습니다. HR은 업무량과 의존성을 검사해 임시 인력 슬롯을 배정합니다. `node people_operations.cjs workflows/employee_tasks.example.json`으로 예시를 실행하며, `node tests/test_people_operations.cjs`로 배정 로직을 검증합니다. 실제 AI 직원 실행이나 유료 고용을 자동으로 시작하지 않습니다.

### 인사팀 추가 검증
인사팀 1개 + 전문 직원 역할 12개로 세분화했습니다. 지표 계산, 회귀 테스트, 시각 검수는 각각 별도 직원입니다. 기존 Node 배정 엔진에 파일 충돌 차단, 동시 활성 직원 한도, 실패 재시도 증거, 독립 검수 장부 게이트를 추가했습니다. [운영 매뉴얼](docs/PEOPLE_OPERATIONS.md) 참조. 실제 서브에이전트 실행·자동 고용은 별도 호스트 기능이 필요합니다.
