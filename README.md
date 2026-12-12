# ME= Creator Automation / AI 숏폼 자동화

An early-stage Python toolkit for preparing short-form video from an image and a script, with a focus on Korean-speaking independent creators. This repository is a prototype, not a production-ready publishing platform.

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
