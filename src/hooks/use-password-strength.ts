'use client'

import { useMemo } from 'react'

export interface StrengthMeta {
  label: string
  color: string
  score: number
}

export const STRENGTH_META: Record<number, StrengthMeta> = {
  0: { label: 'VERY WEAK', color: 'bg-neutral-800', score: 0 },
  1: { label: 'WEAK', color: 'bg-red-500', score: 1 },
  2: { label: 'FAIR', color: 'bg-yellow-500', score: 2 },
  3: { label: 'GOOD', color: 'bg-cyan-500', score: 3 },
  4: { label: 'STRONG', color: 'bg-green-500', score: 4 },
}

export function calculatePasswordStrength(pwd: string): number {
  if (!pwd) return 0
  let score = 0
  if (pwd.length >= 8) score++
  if (/[A-Z]/.test(pwd)) score++
  if (/[0-9]/.test(pwd)) score++
  if (/[^A-Za-z0-9]/.test(pwd)) score++
  return score
}

export function usePasswordStrength(password: string) {
  const score = useMemo(() => calculatePasswordStrength(password), [password])
  const meta = STRENGTH_META[score] || STRENGTH_META[0]

  return {
    score,
    label: meta.label,
    color: meta.color,
    isAcceptable: score >= 2,
  }
}
