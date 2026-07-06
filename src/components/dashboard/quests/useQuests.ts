'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { RealtimePostgresChangesPayload } from '@supabase/supabase-js'
import { createClient } from '@/utils/supabase/client'
import type { AnyQuest, DailyQuest, LongTermQuest, QuestCategory, QuestDraft, QuestType } from './types'

/**
 * useQuests — Supabase-backed persistence + realtime sync for quests.
 *
 * Quests live in `public.quests` (RLS-scoped to the signed-in user, see
 * supabase/migrations/20260706000000_quests_schema.sql). All writes go
 * straight to Supabase; a single `postgres_changes` subscription is what
 * updates local state, for both this tab's own writes and any change from
 * another tab/device. That keeps one code path in sync instead of juggling
 * optimistic updates + realtime echoes separately.
 */

interface QuestRow {
  id: string
  type: QuestType
  name: string
  category: QuestCategory
  completed: boolean
  start_time: string | null
  end_time: string | null
  start_date: string | null
  end_date: string | null
  created_at: string
}

/** Fraction (0–100) of the date span elapsed as of today. Clamped to [0,100]. */
export function computeProgress(startDate: string, endDate: string): number {
  const start = new Date(startDate).getTime()
  const end = new Date(endDate).getTime()
  const now = Date.now()
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return 0
  const clamped = Math.max(start, Math.min(now, end))
  return Math.round(((clamped - start) / (end - start)) * 100)
}

function rowToQuest(row: QuestRow): AnyQuest {
  const base = {
    id: row.id,
    name: row.name,
    category: row.category,
    completed: row.completed,
    createdAt: new Date(row.created_at).getTime(),
  }
  return row.type === 'daily'
    ? { ...base, type: 'daily' as const, startTime: row.start_time!, endTime: row.end_time! }
    : {
        ...base,
        type: 'long-term' as const,
        startDate: row.start_date!,
        endDate: row.end_date!,
        progress: computeProgress(row.start_date!, row.end_date!),
      }
}

export function useQuests() {
  const supabase = createClient()
  const [daily, setDaily] = useState<DailyQuest[]>([])
  const [longTerm, setLongTerm] = useState<LongTermQuest[]>([])
  // Hydrated flag lets the UI distinguish "still loading" from "truly empty".
  const [hydrated, setHydrated] = useState(false)
  const userIdRef = useRef<string | null>(null)

  const upsert = useCallback((row: QuestRow) => {
    const quest = rowToQuest(row)
    const setter = quest.type === 'daily' ? setDaily : setLongTerm
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- setDaily/setLongTerm narrow to their own quest type; the shared upsert path can't express that split statically
    ;(setter as any)((prev: AnyQuest[]) => {
      const idx = prev.findIndex((q) => q.id === quest.id)
      if (idx === -1) return [...prev, quest]
      const next = [...prev]
      next[idx] = quest
      return next
    })
  }, [])

  const remove = useCallback((id: string) => {
    setDaily((prev) => prev.filter((q) => q.id !== id))
    setLongTerm((prev) => prev.filter((q) => q.id !== id))
  }, [])

  useEffect(() => {
    let cancelled = false
    let channel: ReturnType<typeof supabase.channel> | undefined

    async function init() {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (cancelled) return
      if (!user) {
        setHydrated(true)
        return
      }
      userIdRef.current = user.id

      const { data, error } = await supabase
        .from('quests')
        .select('*')
        .order('created_at', { ascending: true })

      if (!cancelled && !error && data) {
        const rows = data as QuestRow[]
        setDaily(rows.filter((r) => r.type === 'daily').map(rowToQuest) as DailyQuest[])
        setLongTerm(rows.filter((r) => r.type === 'long-term').map(rowToQuest) as LongTermQuest[])
      }
      if (!cancelled) setHydrated(true)

      // Realtime: any insert/update/delete on this user's quests (this tab,
      // another tab, or another device) lands here and drives the UI.
      // Topic must be unique per effect run — the Dashboard mounts multiple
      // useQuests() instances at once (desktop + mobile widgets), and Strict
      // Mode's mount→cleanup→mount can race the async removeChannel(), so a
      // fixed `quests:${userId}` topic can collide with a still-subscribed
      // channel and throw "cannot add postgres_changes callbacks after subscribe()".
      channel = supabase
        .channel(`quests:${user.id}:${Math.random().toString(36).slice(2)}`)
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'quests', filter: `user_id=eq.${user.id}` },
          (payload: RealtimePostgresChangesPayload<QuestRow>) => {
            if (payload.eventType === 'DELETE') {
              remove((payload.old as { id: string }).id)
            } else {
              upsert(payload.new as QuestRow)
            }
          },
        )
        .subscribe()
    }

    init()

    return () => {
      cancelled = true
      if (channel) supabase.removeChannel(channel)
    }
  }, [supabase, upsert, remove])

  const addQuest = useCallback(
    async (draft: QuestDraft) => {
      const userId = userIdRef.current
      if (!userId) return
      await supabase.from('quests').insert({
        user_id: userId,
        type: draft.type,
        name: draft.name.trim(),
        category: draft.category,
        start_time: draft.type === 'daily' ? draft.startTime : null,
        end_time: draft.type === 'daily' ? draft.endTime : null,
        start_date: draft.type === 'long-term' ? draft.startDate : null,
        end_date: draft.type === 'long-term' ? draft.endDate : null,
      })
    },
    [supabase],
  )

  const updateQuest = useCallback(
    async (id: string, draft: QuestDraft) => {
      await supabase
        .from('quests')
        .update({
          name: draft.name.trim(),
          category: draft.category,
          start_time: draft.type === 'daily' ? draft.startTime : null,
          end_time: draft.type === 'daily' ? draft.endTime : null,
          start_date: draft.type === 'long-term' ? draft.startDate : null,
          end_date: draft.type === 'long-term' ? draft.endDate : null,
        })
        .eq('id', id)
    },
    [supabase],
  )

  const deleteQuest = useCallback(
    async (id: string) => {
      await supabase.from('quests').delete().eq('id', id)
    },
    [supabase],
  )

  const toggleComplete = useCallback(
    async (id: string, type: 'daily' | 'long-term') => {
      const quest = (type === 'daily' ? daily : longTerm).find((q) => q.id === id)
      if (!quest) return
      await supabase.from('quests').update({ completed: !quest.completed }).eq('id', id)
    },
    [supabase, daily, longTerm],
  )

  return {
    daily,
    longTerm,
    hydrated,
    addQuest,
    updateQuest,
    deleteQuest,
    toggleComplete,
  }
}
