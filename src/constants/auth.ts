import type { AuthStage } from '@/types/auth'

export const LOGIN_STAGES: AuthStage[] = [
  { label: 'Authenticating...', ms: 0 },
  { label: 'Verifying credentials...', ms: 600 },
  { label: 'Accessing system...', ms: 1200 },
  { label: 'Access Granted', ms: 1800 },
]

export const SIGNUP_STAGES: AuthStage[] = [
  { label: 'Initializing protocol...', ms: 0 },
  { label: 'Creating player profile...', ms: 600 },
  { label: 'Binding system contract...', ms: 1200 },
  { label: 'System Acceptance Complete', ms: 1800 },
]
