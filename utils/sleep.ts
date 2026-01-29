/**
 * 지정된 시간(ms)만큼 대기하는 유틸리티 함수
 * @param ms 대기할 시간 (밀리초)
 * @returns Promise<void>
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
