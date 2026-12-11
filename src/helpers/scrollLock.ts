/**
 * Lets a page pause scrolling (e.g. during its intro animation).
 * App.tsx registers the current Lenis smooth-scroll instance here; pages call
 * lockScroll() / unlockScroll(). A lock taken before Lenis is (re)created on a
 * route change still applies, because registerLenis() re-applies it.
 */
import type Lenis from 'lenis'

let current: Lenis | null = null
let locks = 0

export function registerLenis(lenis: Lenis | null) {
  current = lenis
  if (lenis && locks > 0) lenis.stop()
}

export function lockScroll() {
  locks++
  window.scrollTo(0, 0)
  current?.stop()
}

export function unlockScroll() {
  if (locks === 0) return
  locks--
  if (locks === 0) current?.start()
}
