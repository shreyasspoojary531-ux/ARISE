'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface FormErrorAlertProps {
  message?: string | null
  className?: string
}

export function FormErrorAlert({ message, className }: FormErrorAlertProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className={cn(
            'flex items-center gap-2 p-3 bg-red-950/40 border border-red-500/40 text-red-300 font-sans text-xs',
            'clip-hud-4',
            className
          )}
          role="alert"
        >
          <AlertCircle size={14} className="shrink-0 text-red-400" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
