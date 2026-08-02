export default function AuthLoading() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-black px-6">
      <div
        className="relative w-full max-w-[420px] h-[380px] border border-neutral-800/80 bg-neutral-950/60 p-8 overflow-hidden backdrop-blur-xl"
        style={{
          clipPath:
            'polygon(0 12px, 12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%)',
        }}
        aria-label="Loading authentication system"
        role="status"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/[0.04] to-transparent skeleton-shimmer" />
        <div className="space-y-6 animate-pulse">
          <div className="h-6 w-3/4 bg-neutral-800/60 mx-auto" />
          <div className="h-4 w-1/2 bg-neutral-900/60 mx-auto" />
          <div className="space-y-4 pt-4">
            <div className="h-10 w-full bg-neutral-900/50" />
            <div className="h-10 w-full bg-neutral-900/50" />
            <div className="h-12 w-full bg-cyan-950/30 border border-cyan-500/20" />
          </div>
        </div>
      </div>
    </div>
  )
}
