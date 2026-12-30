import { RELEASES, releasePath } from './releases'
import type { Release } from './releases'

export type SitePage =
  | { kind: 'home' }
  | { kind: 'release'; release: Release }
  | { kind: 'privacy' }
  | { kind: 'not-found' }

export const INDEXABLE_PATHS = ['/', '/privacy', ...RELEASES.map(releasePath)]

export function getPage(pathname: string): SitePage {
  const path = pathname.replace(/\/$/, '') || '/'
  if (path === '/') return { kind: 'home' }
  if (path === '/privacy') return { kind: 'privacy' }
  const release = RELEASES.find((item) => releasePath(item) === path)
  return release ? { kind: 'release', release } : { kind: 'not-found' }
}
