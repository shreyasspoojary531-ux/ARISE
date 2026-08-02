'use client'

import { useState, useTransition } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Mail, CheckCircle, ArrowLeft } from 'lucide-react'
import { forgotPassword } from '@/app/auth/actions'
import { AuthLayout } from '@/components/auth/AuthLayout'
import { AuthCard } from '@/components/auth/AuthCard'
import { HudInput } from '@/components/ui/hud-input'
import { FormErrorAlert } from '@/components/ui/form-error-alert'
import { AsyncButton } from '@/components/ui/async-button'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const [formError, setFormError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [isPending, startTransition] = useTransition()

  const validate = () => {
    if (!email.trim()) { setEmailError('Email is required.'); return false }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setEmailError('Enter a valid email.'); return false }
    return true
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormError('')
    setSuccessMsg('')
    setEmailError('')
    if (!validate()) return

    startTransition(async () => {
      const fd = new FormData()
      fd.set('email', email)
      const result = await forgotPassword(fd)
      if (result?.error) setFormError(result.error)
      else if (result?.success) setSuccessMsg(result.message ?? 'Check your email.')
    })
  }

  return (
    <AuthLayout>
      <AuthCard
        title="Recover Access"
        subtitle="Reset your hunter credentials"
      >
        {successMsg ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-4 py-4 text-center"
          >
            <div className="w-12 h-12 rounded-full border border-cyan-500/30 bg-cyan-500/10 flex items-center justify-center">
              <CheckCircle size={22} className="text-cyan-400" />
            </div>
            <div>
              <p className="font-orbitron text-sm tracking-widest text-white uppercase">Link Dispatched</p>
              <p className="font-sans text-xs text-neutral-500 mt-2 leading-relaxed max-w-xs">{successMsg}</p>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-1 h-1 bg-cyan-500 animate-ping rounded-full" />
              <span className="font-orbitron text-[9px] tracking-widest text-neutral-600 uppercase">
                Awaiting your confirmation
              </span>
            </div>
            <Link
              href="/login"
              className="mt-2 font-orbitron text-[9px] tracking-widest text-neutral-600 hover:text-cyan-400 uppercase transition-colors flex items-center gap-1.5"
            >
              <ArrowLeft size={10} />
              Back to Login
            </Link>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <p className="font-sans text-xs text-neutral-500 leading-relaxed">
              Enter the email address linked to your hunter profile. We&apos;ll send you a secure reset link.
            </p>

            <FormErrorAlert message={formError} />

            <HudInput
              id="email"
              label="Email Address"
              type="email"
              value={email}
              onChange={(val) => { setEmail(val); setEmailError('') }}
              placeholder="hunter@arise.dev"
              autoComplete="email"
              icon={<Mail size={13} />}
              error={emailError}
            />

            <AsyncButton
              type="submit"
              isPending={isPending}
              loadingText="Transmitting..."
              variant="cyan"
              className="w-full h-12"
            >
              Send Reset Link
            </AsyncButton>

            <p className="text-center font-sans text-xs text-neutral-600">
              Remember your credentials?{' '}
              <Link href="/login" className="text-cyan-400 hover:text-cyan-300 transition-colors font-medium">
                Sign In
              </Link>
            </p>
          </form>
        )}
      </AuthCard>
    </AuthLayout>
  )
}
