import { useEffect, useRef, useState } from 'react'
import { chapters, dock, dockFor, person } from '../content'
import { useClock } from '../hooks'
import { avatar, btn, cx, dot, status } from '../ui'
import { Check, Copy, Moon, Sun } from './Icons'
import Row from './Row'

export function Progress() {
  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent [transform:scaleX(var(--p,0))]"
      aria-hidden="true"
    />
  )
}

export function CopyEmail({ className = btn('secondary') }) {
  const [done, setDone] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const copy = async () => {
    try { await navigator.clipboard.writeText(person.email) } catch { /* clipboard blocked, still confirm */ }
    setDone(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setDone(false), 1800)
  }
  return (
    <button type="button" className={className} onClick={copy} aria-live="polite">
      {done ? <Check /> : <Copy />}
      {done ? 'Copied' : 'Copy email'}
    </button>
  )
}

export function TopBar() {
  return (
    <Row as="header" variant="bar" sticky>
      <a href="#top" className="flex items-center gap-2.5 font-medium" aria-label={`${person.name}, back to top`}>
        <span className={cx(avatar, 'size-7 rounded-lg text-[11px]')}>{person.initials}</span>
        {person.name}
      </a>
      <div className="flex items-center gap-2">
        <span className={cx(status, 'max-md:hidden')}><i className={dot} />{person.status}</span>
        <CopyEmail className={cx(btn('secondary', 'sm'), 'max-md:hidden')} />
      </div>
    </Row>
  )
}

/** Chapter rail in the left gutter: tells you where you are in the story. */
export function Rail({ active }) {
  return (
    <nav
      className={cx(
        'fixed top-1/2 left-[max(24px,calc((100vw-760px)/2-184px))] z-30 hidden -translate-y-1/2 flex-col gap-0.5 transition-opacity duration-200 ease-soft min-[1200px]:flex',
        active === 'footer' && 'pointer-events-none opacity-0',
      )}
      aria-label="Chapters"
    >
      {chapters.map((c) => {
        const on = active === c.id
        return (
          <a
            key={c.id}
            href={`#${c.id}`}
            aria-current={on ? 'true' : undefined}
            className={cx('flex h-7 items-center gap-2.5 font-mono text-xs leading-none transition-colors duration-150 ease-soft hover:text-text', on ? 'text-text' : 'text-muted')}
          >
            <i className={cx('h-px transition-[width,background-color] duration-200 ease-soft', on ? 'w-6 bg-accent' : 'w-3 bg-line-strong')} />
            <span className="tabular-nums">{c.n}</span>
            <span>{c.label}</span>
          </a>
        )
      })}
    </nav>
  )
}

const dockItem =
  'inline-flex h-9 cursor-pointer items-center gap-2 rounded-[10px] border-0 bg-transparent text-[13px] font-medium leading-none transition-[background-color,color,scale] duration-150 ease-soft hover:bg-raised hover:text-text active:scale-[0.97]'

export function Dock({ active, theme, onToggle }) {
  const current = dockFor[active]
  return (
    <nav
      className="fixed bottom-[max(16px,env(safe-area-inset-bottom))] left-1/2 z-50 flex -translate-x-1/2 items-center gap-0.5 rounded-[14px] border border-line-strong bg-card p-1 shadow-[0_0_0_1px_rgb(0_0_0/0.18)] light:shadow-[0_8px_24px_rgb(31_27_22/0.08),0_0_0_1px_rgb(0_0_0/0.04)]"
      aria-label="Sections"
    >
      {dock.map((d) => {
        const on = current === d.id
        return (
          <a
            key={d.id}
            href={`#${d.id}`}
            aria-current={on ? 'true' : undefined}
            className={cx(dockItem, 'px-3 max-md:px-2.5', on ? 'bg-raised text-text shadow-[inset_0_1px_0_rgb(255_255_255/0.1)]' : 'text-muted')}
          >
            {d.label}
          </a>
        )
      })}
      <span className="mx-1 h-5 w-px bg-line-strong" aria-hidden="true" />
      <button
        type="button"
        onClick={onToggle}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        className={cx(dockItem, 'w-9 justify-center text-muted')}
      >
        <span className="relative size-4">
          <Sun className="absolute inset-0 transition-[opacity,rotate,scale] duration-300 ease-soft dark:-rotate-[40deg] dark:scale-[0.8] dark:opacity-0" />
          <Moon className="absolute inset-0 transition-[opacity,rotate,scale] duration-300 ease-soft light:rotate-[40deg] light:scale-[0.8] light:opacity-0" />
        </span>
      </button>
    </nav>
  )
}

export function LiveTime({ className = '' }) {
  const time = useClock(person.timezone)
  return (
    <span className={cx('inline-flex items-center gap-2 tabular-nums', className)}>
      <i className={dot} />
      {time} {person.tzLabel}
    </span>
  )
}
