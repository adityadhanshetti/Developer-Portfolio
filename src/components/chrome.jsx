import { useEffect, useRef, useState } from 'react'
import { chapters, dock, dockFor, person } from '../content'
import { useClock } from '../hooks'
import { Check, Copy, Moon, Sun } from './Icons'

export function Progress() {
  return <div className="progress" aria-hidden="true" />
}

export function CopyEmail({ className = 'btn btn-secondary', label = 'Copy email' }) {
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
      {done ? 'Copied' : label}
    </button>
  )
}

export function TopBar() {
  return (
    <header className="row row-bar">
      <div className="col">
        <a href="#top" className="flex items-center gap-2.5 font-medium" aria-label={`${person.name}, back to top`}>
          <span className="avatar" style={{ width: 28, height: 28, borderRadius: 8, fontSize: 11 }}>{person.initials}</span>
          {person.name}
        </a>
        <div className="flex items-center gap-2">
          <span className="status hide-sm"><i className="dot" />{person.status}</span>
          <CopyEmail className="btn btn-secondary btn-sm hide-sm" />
        </div>
      </div>
    </header>
  )
}

/** Chapter rail in the left gutter: tells you where you are in the story. */
export function Rail({ active }) {
  return (
    <nav className={`rail${active === 'footer' ? ' off' : ''}`} aria-label="Chapters">
      {chapters.map((c) => (
        <a key={c.id} href={`#${c.id}`} className={active === c.id ? 'on' : ''} aria-current={active === c.id ? 'true' : undefined}>
          <i />
          <span className="num">{c.n}</span>
          <span>{c.label}</span>
        </a>
      ))}
    </nav>
  )
}

export function Dock({ active, theme, onToggle }) {
  const current = dockFor[active]
  return (
    <nav className="dock" aria-label="Sections">
      {dock.map((d) => (
        <a key={d.id} href={`#${d.id}`} className={current === d.id ? 'on' : ''} aria-current={current === d.id ? 'true' : undefined}>
          {d.label}
        </a>
      ))}
      <span className="sep" aria-hidden="true" />
      <button type="button" className="tbtn" onClick={onToggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
        <span className="swap"><Sun className="sun" /><Moon className="moon" /></span>
      </button>
    </nav>
  )
}

export function LiveTime({ className = '' }) {
  const time = useClock(person.timezone)
  return (
    <span className={`num inline-flex items-center gap-2 ${className}`}>
      <i className="dot" />
      {time} {person.tzLabel}
    </span>
  )
}
