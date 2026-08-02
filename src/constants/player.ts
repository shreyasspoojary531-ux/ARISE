import {
  Dumbbell,
  ShieldCheck,
  Brain,
  Target,
  Repeat,
  Crosshair,
  NotebookText,
  NotebookPen,
  ListChecks,
  BookOpen,
  GraduationCap,
  Database,
  FileBadge,
  FileText,
  Trophy,
  Sparkles,
  Focus,
  Hourglass,
  TrendingUp,
  Flame,
  Moon,
  HeartPulse,
  Flower2,
  Lightbulb,
} from 'lucide-react'
import type {
  PlayerStatus,
  Attribute,
  InventoryItem,
  LifeStat,
  FitnessStat,
  SkillCard,
  MentalDiscipline,
  StreakGrid,
  StreakDay,
  StreakIntensity,
} from '@/types/player'

export const PLAYER_STATUS: PlayerStatus = {
  level: 1,
  xpCurrent: 0,
  xpMax: 100,
  rank: 'E',
  title: 'THE NOVICE',
  job: 'THE AWAKENER',
}

export const ATTRIBUTES: Attribute[] = [
  { name: 'STRENGTH',     value: 10, max: 100, bonus: 0, icon: Dumbbell },
  { name: 'DISCIPLINE',   value: 10, max: 100, bonus: 0, icon: ShieldCheck },
  { name: 'INTELLIGENCE', value: 10, max: 100, bonus: 0, icon: Brain },
  { name: 'FOCUS',        value: 10, max: 100, bonus: 0, icon: Target },
  { name: 'CONSISTENCY',  value: 10, max: 100, bonus: 0, icon: Repeat },
  { name: 'SKILL',        value: 10, max: 100, bonus: 0, icon: Crosshair },
]

export const AVAILABLE_STAT_POINTS = 0

export const INVENTORY: InventoryItem[] = [
  { label: 'NOTES',          icon: NotebookText,   count: 0 },
  { label: 'JOURNAL',        icon: NotebookPen,    count: 0 },
  { label: 'GOALS',          icon: Target,         count: 0 },
  { label: 'HABIT TRACKER',  icon: ListChecks,     count: 0 },
  { label: 'BOOKS',          icon: BookOpen,       count: 0 },
  { label: 'COURSES',        icon: GraduationCap,  count: 0 },
  { label: 'RESOURCES',      icon: Database,       count: 0 },
  { label: 'CERTIFICATIONS', icon: FileBadge,      count: 0 },
  { label: 'DOCUMENTS',      icon: FileText,       count: 0 },
  { label: 'ACHIEVEMENTS',   icon: Trophy,         count: 0 },
]

export const LIFE_PERFORMANCE: LifeStat[] = [
  { label: 'HABIT COMPLETION', value: '0', unit: '%',  icon: ListChecks, progress: 0 },
  { label: 'DAILY CONSISTENCY', value: '0', unit: '%', icon: Repeat,     progress: 0 },
  { label: 'WEEKLY XP',        value: '0', icon: Sparkles,  progress: 0 },
  { label: 'FOCUS SCORE',      value: '0', unit: '/10', icon: Focus,    progress: 0 },
  { label: 'DEEP WORK HRS',    value: '0', unit: 'H', icon: Hourglass, progress: 0 },
  { label: 'GOAL COMPLETION',  value: '0',  unit: '%',  icon: TrendingUp, progress: 0 },
]

export const PHYSICAL_FITNESS: FitnessStat[] = [
  { label: 'WORKOUT STREAK',  value: '0', unit: 'DAYS', icon: Flame },
  { label: 'WEEKLY WORKOUTS', value: '0', unit: '/7',   icon: Dumbbell },
  { label: 'SLEEP SCORE',     value: '0', unit: '/100', icon: Moon },
]

export const SKILLS: SkillCard[] = [
  { name: 'DEEP FOCUS',            level: 0, progress: 0,  icon: Focus },
  { name: 'DISCIPLINE MASTERY',    level: 0, progress: 0,  icon: ShieldCheck },
  { name: 'LEARNING SPEED',        level: 0, progress: 0,  icon: Brain },
  { name: 'CONSISTENCY ENGINE',    level: 0, progress: 0,  icon: Repeat },
  { name: 'PHYSICAL CONDITIONING', level: 0, progress: 0,  icon: HeartPulse },
]

export const MENTAL_DISCIPLINES: MentalDiscipline[] = [
  { label: 'LEARNING',       icon: BookOpen, level: 0 },
  { label: 'MEDITATION',     icon: Flower2,  level: 0 },
  { label: 'CREATIVITY',     icon: Lightbulb, level: 0 },
  { label: 'PROBLEM SOLVING', icon: Crosshair, level: 0 },
]

export const KNOWLEDGE_TREE_LEVEL = 0
export const KNOWLEDGE_TREE_MAX = 100
export const MENTAL_FORTITUDE_SCORE = 0

const STREAK_WEEKS = 8
function buildStreakDays(): StreakDay[] {
  const total = STREAK_WEEKS * 7
  return Array.from({ length: total }, (_, i) => {
    const offset = total - 1 - i
    return { offset, intensity: 0 as StreakIntensity }
  })
}

export const STREAK_GRID: StreakGrid = {
  days: buildStreakDays(),
  longestStreak: 0,
  currentStreak: 0,
  activeDays: 0,
}

export const STREAK_GRID_WEEKS = STREAK_WEEKS

export const DASHBOARD_PARTICLES = [
  { id: 0, x: 8,  duration: 16, delay: 0,    size: 1.5 },
  { id: 1, x: 22, duration: 19, delay: 4,    size: 1 },
  { id: 2, x: 37, duration: 14, delay: 2,    size: 1.5 },
  { id: 3, x: 51, duration: 22, delay: 7,    size: 1 },
  { id: 4, x: 66, duration: 17, delay: 1,    size: 1.5 },
  { id: 5, x: 79, duration: 20, delay: 5,    size: 1 },
  { id: 6, x: 91, duration: 15, delay: 9,    size: 1.5 },
  { id: 7, x: 15, duration: 21, delay: 3,    size: 1 },
  { id: 8, x: 44, duration: 18, delay: 8,    size: 1 },
  { id: 9, x: 73, duration: 23, delay: 6,    size: 1.5 },
] as const
