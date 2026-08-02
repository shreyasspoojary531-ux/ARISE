'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import { HudPanel, ProgressBar, SectionLabel } from './primitives'
import { StreakGridCard } from './StreakGridCard'
import { CreateQuestButton } from './quests/CreateQuestButton'
import { useQuests } from './quests/useQuests'
import { CATEGORY_ICON } from './quests/constants'
import { formatTime } from './quests/QuestCard'
import { cn } from '@/lib/utils'
import type { DailyQuest, LongTermQuest } from './quests/types'

const PANEL_VARIANTS = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] as const },
  }),
}

const DAILY_DISPLAY_MAX = 2
const LONG_TERM_DISPLAY_MAX = 1

/**
 * RightColumn — Active Quests + Streak Grid.
 * Skills moved to /dashboard/skills.
 *
 * Active Quests reads from the same localStorage-backed useQuests() store as
 * the Quests page (single source of truth) — no more hardcoded mock quests.
 * Daily shows up to 2, Long-Term shows up to 1; a "Create Quest" button fills
 * any remaining slot and links to the Quests page with the create modal
 * pre-opened for that type.
 */
export const RightColumn = memo(function RightColumn() {
  const { daily, longTerm, hydrated } = useQuests()
  const dailyQuests = daily.slice(0, DAILY_DISPLAY_MAX)
  const longTermQuest = longTerm.slice(0, LONG_TERM_DISPLAY_MAX)[0]

  return (
    <div className="flex h-full flex-col gap-3">
      {/* ACTIVE QUESTS — DAILY + LONG TERM in one panel */}
      <motion.div custom={0} initial="hidden" animate="visible" variants={PANEL_VARIANTS} className="flex-1 min-h-0">
        <HudPanel
          header="ACTIVE QUESTS"
          energyLine
          rightHeader={<SectionLabel>{daily.length + longTerm.length} ACTIVE</SectionLabel>}
          className="h-full flex flex-col"
        >
          <div className="flex flex-1 flex-col gap-3 overflow-hidden">
            {/* ── DAILY ─────────────────────────────────────────── */}
            <div className="flex flex-col gap-2">
              <SectionLabel className="text-cyan-400/70">DAILY</SectionLabel>
              <DailySlot quests={hydrated ? dailyQuests : []} hydrated={hydrated} />
            </div>

            {/* ── Separator ─────────────────────────────────────── */}
            <div className="flex items-center gap-2">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
              <span className="font-orbitron text-[7px] tracking-[0.3em] text-neutral-700">◇</span>
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
            </div>

            {/* ── LONG TERM ─────────────────────────────────────── */}
            <div className="flex flex-1 flex-col gap-2">
              <SectionLabel className="text-cyan-400/70">LONG TERM</SectionLabel>
              <LongTermSlot quest={hydrated ? longTermQuest : undefined} hydrated={hydrated} />
            </div>
          </div>
        </HudPanel>
      </motion.div>

      {/* STREAK GRID */}
      <motion.div custom={1} initial="hidden" animate="visible" variants={PANEL_VARIANTS} className="flex-shrink-0">
        <StreakGridCard />
      </motion.div>
    </div>
  )
})

/** Daily section: 0 quests → centered button. 1 → quest + button below. 2 → both quests, no button. */
function DailySlot({ quests, hydrated }: { quests: DailyQuest[]; hydrated: boolean }) {
  if (!hydrated) return <div className="min-h-[88px]" />

  if (quests.length === 0) {
    return (
      <div className="flex min-h-[88px] flex-1 items-center justify-center">
        <CreateQuestButton type="daily" />
      </div>
    )
  }

  return (
    <div className="flex min-h-[88px] flex-1 flex-col gap-2">
      {quests.map((quest) => (
        <DailyQuestRow key={quest.id} quest={quest} />
      ))}
      {quests.length < DAILY_DISPLAY_MAX && (
        <div className="flex flex-1 items-center justify-center">
          <CreateQuestButton type="daily" />
        </div>
      )}
    </div>
  )
}

/** Long-term section: no quest → centered button. Quest exists → replaces button. */
function LongTermSlot({ quest, hydrated }: { quest?: LongTermQuest; hydrated: boolean }) {
  if (!hydrated) return <div className="min-h-[44px]" />

  if (!quest) {
    return (
      <div className="flex min-h-[44px] flex-1 items-center justify-center">
        <CreateQuestButton type="long-term" />
      </div>
    )
  }

  return <LongTermQuestRow quest={quest} />
}

function DailyQuestRow({ quest }: { quest: DailyQuest }) {
  const Icon = CATEGORY_ICON[quest.category]
  return (
    <div className="group border border-neutral-900 bg-black/50 p-2.5 transition-colors duration-200 hover:border-cyan-500/30 clip-hud-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <Icon
            className={cn(
              'h-3.5 w-3.5 shrink-0 transition-colors',
              quest.completed ? 'text-green-500' : 'text-cyan-500/70 group-hover:text-cyan-400',
            )}
          />
          <span className="truncate font-orbitron text-[11px] font-semibold tracking-widest text-neutral-200">
            {quest.name}
          </span>
        </div>
        <span
          className={cn(
            'shrink-0 font-orbitron text-[10px] font-bold tracking-wider',
            quest.completed ? 'text-green-500' : 'text-cyan-400',
          )}
        >
          {quest.completed ? 'CLEARED' : 'ACTIVE'}
        </span>
      </div>
      <div className="mt-1.5 flex items-center gap-2">
        <ProgressBar
          value={quest.completed ? 100 : 0}
          height="h-1"
          barClassName={quest.completed ? 'bg-green-500 shadow-[0_0_8px_#22c55e]' : undefined}
        />
        <span className="shrink-0 text-right font-mono text-[10px] tracking-wider text-neutral-500">
          {formatTime(quest.startTime)}
        </span>
      </div>
    </div>
  )
}

function LongTermQuestRow({ quest }: { quest: LongTermQuest }) {
  const Icon = CATEGORY_ICON[quest.category]
  const pct = quest.completed ? 100 : quest.progress
  const complete = pct >= 100
  return (
    <div className="group border border-neutral-900 bg-black/50 p-2.5 transition-colors duration-200 hover:border-cyan-500/30 clip-hud-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <Icon
            className={cn(
              'h-3.5 w-3.5 shrink-0 transition-colors',
              complete ? 'text-green-500' : 'text-cyan-500/70 group-hover:text-cyan-400',
            )}
          />
          <span className="truncate font-orbitron text-[11px] font-semibold tracking-widest text-neutral-200">
            {quest.name}
          </span>
        </div>
        <span
          className={cn(
            'shrink-0 font-orbitron text-[11px] font-bold tracking-wider',
            complete ? 'text-green-500' : 'text-cyan-400',
          )}
        >
          {pct}%
        </span>
      </div>
      <div className="mt-1.5 flex items-center gap-2">
        <ProgressBar
          value={pct}
          height="h-1"
          barClassName={complete ? 'bg-green-500 shadow-[0_0_8px_#22c55e]' : undefined}
        />
      </div>
    </div>
  )
}
