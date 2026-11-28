# 김동휘 포트폴리오

이 저장소는 웹 퍼블리셔 김동휘의 한 페이지 정적 사이트입니다.

## 실행

저장소 루트에서 다음 명령을 순서대로 실행합니다.

1. `npm install`
2. `npm run dev`
3. `npm run build`

`npm install`은 패키지를 설치합니다. `npm run dev`는 개발 서버를 켭니다. `npm run build`는 정적 파일을 만듭니다. `next.config.ts`의 `output: "export"`가 그 결과를 `out` 폴더에 씁니다.

## 내용 고치기

소개, 기술, 경력, 연락은 `src/data/site.ts`에 있습니다. 프로젝트 카드는 `src/data/projects.ts`에 있습니다.

프로젝트 객체의 필드는 다음과 같습니다.

```ts
{
  id: "project-01",
  title: "프로젝트 01",
  summary: "이 카드는 자리 표시입니다. 퍼블리셔가 src/data/projects.ts를 고칩니다.",
  tags: ["HTML", "CSS"],
  href: "#",
}
```

`id`는 카드 키입니다. `title`은 제목입니다. `summary`는 설명입니다. `tags`는 기술 단어 배열입니다. `href`는 링크 주소입니다. 자리 표시의 `href`는 `"#"`입니다. 카드의 `TODO 자리 표시` 배지는 `src/app/page.tsx`에 있습니다. `href`가 `"#"`이거나 빈 문자열이면 제목은 링크가 되지 않습니다.

## 폴더

이 목록에는 `node_modules`, `.next`, `out`이 없습니다.

```
.
├── .gitignore
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package-lock.json
├── package.json
├── README.md
├── src
│   ├── app
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components
│   │   ├── motion.tsx
│   │   └── theme-toggle.tsx
│   └── data
│       ├── projects.ts
│       └── site.ts
└── tsconfig.json
```

## 테마와 움직임

헤더의 버튼이 라이트 모드와 다크 모드를 바꿉니다. 선택은 `localStorage`의 `theme` 키에 남습니다. 저장된 값이 없으면 `prefers-color-scheme`을 따릅니다. 화면이 그려지기 전에 `data-theme`을 정합니다. 이름, 역할, 소개는 열릴 때 0.6초 동안 아래에서 제자리로 올라옵니다. 다른 구역은 스크롤로 화면에 들어올 때 한 번 올라옵니다. `prefers-reduced-motion: reduce`이면 움직이지 않고 글이 그대로 보입니다.
