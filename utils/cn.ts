import classNames from 'classnames'
import { twMerge } from 'tailwind-merge'

type ClassValue =
  | string
  | number
  | boolean
  | undefined
  | null
  | Record<string, boolean>
  | ClassValue[]

/**
 * TailwindCSS className을 합치는 유틸리티 함수
 * tailwind-merge를 사용하여 충돌하는 클래스를 자동으로 해결합니다.
 *
 * @example
 * // 기본 사용법
 * cn("flex", "items-center", "justify-between")
 *
 * @example
 * // 조건부 클래스
 * cn("flex", isActive && "bg-blue-500", isDisabled && "opacity-50")
 *
 * @example
 * // 클래스 충돌 해결 (마지막 클래스가 우선순위)
 * cn("rounded-xl", "rounded-[4px]") // "rounded-[4px]"만 적용됨
 */
export function cn(...args: ClassValue[]): string {
  return twMerge(classNames(...args))
}
