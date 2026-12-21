import { flushSync } from 'react-dom'
import { track } from './analytics'

/* Theme store shared by the hook and the switcher buttons. The root element is the source of truth. */
const listeners = new Set()

export const nextOf = (theme) => (theme === 'dark' ? 'light' : 'dark')
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function readTheme() {
  const t = document.documentElement.dataset.theme
  return t === 'light' || t === 'dark' ? t : 'dark'
}

export function subscribe(listener) {
  listeners.add(listener)
  // Anything else on the page can change the theme too, so the root is watched, not trusted.
  const observer = new MutationObserver(listener)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-palette'] })
  return () => {
    listeners.delete(listener)
    observer.disconnect()
  }
}

export function applyTheme(theme) {
  const root = document.documentElement
  root.dataset.theme = theme
  root.style.colorScheme = theme
  try { localStorage.setItem('theme', theme) } catch { /* private mode */ }
  track('theme_changed', { theme })
  // Notified synchronously, so flushSync paints the new icons into the view transition's new snapshot.
  for (const l of listeners) l()
}

/* Named palettes. Each one redefines the colour tokens in index.css (forest is the default). */
export const PALETTES = [
  { id: 'forest', label: 'Forest' },
  { id: 'slate', label: 'Slate' },
  { id: 'ember', label: 'Ember' },
  { id: 'rose', label: 'Rose' },
  { id: 'mono', label: 'B&W' },
]

export function readPalette() {
  const p = document.documentElement.dataset.palette
  return PALETTES.some((x) => x.id === p) ? p : 'forest'
}

export function applyPalette(id) {
  document.documentElement.dataset.palette = id
  try { localStorage.setItem('palette', id) } catch { /* private mode */ }
  track('palette_changed', { palette: id })
  for (const l of listeners) l()
}

let switchCount = 0

/** Cross-fades the whole page with a clip-path reveal. Falls back to an instant switch. */
export function switchTheme(next, clipPath, duration, easing) {
  const root = document.documentElement
  if (typeof document.startViewTransition !== 'function' || reducedMotion()) {
    applyTheme(next)
    return
  }
  const id = String(++switchCount)
  root.dataset.themeSwitch = id
  const transition = document.startViewTransition(() => flushSync(() => applyTheme(next)))
  transition.ready
    .then(() => { root.animate({ clipPath }, { duration, easing, pseudoElement: '::view-transition-new(root)' }) })
    .catch(() => {})
  transition.finished
    .catch(() => {})
    .finally(() => { if (root.dataset.themeSwitch === id) delete root.dataset.themeSwitch })
}

/* Light sweeps in from the bottom right corner, dark from the top left. */
export const wipes = {
  light: ['polygon(171% 50%, 50% 171%, 50% 171%, 171% 50%)', 'polygon(171% 50%, 50% 171%, -50% 71%, 50% -71%)'],
  dark: ['polygon(50% -71%, -50% 71%, -50% 71%, 50% -71%)', 'polygon(50% -71%, -50% 71%, 50% 171%, 171% 50%)'],
}

export function circleFrom(element) {
  const r = element.getBoundingClientRect()
  const x = r.left + r.width / 2
  const y = r.top + r.height / 2
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
  return [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`]
}

/* Keeps the tab icon and the browser's chrome colour in step with the page. The icon is redrawn from the live
   --bg and --accent values, so every theme and palette gets a matching one with no extra files. */
function syncBrand() {
  const css = getComputedStyle(document.documentElement)
  const bg = css.getPropertyValue('--bg').trim() || '#0c0f0e'
  const accent = css.getPropertyValue('--accent').trim() || '#3ddc97'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="${bg}"/><circle cx="16" cy="16" r="5" fill="${accent}"/></svg>`
  const href = `data:image/svg+xml,${encodeURIComponent(svg)}`
  // Browsers cache the icon by element, so a fresh link element makes the change show up straight away.
  const old = document.querySelector('link[rel="icon"]')
  const next = document.createElement('link')
  next.rel = 'icon'
  next.type = 'image/svg+xml'
  next.href = href
  if (old) old.replaceWith(next)
  else document.head.append(next)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bg)
}

export function initBrand() {
  syncBrand()
  new MutationObserver(syncBrand).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-palette'] })
}
