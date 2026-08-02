export default function OnboardingLoading() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-black px-6">
      <div
        className="relative w-full max-w-[480px] h-[400px] border border-cyan-500/20 bg-neutral-950/70 p-8 overflow-hidden backdrop-blur-xl"
        style={{
          clipPath:
            'polygon(0 12px, 12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%)',
        }}
        aria-label="Loading onboarding module"
        role="status"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/[0.05] to-transparent skeleton-shimmer" />
        <div className="space-y-6 animate-pulse">
          <div className="h-4 w-1/3 bg-neutral-800/60 mx-auto" />
          <div className="h-8 w-2/3 bg-neutral-800/60 mx-auto" />
          <div className="space-y-4 pt-6">
            <div className="h-10 w-full bg-neutral-900/50" />
            <div className="h-10 w-full bg-neutral-900/50" />
            <div className="h-12 w-full bg-cyan-950/30 border border-cyan-500/20" />
          </div>
        </div>
      </div>
    </div>
  )
}
