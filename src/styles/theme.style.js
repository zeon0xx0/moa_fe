import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
/* ------------------------------
   Pretendard 로컬 폰트 불러오기
------------------------------ */
@font-face {
  font-family: 'Pretendard';
  src: url('./font/PretendardVariable.woff2') format('woff2');
}

/* ------------------------------
   전역 디자인 토큰 (색상, 폰트 등)
------------------------------ */
:root {
  /* ========================
     폰트 설정
  ======================== */
  --font-family-base:
    'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, Roboto, 'Helvetica Neue',
    'Segoe UI', 'Apple SD Gothic Neo', sans-serif;

  /* 폰트 크기 */
  --font-size-12: 0.75rem;
  --font-size-13: 0.813rem;
  --font-size-14: 0.875rem;
  --font-size-16: 1rem;
  --font-size-18: 1.125rem;
  --font-size-20: 1.25rem;
  --font-size-24: 1.5rem;
  --font-size-32: 2rem;
  --font-size-40: 2.5rem;

  /* 폰트 굵기 */
  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  /* 줄 간격 */
  --line-height-14: 0.875rem;
  --line-height-16: 1rem;
  --line-height-17: 1.063rem;
  --line-height-19: 1.188rem;
  --line-height-21: 1.313rem;
  --line-height-24: 1.5rem;
  --line-height-28: 1.75rem;
  --line-height-38: 2.375rem;
  --line-height-48: 3rem;

  /* ========================
     색상 설정
  ======================== */

  /* 브랜드 컬러 */
  --color-brand-primary: #5189fa;
  --color-brand-secondary: #eef3ff;
  --color-brand-tertiary: #315296;

  /* 포인트 컬러 */
  --color-point-purple: #a855f7;
  --color-point-cyan: #06b6d4;
  --color-point-pink: #ec4899;
  --color-point-orange: #f97316;
  --color-point-yellow: #eab308;

  /* 배경색 */
  --color-bg-primary: #ffffff;
  --color-bg-secondary: #f1f5f9;
  --color-bg-tertiary: #e2e8f0;
  --color-bg-inverse: #ffffff;

  /* 인터랙션 상태 */
  --color-interaction-inactive: #94a3b8;
  --color-interaction-hover: #416ec8;
  --color-interaction-pressed: #3b63b5;

  /* 테두리 색상 */
  --color-border-primary: #efefef;

  /* 텍스트 색상 */
  --color-text-primary: #1e293b;
  --color-text-secondary: #334155;
  --color-text-tertiary: #0f172a;
  --color-text-default: #6b7280;
  --color-text-inverse: #ffffff;
  --color-text-disabled: #94a3b8;

  /* 상태 컬러 */
  --color-status-danger: #fc4b4b;

  /* 아이콘 색상 */
  --color-icon-primary: #64748b;
  --color-icon-inverse: #f8fafc;
  --color-icon-brand: #74a1fb;
}

/* ------------------------------
   초기화 및 기본 레이아웃 설정
------------------------------ */
* {
  box-sizing: border-box;
}

/* 리스트 기본 점 제거 */
ol,
ul {
  list-style: none;
}

/* 인용구의 따옴표 제거 */
blockquote,
q {
  quotes: none;
}
blockquote::before,
blockquote::after,
q::before,
q::after {
  content: '';
  content: none;
}

/* 기본 레이아웃 컨테이너 */
#root {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* 페이지 기본 스타일 */
html,
body {
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: 0;
  font-family: var(--font-family-base);
  font-size: var(--font-size-16);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
  background-color: var(--color-bg-secondary);
  line-height: 1;
}
`;
