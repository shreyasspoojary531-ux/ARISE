import type { ReactNode } from 'react'

export interface AuthCardProps {
  children: ReactNode
  title: string
  subtitle?: string
}

export interface AuthLayoutProps {
  children: ReactNode
}

export interface AuthStage {
  label: string
  /** Delay in ms before this stage appears (cumulative from start). */
  ms: number
}

export type FormErrors<T extends string = string> = Partial<Record<T, string>>
