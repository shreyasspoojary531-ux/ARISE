'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function OnboardingError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('[onboarding] route error:', error)
  }, [error])

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-black px-6">
      <div
        className="relative w-full max-w-[440px] border border-red-500/30 bg-neutral-950/80 p-8 text-center backdrop-blur-xl"
        style={{
          clipPath:
            'polygon(0 10px, 10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)',
        }}
      >
        <div className="mb-4 flex items-center justify-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
          <span className="font-orbitron text-[10px] font-bold tracking-[0.3em] text-red-400">
            SYSTEM INITIALIZATION ERROR
          </span>
        </div>

        <h1 className="font-orbitron text-2xl font-black tracking-wider text-white">
          ONBOARDING FAULT
        </h1>
        <p className="mt-3 font-sans text-xs leading-relaxed text-neutral-400">
          The system encountered a fault while processing your onboarding profile. Your data is safe.
        </p>

        {error.digest && (
          <p className="mt-3 font-mono text-[10px] tracking-wider text-neutral-700">
            ERR.CODE // {error.digest}
          </p>
        )}

        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="border border-cyan-500/40 bg-cyan-500/10 px-5 py-2.5 font-orbitron text-[10px] font-bold tracking-[0.2em] text-cyan-300 transition-colors hover:bg-cyan-500/20 [clip-path:polygon(0_3px,3px_0,100%_0,100%_calc(100%-3px),calc(100%-3px)_100%,0_100%)]"
          >
            RETRY STEP
          </button>
          <Link
            href="/login"
            className="border border-neutral-800 px-5 py-2.5 font-orbitron text-[10px] font-bold tracking-[0.2em] text-neutral-400 transition-colors hover:border-neutral-700 hover:text-neutral-200 [clip-path:polygon(0_3px,3px_0,100%_0,100%_calc(100%-3px),calc(100%-3px)_100%,0_100%)]"
          >
            RE-AUTHENTICATE
          </Link>
        </div>
      </div>
    </div>
  )
}
