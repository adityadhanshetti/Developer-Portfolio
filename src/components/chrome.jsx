import { useEffect, useRef, useState } from 'react'
import { track } from '../analytics'
import { dock, dockFor, person } from '../content'
import { useClock } from '../hooks'
import { btn, cx, status } from '../ui'
import ContactMenu from './ContactMenu'
import Link from './Link'
import { Check, Copy, FileText } from './Icons'
import Row from './Row'
import PaletteMenu from './PaletteMenu'
import { MatchToggle } from './ThemeSwitch'

export function Progress() {
  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent [transform:scaleX(var(--p,0))]"
      aria-hidden="true"
    />
  )
}

export function CopyEmail({ className = btn('secondary'), label = 'Copy email' }) {
  const [done, setDone] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const copy = async () => {
    try { await navigator.clipboard.writeText(person.email) } catch { /* clipboard blocked, still confirm */ }
    track('email_copied', { source: 'button' })
    setDone(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setDone(false), 1800)
  }
  return (
    <button type="button" className={className} onClick={copy} aria-live="polite">
      {done ? <Check /> : <Copy />}
      {done ? 'Copied' : label}
    </button>
  )
}

export function TopBar() {
  return (
    <Row as="header" variant="bar" sticky>
      <span className={status}>{person.status}</span>
      <div className="flex items-center gap-2 max-md:gap-1.5">
        <Link href="/resume" className={btn('secondary', 'sm')}>
          <FileText size={14} />
          Resume
        </Link>
        <ContactMenu className={cx(btn('secondary', 'sm'), 'cursor-pointer')} />
      </div>
    </Row>
  )
}

const dockItem =
  'inline-flex h-9 cursor-pointer items-center gap-2 rounded-[10px] border-0 bg-transparent text-[13px] font-medium leading-none transition-[background-color,color,scale] duration-150 ease-soft hover:bg-raised hover:text-text active:scale-[0.97]'

const tab =
  'relative z-[1] inline-flex h-9 cursor-pointer items-center rounded-[10px] px-3 text-[13px] font-medium leading-none transition-[color,scale,translate] duration-200 ease-soft hover:-translate-y-px active:translate-y-0 active:scale-[0.95] max-md:px-1.5 max-md:text-[12px]'

/* Pills are positioned with CSS variables written straight to the DOM, so tab changes never re-render. */
function point(nav, prefix, el) {
  nav.style.setProperty(`--${prefix}x`, `${el.offsetLeft}px`)
  nav.style.setProperty(`--${prefix}w`, `${el.offsetWidth}px`)
}

export function Dock({ active }) {
  const current = dockFor[active]
  const navRef = useRef(null)

  const rest = () => {
    const nav = navRef.current
    delete nav.dataset.hover
    const el = nav.querySelector('[aria-current]')
    if (el) point(nav, 'h', el)
  }

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const sync = () => {
      const el = nav.querySelector('[aria-current]')
      if (!el) return
      point(nav, 'a', el)
      if (!nav.dataset.hover) point(nav, 'h', el)
    }
    sync()
    const ro = new ResizeObserver(sync) // fonts loading and window resizes move the tabs
    ro.observe(nav)
    return () => ro.disconnect()
  }, [current])

  return (
    <nav
      ref={navRef}
      onMouseLeave={rest}
      onBlur={rest}
      className="group/dock fixed bottom-[max(16px,env(safe-area-inset-bottom))] left-1/2 z-50 flex -translate-x-1/2 items-center gap-0.5 rounded-[14px] border border-line-strong bg-card p-1 shadow-[0_0_0_1px_rgb(0_0_0/0.18)] light:shadow-[0_8px_24px_rgb(31_27_22/0.08),0_0_0_1px_rgb(0_0_0/0.04)]"
      aria-label="Sections"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 left-0 h-9 w-[var(--hw)] rounded-[10px] bg-line opacity-0 [translate:var(--hx)_0] transition-[translate,width,opacity] duration-300 ease-soft group-data-[hover]/dock:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 left-0 h-9 w-[var(--aw)] rounded-[10px] bg-raised shadow-[inset_0_1px_0_rgb(255_255_255/0.1)] [translate:var(--ax)_0] transition-[translate,width] duration-[380ms] ease-soft"
      />
      {dock.map((d) => {
        const on = current === d.id
        const hover = (e) => {
          navRef.current.dataset.hover = '1'
          point(navRef.current, 'h', e.currentTarget)
        }
        return (
          <Link
            key={d.id}
            href={`/#${d.id}`}
            aria-current={on ? 'true' : undefined}
            onMouseEnter={hover}
            onFocus={hover}
            className={cx(tab, on ? 'text-text' : 'text-muted hover:text-text')}
          >
            {d.label}
          </Link>
        )
      })}
      <span className="mx-1 h-5 w-px bg-line-strong" aria-hidden="true" />
      <PaletteMenu className={cx(dockItem, 'group/pal w-9 justify-center')} />
      <MatchToggle className={cx(dockItem, 'w-9 justify-center text-muted')} />
    </nav>
  )
}

export function LiveTime({ className = '' }) {
  const time = useClock(person.timezone)
  return (
    <span className={cx('tabular-nums', className)}>
      {time} {person.tzLabel}
    </span>
  )
}
