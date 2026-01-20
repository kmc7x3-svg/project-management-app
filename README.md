# React + TypeScript + Vite 프로젝트

이 프로젝트는 React, TypeScript, Vite를 사용하여 구성되었습니다.

## 기술 스택

- **React 18**: UI 라이브러리
- **TypeScript**: 타입 안정성
- **Vite**: 빠른 빌드 도구
- **Tailwind CSS**: 유틸리티 기반 CSS 프레임워크
- **React Router**: 클라이언트 사이드 라우팅

## 프로젝트 구조

```
react-vite-app/
├── public/              # 정적 파일
├── src/
│   ├── pages/          # 페이지 컴포넌트
│   │   ├── Login.tsx   # 로그인 페이지
│   │   ├── Home.tsx    # 메인 대시보드 페이지
│   │   └── ProjectDetail.tsx  # 프로젝트 상세 페이지
│   ├── App.tsx         # 메인 앱 컴포넌트 (라우팅 설정)
│   ├── main.tsx        # 엔트리 포인트
│   ├── index.css       # 전역 스타일 (Tailwind CSS)
│   └── vite-env.d.ts   # Vite 타입 정의
├── index.html          # HTML 템플릿
├── package.json        # 프로젝트 의존성
├── tsconfig.json       # TypeScript 설정
├── vite.config.ts      # Vite 설정
├── tailwind.config.js  # Tailwind CSS 설정
└── postcss.config.js   # PostCSS 설정
```

## 라우팅 구조

- `/login`: 로그인 페이지
- `/home`: 메인 대시보드 페이지
- `/project/:projectId`: 프로젝트 상세 페이지 (동적 라우트)
- `/`: 기본 경로는 `/home`으로 연결

## 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 빌드 미리보기
npm run preview
```

## 개발 가이드

### 새로운 페이지 추가

1. `src/pages/` 디렉토리에 새 페이지 컴포넌트 생성
2. `src/App.tsx`의 `Routes`에 새 `Route` 추가

### 스타일링

Tailwind CSS를 사용하여 스타일링합니다. 클래스 이름을 통해 스타일을 적용할 수 있습니다.
# project-management-app
