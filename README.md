# YouTube 숏폼 자동화 시스템 (AI 기반)

> 이미지와 대본을 이용한 AI 숏폼 제작 지원 시스템입니다. 실제 영상 생성과 자동 업로드는 검증 상태가 서로 다릅니다.

> **현재 상태:** 기존 사용 안내를 README 본문에 복원했습니다. 미구현 기능은 구현 목표, 과거 예상 비용·성과는 미검증 예시로 구분합니다. 외부 API를 사용하기 전에 비용·권한을 확인하세요. [최신 구현 현황](#current-implementation--구현-상태)을 참고하세요.

## 📚 빠른 시작 가이드

**처음 사용하시나요? 아래 가이드를 먼저 읽어보세요!**

| 가이드 | 설명 | 중요도 |
|--------|------|--------|
| 🔧 **설치 가이드** ⭐ | 뭘 설치해야 하나요? | ⭐⭐⭐ **필수!** |
| 🚀 **즉시 시작** | 3단계로 바로 시작하기 | ⭐⭐⭐ |
| 📄 **설명란 자동 생성** | YouTube 설명란 사용법 | ⭐⭐⭐ |
| 🔑 **API 설정** | API 키 발급 및 설정 | ⭐⭐⭐ |
| 🌐 **웹 UI** | 클릭으로 키워드 선택 | ⭐⭐ |
| ⚙️ **자동화 구조** | 시스템 작동 원리 | ⭐ |

**링크**:
- [🔧 설치 가이드 (INSTALLATION.md)](./INSTALLATION.md) ⭐ **먼저 보세요!**
- [🚀 즉시 시작 (START_NOW.md)](./START_NOW.md)
- [📄 설명란 가이드 (DESCRIPTION_GUIDE.md)](./docs/DESCRIPTION_GUIDE.md)
- [🔑 API 설정 (API_SETUP_GUIDE.md)](./docs/API_SETUP_GUIDE.md)
- [🌐 웹 UI (WEB_UI_GUIDE.md)](./docs/WEB_UI_GUIDE.md)
- [⚙️ 자동화 구조 (AUTOMATION_STRUCTURE.md)](./AUTOMATION_STRUCTURE.md)

---

## ⚡ 빠른 설치 (3줄)

```bash
# 1. Python 패키지 설치
pip install -r requirements.txt

# 2. API 키 설정 (.env 파일)
# GEMINI_API_KEY=여기에_키_입력
# DID_API_KEY=여기에_키_입력

# 3. 실행!
python main.py
```

**자세한 설치 방법**: [INSTALLATION.md](./INSTALLATION.md) 📖

---

## 🚀 주요 기능

### ✨ 핵심 특징
- 📸 **이미지와 대본 입력**: 사진 1장 + 대본으로 영상 제작을 준비합니다. 실제 영상 생성은 외부 API 검증이 필요합니다.
- 📄 **YouTube 설명란 자동 생성** ⭐NEW: 설명·해시태그 초안을 생성합니다. 구매 링크는 확인된 정보만 사용해야 합니다.
- 🎯 **키워드 선택 시스템** ⭐NEW: 주제 입력 → AI가 고수익 키워드 추천 → 원하는 키워드 선택
- 🤖 **AI 제품 리서치**: 제품 사진 분석 코드가 있습니다. 실제 판매 여부·가격·경쟁사 검색은 미구현입니다.
- 💰 **고수익 키워드 자동 최적화**: AI 키워드 제안이며 수익과 상단 노출을 보장하지 않습니다.
- 🎬 **D-ID 비디오 자동 생성**: 정적 이미지를 영상으로 변환하는 API 요청 코드가 있으며 실제 생성은 미검증입니다.
- 📊 **YouTube 자동 업로드**: 제목·설명·해시태그를 준비합니다. 실제 업로드는 미구현입니다.
- 🎯 **최소 비용, 최대 성과**: 실제 비용·성과·자동화 수준은 별도 검증이 필요합니다.

## 🎯 NEW! 키워드 선택 시스템

### 애드센스/블로그 전문가의 노하우를 AI로 구현

키워드 및 CTR 점수는 AI 추천 초안이며 실측 수익·CTR이 아닙니다. CLI와 웹 UI의 전체 실행은 미검증입니다.

주제만 입력하면:
1. ✅ **고수익 키워드** 자동 추출 (행동유도형, 고연령타겟형, 금융/돈관련)
2. ✅ **클릭률 높은 제목** 3개 추천 (CTR 점수 포함)
3. ✅ **인터랙티브 선택** UI로 원하는 키워드/제목 선택
4. ✅ **YouTube 숏폼 스크립트** 자동 생성

#### 2가지 사용 방법

**방법 1: 웹 UI (추천!) 🌐**
```bash
# 브라우저에서 클릭으로 선택
python main.py --web
```
- 🖱️ **클릭만으로 선택**: 마우스로 키워드/제목 클릭
- 👀 **시각적 인터페이스**: 모든 정보가 한눈에
- 📱 **모바일 지원**: 실제 모바일 사용은 미검증이며 서버는 127.0.0.1 로컬 접속 전용입니다.

**방법 2: 터미널 모드**
```bash
# 터미널에서 번호 입력
python main.py --keyword
```

**자세한 사용법**: 
- [웹 UI 가이드](./docs/WEB_UI_GUIDE.md) 🌐
- [웹 UI 스크린샷 및 상세 화면](./docs/WEB_UI_SCREENSHOTS.md) 📸
- [키워드 선택 시스템 가이드](./docs/KEYWORD_SELECTOR.md)
- [YouTube 설명란 자동 생성 가이드](./docs/DESCRIPTION_GUIDE.md) ⭐NEW

## 💡 작동 방식

### 사용자가 하는 일 (2-3분)

시간은 기존 설계 추정치이며 실측이 아닙니다.
1. 이미지 준비 (제품 사진 또는 일반 이미지)
2. 기본 대본 작성 (script_template.json 참조)
3. `input/` 폴더에 업로드

### 시스템이 자동으로 하는 일 (6-10분)

아래는 기존 설계 목표입니다. 소요 시간과 CTR은 미검증이며 실제 판매처 검색·YouTube 업로드는 미구현입니다. 썸네일은 현재 원본 복사 방식입니다.
1. **스마트 감지** (3초): 제품인지 일반 이미지인지 자동 판단
2. **제품 리서치** (15초, 제품인 경우):
   - 역이미지 검색으로 판매처 찾기
   - 가격 정보 수집
   - 시장 분석 및 경쟁 분석
3. **키워드 최적화** (10초):
   - 고수익 키워드 5개 추출
   - 최상단 노출 키워드 3개 조합
   - 제목 자동 최적화 (클릭률 50-100% 증가)
   - 해시태그 15개 자동 생성
   - SEO 최적화 설명 작성
4. **썸네일 생성** (5초): 고대비 텍스트 오버레이
5. **비디오 생성** (5-8분): D-ID로 말하는 비디오 생성
6. **YouTube 업로드** (1분): 완전 자동 업로드

## 📊 성과 지표

> **역사적 가정표 — 실측 아님.** 아래 수치와 개선율은 기존 예시이며 현재 프로젝트의 측정된 성과 또는 보장이 아닙니다.

| 항목 | 수동 작업 | 이 시스템 | 개선율 |
|------|-----------|-----------|--------|
| 소요 시간 | 1-2시간 | 2-3분 (사용자) + 6-10분 (자동) | **95% 절감** |
| 비용 | $20-50 | $0.086 | **99% 절감** |
| 클릭률 | 2-4% | 6-12% | **3배 향상** |
| 조회수 | 1,000-5,000 | 10,000-50,000 | **10배 향상** |
| 영상당 수익 | $5-20 | $10-100 | **최대 5배** |

## 🛠️ 보유 API 활용

### ✅ 이미 보유하신 API

기존 문서의 후보 목록입니다. 실제 사용자 API 보유 여부, 권한, 연결 완료 여부는 확인하지 않았습니다.
- **Gemini AI**: 이미지 분석, 키워드 추출, 대본 최적화 (메인 AI 엔진)
- **GPT**: 고급 콘텐츠 생성 (백업용)
- **Google APIs**: Drive, YouTube, Cloud Vision, Search
- **Google Search Console**: 실시간 트렌드 키워드 분석
- **D-ID API**: 정적 이미지를 말하는 비디오로 변환 (핵심!)

### 📝 추천 추가 API (선택사항)

아래 가격·무료 조건은 과거 예시이며 현재 확인하지 않았습니다.
- **SerpAPI** ($50/월): 고급 제품 리서치
- **Naver Search API** (무료): 한국 시장 특화
- **Pexels API** (무료): 배경 미디어

## 📁 프로젝트 구조

```
muea_v-/
├── config/
│   ├── config.json              # 시스템 설정
│   ├── keywords.json            # 고수익 키워드 데이터베이스
│   ├── api_keys.json            # API 설정 및 비용 분석
│   ├── gemini_config.json       # Gemini AI 최적화 설정
│   ├── did_integration.json     # D-ID 비디오 생성 설정
│   └── search_console_integration.json  # Google Search Console 연동
├── prompts/
│   └── prompts.json             # AI 프롬프트 템플릿
├── workflows/
│   ├── automation_workflow.json     # 전체 자동화 워크플로우
│   ├── nocode_integration.json      # 노코드 플랫폼 연동 가이드
│   ├── manual_input_workflow.json   # 수동 입력 워크플로우
│   ├── keyword_optimization.json    # 키워드 최적화 상세
│   ├── product_research.json        # 제품 리서치 시스템
│   └── complete_workflow.json       # 완전 통합 워크플로우
├── input/
│   ├── images/                  # 이미지 업로드 폴더
│   ├── scripts/                 # 대본 업로드 폴더
│   │   ├── script_template.json     # 대본 템플릿
│   │   └── examples.json            # 카테고리별 예시
│   ├── processing/              # 처리 중인 파일
│   └── completed/               # 처리 완료된 파일
└── output/
    ├── videos/                  # 생성된 비디오
    ├── thumbnails/              # 생성된 썸네일
    ├── scripts/                 # 최적화된 대본
    ├── optimized/               # 최적화된 메타데이터
    └── reports/                 # 상세 리포트
```

## 🚦 빠른 시작 가이드

### 1단계: API 키 설정

아래 키는 기존 설정 예시입니다. 필요한 항목은 `.env.example` 및 실제 코드를 확인하세요. 키는 커밋하지 않습니다.
```bash
# .env 파일 생성 (또는 노코드 플랫폼 설정)
GEMINI_API_KEY=your-gemini-key
OPENAI_API_KEY=your-openai-key
GOOGLE_CLOUD_PROJECT_ID=your-project-id
DID_API_KEY=your-d-id-key
YOUTUBE_API_KEY=your-youtube-key
```

### 2단계: 대본 작성
`input/scripts/my_video.json` 파일 생성:
```json
{
  "title": "AI 자동화로 돈 버는 방법",
  "script_text": "여러분, AI 자동화로...",
  "duration": 30,
  "voice_id": "ko-KR-SunHiNeural",
  "category": "finance"
}
```

### 3단계: 이미지 업로드
`input/images/my_video.jpg` 업로드

### 4단계: 자동 처리 시작
아래는 기존 목표 흐름입니다. 실제 제품 판매처 리서치 및 YouTube 업로드는 미구현입니다.
- 제품인지 감지
- 판매 여부 리서치 (제품인 경우)
- 키워드 최적화
- 비디오 생성
- YouTube 업로드

### 5단계: 결과 확인 (6-10분 후)

시간은 기존 추정치입니다. 실제 파일과 상태를 확인하세요. YouTube 업로드 링크는 현재 제공되지 않습니다.
- `output/videos/` - 완성된 비디오
- `output/reports/` - 상세 리포트
- YouTube 링크 알림 수신

## 💰 비용 분석

> **역사적 가정표 — 실측 아님.** 아래 비용·수익·ROI는 과거 예시이며 현재 API 가격이나 실제 수익을 나타내지 않습니다.

### 영상당 비용 (상세)
| 항목 | 비용 |
|------|------|
| 이미지 분석 (Gemini) | $0.001 |
| 제품 리서치 (Google) | $0.002 |
| 키워드 최적화 (Gemini) | $0.003 |
| 썸네일 생성 | $0.00 |
| **비디오 생성 (D-ID)** | **$0.08** |
| YouTube 업로드 | $0.00 |
| **총 비용** | **$0.086** |

### 월간 비용 (100개 영상 기준)
- **자동화 비용**: $8.60
- **시간 절약**: 50-100시간
- **예상 수익**: $3,000-5,000
- **ROI**: 35,000-58,000%

## 📖 상세 가이드

### 제품 리서치 기능
아래는 기존 구현 목표입니다. 실제 판매처·가격 조회는 미구현입니다.
1. 제품명/브랜드 추출
2. Google/네이버 쇼핑 검색
3. 가격 정보 수집
4. 경쟁 분석
5. 최적 콘텐츠 전략 제안

**가상 예시 결과 (실제 상품·가격 정보 아님):**
```json
{
  "product_name": "Apple AirPods Pro 2세대",
  "selling": true,
  "platforms": [
    {"platform": "쿠팡", "price": "329,000원"},
    {"platform": "네이버", "price": "335,000원"}
  ],
  "recommendation": "가격 비교 리뷰 콘텐츠"
}
```

### 키워드 최적화
**원본 제목:**
"주식 투자 방법"

**최적화된 제목:**
"재테크 전문가가 알려주는 주식 투자 꿀팁 | 1분만에 보는 대박 비법 | 구독필수"

**기존 가상 개선 예시 (실측 아님):**
- 클릭률: 2% → 8% (4배)
- 조회수: 1,000 → 10,000 (10배)
- 수익: $5 → $50 (10배)

## 🎯 노코드 통합

아래는 기존 구성 예시이며 실제 연동·배포는 미검증입니다.

### Make.com (추천)
1. Google Drive 트리거 설정
2. Gemini/GPT 모듈 연결
3. D-ID 웹훅 설정
4. YouTube 업로드 자동화

### Zapier
1. Google Drive 감지
2. OpenAI/Gemini 연동
3. 이메일 알림

자세한 설정: `workflows/nocode_integration.json` 참조

## 📚 예시 시나리오

아래는 가상 목표 시나리오입니다. 실제 상품·가격·제휴 링크·영상 제작 결과가 아닙니다.

### 시나리오 1: 제품 리뷰
- **입력**: 무선 이어폰 사진 + 간단한 리뷰
- **시스템 처리**: 
  - 에어팟 프로로 인식
  - 쿠팡/네이버 최저가 발견
  - "329,000원 최저가" 키워드 추가
- **결과**: 가격 비교 리뷰 영상 + 제휴 링크

### 시나리오 2: 자기계발
- **입력**: 아침 풍경 사진 + 루틴 대본
- **시스템 처리**:
  - 일반 이미지로 인식
  - "성공습관", "생산성" 키워드 추가
- **결과**: 동기부여 영상

## 🔒 보안 및 프라이버시
- API 키는 환경변수로 관리
- 민감한 정보는 `.gitignore`에 추가
- 외부 API 호출 전 사용자 승인 및 공급자의 데이터 처리 조건을 확인합니다.

## 📞 지원 및 문의
- 설정 가이드: `/workflows/` 폴더 참조
- API 설정: `/config/api_keys.json` 참조
- 대본 예시: `/input/scripts/examples.json` 참조

## 🎉 시작하기
1. API 키 설정 (`config/api_keys.json` 참조)
2. 대본 템플릿 확인 (`input/scripts/script_template.json`)
3. 첫 이미지와 대본 업로드
4. 자동 처리 시작!

---

**검증된 기능과 계획을 구분하여 사용하세요.**

---

# ME= Creator Automation / 최신 운영 및 검증 안내

ME= Creator Automation의 최신 구현 현황과 인사관리 운영 지침입니다.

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

## 파일별 전문 직원 배정 (현재 조직)

위 기존 13개 역할 안내는 이전 단계 기록입니다. 파일별 전담 역할과 검수 직무를 추가하여 현재 인사팀 1개 + 전문 직원 28개, 총 29개 역할입니다. [최신 직원 명부](config/employee_roster.json)와 [파일별 전담 직원 명부](config/file_ownership.json), [운영 및 조사 보고서](docs/FILE_STAFFING.md)가 현재 기준입니다.

```bash
node file_staffing.cjs --check
node file_staffing.cjs --audit
node file_staffing.cjs workflows/file_staffing.example.json
node tests/test_file_staffing.cjs
``
각 파일에 적합한 직원 스킬을 연결하며, 인사팀은 독립 작업의 과부하 시 같은 전문 직무의 추가 슬롯을 배정합니다. 실제 AI 직원 프로세스가 실행된다는 의미가 아닙니다. 모든 기존 문서와 원문 아카이브는 유지합니다.


### 독립 검수 분산

개발·운영 스킬 계약 유지, 기술문서 관리, 독립 보안검수, 독립 문서검수 직원도 분리했습니다. 모든 추적 파일의 정확한 담당 및 검수자는 파일별 명부에 있습니다. 전체 파일 점검 큐는 독립 보안·문서·회귀 검수로 분배하고 최종감사는 별도로 수행합니다.

## Claude Code 연결

[연결 및 사용법](docs/CLAUDE_CODE.md). 기존 29개 역할의 Claude Code 프로젝트 스킬 및 서브에이전트 정의를 추가했습니다. 원본 스킬과 인사팀 배정 엔진을 유지합니다. 실제 Claude 인증 및 실행은 별도 검증 대상입니다.
