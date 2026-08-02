'use client'

import { useState, useEffect, useRef } from 'react'
import type { AuthStage } from '@/types/auth'

export type { AuthStage }

export function useAuthStages(
  isPending: boolean,
  stages: AuthStage[]
): { label: string; stageIndex: number; isFinalStage: boolean } {
  const [stageIndex, setStageIndex] = useState(0)
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([])

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
  }

  useEffect(() => {
    if (!isPending) {
      clearTimers()
      setStageIndex(0)
      return
    }

    clearTimers()
    setStageIndex(0)

    stages.forEach((stage, i) => {
      if (i === 0) return
      const timer = setTimeout(() => {
        setStageIndex(i)
      }, stage.ms)
      timersRef.current.push(timer)
    })

    return clearTimers
  }, [isPending, stages])

  const current = stages[stageIndex] || stages[0]

  return {
    label: current.label,
    stageIndex,
    isFinalStage: stageIndex === stages.length - 1,
  }
}
