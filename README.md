# 김동휘 포트폴리오

이 저장소는 웹 퍼블리셔 김동휘의 한 페이지 정적 사이트입니다.

## 실행

저장소 루트에서 다음 명령을 순서대로 실행합니다.

1. `npm install`
2. `npm run dev`
3. `npm run build`

`npm install`은 패키지를 설치합니다. `npm run dev`는 개발 서버를 켭니다. 기본 포트는 3000입니다. `npm run build`는 정적 파일을 만듭니다. `next.config.ts`의 `output: "export"`가 그 결과를 `out` 폴더에 씁니다.

## 내용 고치기

소개, 경력, 학력, 자격, 연락, 히어로 문장은 `src/data/site.ts`에 있습니다. 프로젝트 카드와 분류는 `src/data/projects.ts`에 있습니다. 히어로 문장 안의 분류 버튼을 누르면 같은 `category` 카드만 남습니다.

프로젝트 객체의 필드는 다음과 같습니다.

```ts
{
  id: "krx-disclosure",
  title: "KRX 한국거래소 차세대 상장공시시스템",
  period: "2026.01 ~ 2026.04",
  role: "퍼블리싱",
  client: "한국거래소",
  category: "finance",
}
```

`category`는 `"finance"` 또는 `"edutech"`입니다. 화면의 이름은 `categoryLabel`에 있습니다. `client`가 `null`이면 발주처를 표시하지 않습니다. 도메인은 `site.url` 한 곳입니다. 주소가 정해지면 그 값만 바꿉니다.

## 폴더

이 목록에는 `node_modules`, `.next`, `out`은 없습니다.

```
.
├── public
│   └── og.png
├── src
│   ├── app
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components
│   │   ├── motion.tsx
│   │   ├── theme-toggle.tsx
│   │   ├── work-filter.tsx
│   │   └── ui
│   ├── data
│   │   ├── projects.ts
│   │   └── site.ts
│   ├── fonts/paperlogy
│   └── lib/utils.ts
├── next.config.ts
└── package.json
```

## 테마와 움직임

헤더의 버튼이 라이트 모드와 다크 모드를 바꿉니다. 선택은 `localStorage`의 `theme` 키에 남습니다. 저장된 값이 없으면 `prefers-color-scheme`을 따릅니다. 화면이 그려지기 전에 `data-theme`을 정합니다. 본문 색은 `--paper`와 `--ink`에서 `color-mix()`로 만듭니다. 히어로 문장은 열릴 때 0.3초 동안 아래에서 제자리로 올라옵니다. 다른 구역은 스크롤로 화면에 들어올 때 한 번 올라옵니다. 이징은 `cubic-bezier(0.23, 1, 0.32, 1)`입니다. `prefers-reduced-motion: reduce`이면 위치는 움직이지 않고 0.2초 동안 투명도만 바꿉니다. 글꼴은 페이퍼로지(Paperlogy) Regular·Medium이고 `next/font/local`의 `display: swap`입니다. 라이선스는 SIL Open Font License 1.1입니다.
