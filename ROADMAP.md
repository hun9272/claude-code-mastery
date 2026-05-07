# 개발자 웹 이력서 개발 로드맵

## 프로젝트 개요

HTML, CSS, JavaScript, TailwindCSS를 활용한 개발자 웹 이력서 제작

---

## 기술 스택

| 분류 | 기술 |
|------|------|
| 마크업 | HTML5 |
| 스타일 | CSS3, TailwindCSS v3 |
| 인터랙션 | Vanilla JavaScript |
| 배포 | GitHub Pages (선택) |

---

## 이력서 구성 내용

### 기본 정보
- 이름: 김개발
- 직함: Frontend Developer
- 이메일: dev.kim@example.com
- GitHub: github.com/devkim
- LinkedIn: linkedin.com/in/devkim
- 위치: 서울, 대한민국

### 자기소개 (About)
> 3년차 프론트엔드 개발자로, 사용자 경험을 중심으로 한 웹 애플리케이션 개발에 열정을 가지고 있습니다. 클린 코드와 성능 최적화를 지향하며, 팀과의 협업을 즐깁니다.

### 기술 스킬 (Skills)
- **Frontend**: HTML5, CSS3, JavaScript (ES6+), TypeScript, React, Vue.js
- **Styling**: TailwindCSS, SCSS, styled-components
- **Tools**: Git, GitHub, Webpack, Vite, Figma
- **기타**: REST API, 반응형 웹, 웹 접근성

### 경력 (Experience)
1. **ABC테크** — Frontend Developer (2023.03 ~ 현재)
   - React 기반 사내 관리자 대시보드 개발
   - 페이지 로딩 속도 40% 개선
   - 컴포넌트 라이브러리 구축 및 문서화

2. **XYZ스튜디오** — Web Developer (2021.06 ~ 2023.02)
   - 쇼핑몰 프론트엔드 유지보수 및 신규 기능 개발
   - 크로스브라우저 호환성 이슈 해결
   - 반응형 UI 구현

### 프로젝트 (Projects)
1. **포트폴리오 사이트** — 개인 프로젝트
   - 기술: React, TailwindCSS, GitHub Pages
   - 링크: github.com/devkim/portfolio

2. **할일 관리 앱** — 개인 프로젝트
   - 기술: Vue.js, LocalStorage, CSS3
   - 링크: github.com/devkim/todo-app

### 학력 (Education)
- **한국대학교** 컴퓨터공학과 학사 졸업 (2017.03 ~ 2021.02)

### 자격증 (Certifications)
- 정보처리기사 (2021.06)
- TOEIC 820점 (2022.03)

---

## 개발 단계 (Phase)

### Phase 1 — 프로젝트 세팅
- [ ] 폴더 구조 생성
- [ ] TailwindCSS CDN 또는 CLI 설정
- [ ] `index.html` 기본 골격 작성
- [ ] 폰트 설정 (Google Fonts — Noto Sans KR 등)
- [ ] 색상 테마 및 디자인 토큰 정의

### Phase 2 — 레이아웃 구성
- [ ] 헤더 / 네비게이션 바 (섹션 링크 포함)
- [ ] Hero 섹션 (이름, 직함, 짧은 소개, CTA 버튼)
- [ ] About 섹션
- [ ] Skills 섹션
- [ ] Experience 섹션 (타임라인 형식)
- [ ] Projects 섹션 (카드 그리드)
- [ ] Education & Certifications 섹션
- [ ] Contact / Footer 섹션

### Phase 3 — 스타일링
- [ ] TailwindCSS 유틸리티 클래스 적용
- [ ] 반응형 디자인 (모바일 → 데스크탑)
- [ ] 다크모드 지원 (`dark:` 클래스 활용)
- [ ] 색상 팔레트 통일 (포인트 컬러 1~2개)
- [ ] 타이포그래피 계층 정리

### Phase 4 — 인터랙션 / JavaScript
- [ ] 스크롤 시 네비게이션 활성 항목 하이라이트
- [ ] 부드러운 스크롤 이동 (Smooth Scroll)
- [ ] 다크/라이트 모드 토글 버튼
- [ ] 스킬 프로그레스 바 애니메이션 (Intersection Observer)
- [ ] 모바일 햄버거 메뉴
- [ ] 상단으로 돌아가기 버튼 (Scroll-to-top)

### Phase 5 — 최적화 및 마무리
- [ ] 이미지 최적화 (WebP 포맷 사용)
- [ ] 시맨틱 HTML 검토
- [ ] 웹 접근성 체크 (alt, aria 속성)
- [ ] 크로스브라우저 테스트 (Chrome, Firefox, Safari)
- [ ] 모바일 반응형 최종 점검
- [ ] Lighthouse 성능 점수 확인 (목표: 90+)

### Phase 6 — 배포 (선택)
- [ ] GitHub 저장소 생성 및 코드 푸시
- [ ] GitHub Pages 배포 설정
- [ ] 커스텀 도메인 연결 (선택)

---

## 폴더 구조

```
resume/
├── index.html
├── css/
│   └── style.css          # TailwindCSS 커스텀 스타일 (필요 시)
├── js/
│   └── main.js            # 인터랙션 스크립트
├── assets/
│   ├── images/
│   │   └── profile.jpg    # 프로필 사진
│   └── icons/             # SVG 아이콘
└── README.md
```

---

## 디자인 가이드라인

### 색상 (예시)
| 역할 | 색상 |
|------|------|
| 포인트 | `#3B82F6` (blue-500) |
| 배경 (라이트) | `#F9FAFB` (gray-50) |
| 배경 (다크) | `#111827` (gray-900) |
| 텍스트 | `#1F2937` (gray-800) |
| 서브 텍스트 | `#6B7280` (gray-500) |

### 타이포그래피
- 제목: `font-bold text-3xl ~ text-5xl`
- 소제목: `font-semibold text-xl ~ text-2xl`
- 본문: `text-base` (16px)
- 보조: `text-sm` (14px)

---

## 참고 자료
- [TailwindCSS 공식 문서](https://tailwindcss.com/docs)
- [Google Fonts — Noto Sans KR](https://fonts.google.com/noto/specimen/Noto+Sans+KR)
- [Heroicons (SVG 아이콘)](https://heroicons.com)
- [Devicons (기술 스택 아이콘)](https://devicons.dev)
