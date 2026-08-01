/**
 * Middleware entry point.
 *
 * Next.js requires middleware at `src/middleware.ts` — the existing auth
 * logic lives in `proxy.ts`. This file re-exports it under the expected name.
 */
export { proxy as middleware, config } from './proxy'