import type { ReactNode } from 'react'

export interface DashboardContextValue {
  playerName: string
  avatarUrl?: string | null
  age: string
  level: number
  rank: string
}

export interface DashboardShellProps extends DashboardContextValue {
  logoutAction: (formData: FormData) => void | Promise<void>
  children: ReactNode
}

export type NavTab = 'STATUS' | 'SKILLS' | 'INVENTORY' | 'QUESTS'
