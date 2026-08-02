import type { LucideIcon } from 'lucide-react'

export interface PlayerStatus {
  level: number
  xpCurrent: number
  xpMax: number
  rank: string
  title: string
  job: string
}

export interface Attribute {
  name: string
  value: number
  max: number
  bonus: number
  icon: LucideIcon
}

export interface InventoryItem {
  label: string
  icon: LucideIcon
  count: number
}

export interface LifeStat {
  label: string
  value: string
  unit?: string
  icon: LucideIcon
  progress: number
}

export interface FitnessStat {
  label: string
  value: string
  unit?: string
  icon: LucideIcon
}

export interface SkillCard {
  name: string
  level: number
  progress: number
  icon: LucideIcon
}

export interface MentalDiscipline {
  label: string
  icon: LucideIcon
  level: number
}

export type StreakIntensity = 0 | 1 | 2 | 3 | 4

export interface StreakDay {
  offset: number
  intensity: StreakIntensity
}

export interface StreakGrid {
  days: StreakDay[]
  longestStreak: number
  currentStreak: number
  activeDays: number
}
