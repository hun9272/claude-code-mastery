# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## 언어 및 커뮤니케이션 규칙

- **기본 응답 언어**: 한국어
- **코드 주석**: 한국어로 작성
- **커밋 메시지**: 한국어로 작성
- **문서화**: 한국어로 작성
- **변수명/함수명**: 영어 (코드 표준 준수)

---

## 프로젝트 개요

HTML5, TailwindCSS v3, Vanilla JavaScript를 사용하여 제작하는 **개발자 웹 이력서/포트폴리오** 사이트. 빌드 도구 없이 정적 파일로 구성되며, GitHub Pages 배포를 목표로 한다.

---

## 폴더 구조

```
resume/
├── index.html          # 진입점, 포트폴리오 메인 페이지
├── css/
│   └── style.css       # TailwindCSS CDN 보완용 커스텀 스타일
├── js/
│   └── main.js         # 네비게이션, 스크롤 스파이 등 공통 인터랙션 로직
├── assets/
│   ├── images/         # WebP 포맷 우선 사용
│   └── icons/          # SVG 아이콘
└── projects/
    ├── calculator.html # 기본 연산 계산기 (더하기, 빼기, 곱하기, 나누기)
    └── [추가 프로젝트]  # 포트폴리오 프로젝트 데모는 이 폴더에 추가
```

---

## 개발 환경 및 실행

빌드 도구가 없으므로 브라우저에서 직접 `index.html`을 열거나 로컬 서버를 사용한다.

```bash
# Python 내장 서버 (Python 3) - 프로젝트 루트에서 실행
python -m http.server 8080 --directory resume

# VS Code Live Server 확장
# 1. resume 폴더를 워크스페이스에 열기
# 2. index.html에서 우클릭 → Open with Live Server

# Node.js serve 패키지
npx serve resume
```

**접속 주소:**
- 메인 포트폴리오: `http://localhost:8080`
- 계산기 프로젝트: `http://localhost:8080/projects/calculator.html`

TailwindCSS는 CDN 방식(빠른 시작) 또는 CLI 방식(운영 최적화) 중 선택한다.

```html
<!-- CDN 방식 (index.html에 추가) -->
<script src="https://cdn.tailwindcss.com"></script>
```

```bash
# CLI 방식
npm install -D tailwindcss
npx tailwindcss init
npx tailwindcss -i ./css/input.css -o ./css/style.css --watch
```

---

## 아키텍처 및 주요 설계 원칙

### 페이지 구성 (단일 HTML 파일)

`index.html`은 다음 섹션을 순서대로 포함한다:
1. **Header/Nav** — 고정 상단 바, 섹션 앵커 링크
2. **Hero** — 이름, 직함, 소개, CTA 버튼
3. **About** — 자기소개
4. **Skills** — 프로그레스 바 포함 기술 목록
5. **Experience** — 타임라인 레이아웃
6. **Projects** — 카드 그리드
7. **Education & Certifications**
8. **Contact / Footer**

### JavaScript (`main.js`) 역할

- `IntersectionObserver`: 스킬 프로그레스 바 애니메이션, 스크롤 감지
- `scrollspy`: 현재 섹션에 맞는 네비게이션 항목 하이라이트
- 다크/라이트 모드 토글 (`localStorage` 상태 유지)
- 모바일 햄버거 메뉴 열기/닫기
- Scroll-to-top 버튼 표시/숨김

### 다크모드

TailwindCSS `dark:` 클래스 방식을 사용한다. `<html>` 요소에 `class="dark"` 추가/제거로 제어한다.

### Projects 폴더 구조

포트폴리오 프로젝트 데모는 `projects/` 폴더에 독립적인 HTML 파일로 추가된다:
- **calculator.html**: 기본 연산 계산기 (현재 구현됨)
- 각 프로젝트는 자체 HTML, 스타일, 스크립트를 포함 가능
- `index.html`의 Projects 섹션에 카드 형태로 링크됨
- 프로젝트별로 메인 포트폴리오로 돌아가는 링크 포함 (`<a href="../index.html">`)

**새로운 프로젝트 추가 시:**
1. `projects/[project-name].html` 파일 생성
2. `index.html`의 Projects 섹션에 프로젝트 카드 추가
3. 필요하면 포트폴리오 메인 스타일을 따르되, 프로젝트만의 커스텀 스타일 가능

---

## 디자인 토큰

| 역할 | 값 |
|------|----|
| 포인트 컬러 | `#3B82F6` (blue-500) |
| 라이트 배경 | `#F9FAFB` (gray-50) |
| 다크 배경 | `#111827` (gray-900) |
| 주 텍스트 | `#1F2937` (gray-800) |
| 보조 텍스트 | `#6B7280` (gray-500) |

타이포그래피: 본문 `text-base`(16px), 소제목 `font-semibold text-xl~2xl`, 제목 `font-bold text-3xl~5xl`. 폰트는 Google Fonts **Noto Sans KR** 사용.

---

## 품질 목표

- Lighthouse 성능 점수 90+ 유지
- 이미지는 WebP 포맷 사용
- 시맨틱 HTML 태그 준수 (`<section>`, `<article>`, `<nav>` 등)
- `alt`, `aria-label` 등 웹 접근성 속성 필수 적용
- Chrome, Firefox, Safari 크로스브라우저 호환

---

## 개발 단계 현황

ROADMAP.md에 6단계 계획이 정의되어 있다:
- ✅ **Phase 1**: 프로젝트 세팅 (폴더 구조, TailwindCSS, 기본 HTML) — 완료
- ✅ **Phase 2**: 레이아웃 구성 (8개 섹션) — 완료 (포트폴리오 + 계산기 프로젝트 추가됨)
- 🔄 **Phase 3**: 스타일링 (반응형, 다크모드) — 진행 중 (기본 다크모드 적용됨)
- 🔄 **Phase 4**: JavaScript 인터랙션 — 부분 완료 (모바일 메뉴, 스크롤 스파이)
- ⏳ **Phase 5**: 최적화 및 접근성 검토
- ⏳ **Phase 6**: GitHub Pages 배포 (선택)
