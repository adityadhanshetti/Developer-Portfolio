import { useCallback, useEffect, useState } from 'react'

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n))

/** Theme: dark by default, remembers the choice. The inline script in index.html sets it before first paint. */
export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')
  const toggle = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch { /* private mode */ }
    setTheme(next)
  }, [theme])
  return [theme, toggle]
}

function formatTime(tz) {
  return new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: tz }).format(new Date()).toLowerCase()
}

/** A quiet local clock that ticks once in a while, not every frame. */
export function useClock(tz) {
  const [time, setTime] = useState(() => formatTime(tz))
  useEffect(() => {
    const id = setInterval(() => setTime(formatTime(tz)), 15000)
    return () => clearInterval(id)
  }, [tz])
  return time
}

/** Adds .in to [data-reveal] elements the first time they enter the viewport. */
export function useReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll('[data-reveal]')]
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/** Which chapter is crossing the middle of the viewport. */
export function useActiveChapter() {
  const [active, setActive] = useState('top')
  useEffect(() => {
    const els = [...document.querySelectorAll('[data-chapter]')]
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.dataset.chapter) }),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return active
}

/** Page progress as a CSS variable, updated at most once per frame. */
export function useScrollProgress() {
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      document.documentElement.style.setProperty('--p', max > 0 ? clamp(window.scrollY / max).toFixed(4) : '0')
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
}

/** Draws the story path as you scroll and lights each step once the line reaches it. */
export function usePathProgress(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const steps = [...el.querySelectorAll('[data-step]')]
    let raf = 0
    const update = () => {
      raf = 0
      const rect = el.getBoundingClientRect()
      const reach = window.innerHeight * 0.62 - rect.top
      const p = clamp(reach / rect.height)
      el.style.setProperty('--pp', p.toFixed(4))
      steps.forEach((s) => s.classList.toggle('on', reach >= s.offsetTop + 10))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [ref])
}
