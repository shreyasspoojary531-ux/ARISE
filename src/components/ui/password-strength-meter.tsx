'use client'

import { usePasswordStrength, STRENGTH_META } from '@/hooks/use-password-strength'

export interface PasswordStrengthMeterProps {
  password?: string
  score?: number
}

export function PasswordStrengthMeter({ password, score: providedScore }: PasswordStrengthMeterProps) {
  const { score: computedScore, label } = usePasswordStrength(password ?? '')
  const score = providedScore !== undefined ? providedScore : computedScore

  return (
    <div className="space-y-1 mt-1">
      <div className="flex items-center justify-between font-orbitron text-[9px] tracking-wider text-neutral-500 uppercase">
        <span>SECURITY LEVEL</span>
        <span className={score >= 3 ? 'text-cyan-400 font-bold' : 'text-neutral-400'}>
          {label}
        </span>
      </div>
      <div className="grid grid-cols-4 gap-1">
        {[1, 2, 3, 4].map((step) => {
          const isActive = score >= step
          const meta = STRENGTH_META[score]
          return (
            <div
              key={step}
              className={`h-1 transition-all duration-300 ${
                isActive ? meta.color : 'bg-neutral-800'
              }`}
            />
          )
        })}
      </div>
    </div>
  )
}
