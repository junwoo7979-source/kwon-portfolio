# Kwon.dev 포트폴리오

비개발자의 앱 개발 도전기를 담은 포트폴리오 웹사이트입니다.

> Claude Code로 코드 한 줄 몰랐던 내가 실제 앱을 만들어가는 과정을 솔직하게 기록합니다.

## ✨ 주요 기능

- 🎨 **다크/라이트 모드** - 클릭으로 즉시 전환
- 📱 **완전 반응형** - 모든 디바이스 최적화
- 🚀 **PWA 지원** - 오프라인 접근 & 앱 설치
- ⚡ **빠른 로딩** - Service Worker 캐싱
- 🎬 **애니메이션** - 스크롤 & 터미널 효과
- 📲 **iOS/Android 대응** - Safe Area 자동 적용

## 🏗️ 구조

```
portfolio/
├── index.html        # 전체 구조
├── style.css         # 스타일 (다크/라이트 모드)
├── script.js         # 기능 & 애니메이션
├── manifest.json     # PWA 설정
├── sw.js            # Service Worker (오프라인)
├── vercel.json      # Vercel 배포 설정
└── package.json     # 프로젝트 메타데이터
```

## 🚀 배포 (Vercel)

### 1단계: GitHub에 저장소 만들기

```bash
git remote add origin https://github.com/YOUR_USERNAME/kwon-portfolio.git
git branch -M main
git push -u origin main
```

### 2단계: Vercel에 배포

1. https://vercel.com/new 방문
2. GitHub 저장소 선택
3. "Deploy" 클릭
4. 배포 완료! (자동 HTTPS, CDN 제공)

**배포 URL**: `https://kwon-portfolio.vercel.app` (또는 커스텀 도메인)

### 3단계: PWA 설치 (모바일)

#### Android (Chrome)
- 사이트 방문 → "설치" 버튼 자동 표시 → 홈 화면에 추가

#### iOS (Safari)
- 공유(↑) → "홈 화면에 추가" → 앱처럼 실행

## 💻 로컬 개발

### 서버 시작

```bash
# Python 웹 서버 (포트 8000)
npm run dev
# 또는
python3 -m http.server 8000
```

### 브라우저에서 열기

```
http://localhost:8000
```

## 🛠️ 기술 스택

- **HTML5** - 시맨틱 마크업
- **CSS3** - 변수 시스템, Safe Area 대응
- **Vanilla JavaScript** - 외부 라이브러리 없음
- **Service Worker** - 오프라인 캐싱
- **PWA Manifest** - 앱 설치 지원

## 📊 색상 시스템

### 다크 모드 (기본)
- 배경: `#1a1a2e` (부드러운 어두운 파랑)
- 카드: `#252541`
- 포인트: `#6c63ff` (보라)
- 텍스트: `#e8e8f0`

### 라이트 모드
- 배경: `#fafafa`
- 카드: `#ffffff`
- 포인트: `#6c63ff` (보라)
- 텍스트: `#1a1a1f`

## 🎬 애니메이션

- **Hero 요소**: Fade-up (순서대로)
- **스크롤 진입**: IntersectionObserver로 트리거
- **카드 호버**: 3px 위로 + 테두리 강조
- **터미널**: 45ms/글자 타이핑

## 📱 반응형 브레이크포인트

- `768px 이하`: 모바일 최적화 (소개 1열, 통계 2열)
- `480px 이하`: 초소형 (네비 링크 숨김)

## ✅ PWA 체크리스트

- [x] manifest.json (앱 메타데이터)
- [x] Service Worker (오프라인 지원)
- [x] HTTPS (Vercel 자동 제공)
- [x] Safe Area (노치 대응)
- [x] Apple PWA 지원
- [x] Android PWA 지원
- [x] 설치 프롬프트 감지

## 🔗 관련 링크

- [Vercel 배포 가이드](https://vercel.com/docs)
- [PWA 체크리스트](https://developers.google.com/web/progressive-web-apps/checklist)
- [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)

## 📄 라이선스

MIT

---

**Made with Claude Code** 🤖 + ❤️
