import { cn } from '@/lib/utils'

export interface LoadingSpinnerProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export function LoadingSpinner({ className, size = 'sm' }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-3.5 h-3.5 border',
    md: 'w-5 h-5 border-2',
    lg: 'w-8 h-8 border-2',
  }

  return (
    <div
      className={cn(
        'rounded-full border-cyan-700 border-t-cyan-400 animate-spin shrink-0',
        sizeClasses[size],
        className
      )}
      aria-label="Loading"
      role="status"
    />
  )
}
