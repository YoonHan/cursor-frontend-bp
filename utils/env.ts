/**
 * 클라이언트 환경인지 확인하는 유틸리티 함수
 * 브라우저 환경에서 실행 중인지 확인합니다.
 *
 * @returns 클라이언트 환경이면 true, 서버 환경이면 false
 *
 * @example
 * if (isClient()) {
 *   // 브라우저에서만 실행되는 코드
 *   window.localStorage.setItem('key', 'value')
 * }
 */
export function isClient(): boolean {
  return typeof window !== 'undefined'
}

/**
 * 서버 환경인지 확인하는 유틸리티 함수
 * 서버 사이드에서 실행 중인지 확인합니다.
 *
 * @returns 서버 환경이면 true, 클라이언트 환경이면 false
 *
 * @example
 * if (isServer()) {
 *   // 서버에서만 실행되는 코드
 *   console.log('Server-side rendering')
 * }
 */
export function isServer(): boolean {
  return typeof window === 'undefined'
}
