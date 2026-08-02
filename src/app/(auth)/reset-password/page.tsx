'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Lock } from 'lucide-react'
import { resetPassword } from '@/app/auth/actions'
import { AuthLayout } from '@/components/auth/AuthLayout'
import { AuthCard } from '@/components/auth/AuthCard'
import { HudInput } from '@/components/ui/hud-input'
import { FormErrorAlert } from '@/components/ui/form-error-alert'
import { AsyncButton } from '@/components/ui/async-button'
import { PasswordStrengthMeter } from '@/components/ui/password-strength-meter'
import { usePasswordStrength } from '@/hooks/use-password-strength'

export default function ResetPasswordPage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPassword, setShowPwd] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({})
  const [formError, setFormError] = useState('')
  const [isPending, startTransition] = useTransition()

  const { isAcceptable } = usePasswordStrength(password)

  const validate = () => {
    const errs: typeof errors = {}
    if (!password) errs.password = 'Password is required.'
    else if (!isAcceptable) errs.password = 'Choose a stronger password.'
    if (!confirm) errs.confirm = 'Please confirm your password.'
    else if (password !== confirm) errs.confirm = 'Passwords do not match.'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormError('')
    if (!validate()) return

    startTransition(async () => {
      const fd = new FormData()
      fd.set('password', password)
      const result = await resetPassword(fd)
      if (result?.error) {
        setFormError(result.error)
      } else if (result?.success) {
        router.push('/dashboard')
        router.refresh()
      }
    })
  }

  return (
    <AuthLayout>
      <AuthCard
        title="Reset Password"
        subtitle="Set new hunter credentials"
      >
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <p className="font-sans text-xs text-neutral-500 leading-relaxed">
            Choose a strong password to secure your hunter profile.
          </p>

          <FormErrorAlert message={formError} />

          <HudInput
            id="password"
            label="New Password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(val) => {
              setPassword(val)
              setErrors((ev) => ({ ...ev, password: undefined }))
            }}
            placeholder="••••••••••••"
            autoComplete="new-password"
            icon={<Lock size={13} />}
            endAdornment={
              <button
                type="button"
                onClick={() => setShowPwd((s) => !s)}
                className="text-neutral-700 hover:text-neutral-400 transition-colors cursor-pointer"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            }
            error={errors.password}
            extra={password ? <PasswordStrengthMeter password={password} /> : null}
          />

          <HudInput
            id="confirm-password"
            label="Confirm Password"
            type={showConfirm ? 'text' : 'password'}
            value={confirm}
            onChange={(val) => {
              setConfirm(val)
              setErrors((ev) => ({ ...ev, confirm: undefined }))
            }}
            placeholder="••••••••••••"
            autoComplete="new-password"
            icon={<Lock size={13} />}
            endAdornment={
              <button
                type="button"
                onClick={() => setShowConfirm((s) => !s)}
                className="text-neutral-700 hover:text-neutral-400 transition-colors cursor-pointer"
                aria-label={showConfirm ? 'Hide password' : 'Show password'}
              >
                {showConfirm ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            }
            error={errors.confirm}
          />

          <AsyncButton
            type="submit"
            isPending={isPending}
            loadingText="Updating credentials..."
            variant="cyan"
            className="w-full h-12 mt-2"
          >
            Set New Password
          </AsyncButton>
        </form>
      </AuthCard>
    </AuthLayout>
  )
}
