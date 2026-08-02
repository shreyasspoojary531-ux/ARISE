'use client'

import { useState, useTransition, useCallback } from 'react'

export interface UseAsyncActionOptions<T> {
  action: (data: T) => Promise<{ error?: string; success?: boolean } | void>
  onSuccess?: () => void
  onError?: (error: string) => void
}

export function useAsyncAction<T = FormData>({
  action,
  onSuccess,
  onError,
}: UseAsyncActionOptions<T>) {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  const clearError = useCallback(() => setError(null), [])

  const execute = useCallback(
    (data: T) => {
      setError(null)
      startTransition(async () => {
        try {
          const res = await action(data)
          if (res && typeof res === 'object' && res.error) {
            setError(res.error)
            onError?.(res.error)
          } else {
            onSuccess?.()
          }
        } catch (err) {
          const message = err instanceof Error ? err.message : 'An unexpected error occurred'
          setError(message)
          onError?.(message)
        }
      })
    },
    [action, onSuccess, onError]
  )

  return {
    execute,
    isPending,
    error,
    setError,
    clearError,
  }
}
