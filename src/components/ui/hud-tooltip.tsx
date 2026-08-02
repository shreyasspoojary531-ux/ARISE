'use client'

import * as React from 'react'

export interface HudTooltipProps {
  label: string
  children: React.ReactNode
  side?: 'top' | 'bottom' | 'left' | 'right'
  className?: string
}

export function HudTooltip({
  label,
  children,
  side = 'top',
  className,
}: HudTooltipProps) {
  const [visible, setVisible] = React.useState(false)

  const sidePosition = {
    top: 'bottom-full mb-2 left-1/2 -translate-x-1/2',
    bottom: 'top-full mt-2 left-1/2 -translate-x-1/2',
    left: 'right-full mr-2 top-1/2 -translate-y-1/2',
    right: 'left-full ml-2 top-1/2 -translate-y-1/2',
  }[side]

  return (
    <div
      className="relative inline-flex items-center justify-center group"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      {visible && (
        <div
          role="tooltip"
          className={`absolute ${sidePosition} z-50 pointer-events-none whitespace-nowrap bg-neutral-950 border border-cyan-500/40 text-cyan-300 font-orbitron text-[9px] tracking-widest uppercase px-2.5 py-1 shadow-[0_0_12px_rgba(0,212,255,0.25)] transition-opacity duration-150 animate-in fade-in zoom-in-95 ${className ?? ''}`}
          style={{
            clipPath: 'polygon(0 3px, 3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%)',
          }}
        >
          {label}
        </div>
      )}
    </div>
  )
}
