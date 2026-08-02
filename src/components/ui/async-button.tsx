'use client'

import * as React from 'react'
import { Button, type ButtonProps } from './button'
import { LoadingSpinner } from './loading-spinner'
import { cn } from '@/lib/utils'

export interface AsyncButtonProps extends ButtonProps {
  isPending?: boolean
  loadingText?: string
  icon?: React.ReactNode
}

export const AsyncButton = React.forwardRef<HTMLButtonElement, AsyncButtonProps>(
  (
    {
      isPending = false,
      loadingText,
      icon,
      disabled,
      children,
      className,
      variant = 'primary',
      ...props
    },
    ref
  ) => {
    return (
      <Button
        ref={ref}
        disabled={disabled || isPending}
        variant={variant}
        className={cn(
          isPending && 'cursor-not-allowed opacity-90',
          className
        )}
        {...props}
      >
        <span className="flex items-center justify-center gap-2">
          {isPending ? (
            <>
              <LoadingSpinner />
              <span>{loadingText ?? children}</span>
            </>
          ) : (
            <>
              {icon}
              <span>{children}</span>
            </>
          )}
        </span>
      </Button>
    )
  }
)
AsyncButton.displayName = 'AsyncButton'
