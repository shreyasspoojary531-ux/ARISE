import Link from 'next/link'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { QuestType } from './types'

/**
 * CreateQuestButton — compact "Create Quest" CTA used by the Dashboard's
 * Active Quests widget when a section is empty or under its display cap.
 * Links straight to the Quests page with a `?create=` param that
 * QuestsPageContent reads to auto-open the create modal for that type.
 *
 * Mirrors the clip-path/glow button pattern from QuestSection's "Create New
 * Quest" button (same design language), just sized down for the widget.
 */
export function CreateQuestButton({
  type,
  className,
}: {
  type: QuestType
  className?: string
}) {
  return (
    <Link
      href={`/dashboard/quests?create=${type}`}
      className={cn(
        'group relative inline-flex items-center justify-center gap-1.5 px-3 py-2 font-orbitron text-[10px] font-bold tracking-widest uppercase text-cyan-400 transition-all duration-200 hover:text-cyan-300 cursor-pointer',
        '[clip-path:polygon(0_4px,4px_0,100%_0,100%_calc(100%-4px),calc(100%-4px)_100%,0_100%)]',
        'before:absolute before:inset-0 before:-z-10 before:[clip-path:polygon(0_4px,4px_0,100%_0,100%_calc(100%-4px),calc(100%-4px)_100%,0_100%)] before:bg-cyan-500/20 hover:before:bg-cyan-500/30 before:transition-colors',
        'after:absolute after:inset-[1px] after:-z-10 after:[clip-path:polygon(0_3px,3px_0,100%_0,100%_calc(100%-3px),calc(100%-3px)_100%,0_100%)] after:bg-black/60 after:transition-colors',
        'hover:shadow-[0_0_16px_-6px_rgba(0,212,255,0.7)]',
        className,
      )}
    >
      <Plus className="h-3 w-3 transition-transform duration-200 group-hover:rotate-90" />
      Create Quest
    </Link>
  )
}
