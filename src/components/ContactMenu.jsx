import { useEffect, useRef, useState } from 'react'
import { track } from '../analytics'
import { person } from '../content'
import { cx } from '../ui'
import { ArrowLeft, ArrowUpRight, Calendar, Check, ChevronDown, ChevronRight, Copy, Github, Instagram, Linkedin, Mail, XLogo } from './Icons'

/* Blur glide menu, adapted from MicroKit (https://microkit.co/components/blur-glide-menu).
   Steps blur before they glide aside, while the surface animates to the height of the step arriving.
   Rows come from your content, so adding a contact is one line in src/content.js. */

const ICONS = { mail: Mail, linkedin: Linkedin, instagram: Instagram, github: Github, x: XLogo, calendar: Calendar, copy: Copy }

/* One small motion per icon, played on hover or keyboard focus. Press squishes them all (see the row). */
const ICON_MOTION = {
  mail: 'hot:-translate-y-0.5 hot:scale-110', // the envelope lifts
  linkedin: 'hot:-rotate-6 hot:scale-110', // a small tilt
  instagram: 'hot:rotate-12 hot:scale-110', // the lens turns
  github: 'hot:animate-[wiggle_480ms_ease-in-out]', // a quick shake
  x: 'hot:rotate-90 hot:scale-105', // a quarter turn
  calendar: 'hot:translate-y-0.5 hot:scale-110', // a page drops
  copy: 'hot:translate-x-px hot:-translate-y-px hot:scale-110', // slides off the page
}

const rootPanel = {
  rows: [
    {
      id: 'email',
      label: 'Email',
      icon: 'mail',
      panel: {
        rows: [
          { id: 'send', label: 'Send an email', icon: 'mail', href: `mailto:${person.email}` },
          { id: 'copy', label: 'Copy address', icon: 'copy', copy: person.email },
        ],
      },
    },
    ...person.links.map((l) => ({ id: l.label.toLowerCase(), label: l.label, icon: l.icon, href: l.href })),
    { id: 'call', label: 'Book a call', icon: 'calendar', href: person.booking },
  ],
}

const ROW = 36 // px, keep in step with h-9 below
const PANEL_MS = 420
const CLOSE_MS = 240

const phaseClass = {
  idle: '',
  in: '[animation:glide-in_.4s_cubic-bezier(.45,.05,.15,1)_both]',
  'in-back': '[animation:glide-in-back_.4s_cubic-bezier(.45,.05,.15,1)_both]',
  out: 'absolute inset-x-0 top-0 [animation:glide-out_.4s_cubic-bezier(.45,.05,.15,1)_both] motion-reduce:opacity-0',
  'out-back': 'absolute inset-x-0 top-0 [animation:glide-out-back_.4s_cubic-bezier(.45,.05,.15,1)_both] motion-reduce:opacity-0',
}

function stepAt(trail) {
  let panel = rootPanel
  let title = ''
  for (const id of trail) {
    const row = panel.rows.find((r) => r.id === id)
    if (!row?.panel) break
    panel = row.panel
    title = row.label
  }
  return { panel, title }
}

function MenuPanel({ panel, title, phase, panelRef, copied, onSelect, onBack }) {
  const [cursor, setCursor] = useState({ index: 0, visible: false })
  const leaving = phase === 'out' || phase === 'out-back'

  return (
    <div className={cx('w-full', phaseClass[phase])} ref={panelRef} inert={leaving || undefined}>
      {title && (
        <>
          <div className="flex h-9 items-center gap-2 pr-2">
            <button
              type="button"
              data-row=""
              onClick={onBack}
              aria-label={`Back from ${title}`}
              className="grid size-7 flex-none cursor-pointer place-items-center rounded-md bg-transparent text-muted transition-colors duration-150 ease-soft hover:bg-raised hover:text-text"
            >
              <ArrowLeft size={14} />
            </button>
            <span className="min-w-0 flex-1 truncate text-[13px] text-text">{title}</span>
          </div>
          <div className="my-1 h-px bg-line" />
        </>
      )}
      <div className="relative" role="menu" onMouseLeave={() => setCursor((s) => ({ ...s, visible: false }))}>
        <span
          className={cx(
            'pointer-events-none absolute inset-x-0 top-0 h-9 rounded-md bg-raised transition-[transform,opacity] duration-300 ease-soft',
            cursor.visible ? 'opacity-100' : 'opacity-0',
          )}
          style={{ transform: `translateY(${cursor.index * ROW}px)` }}
          aria-hidden="true"
        />
        {panel.rows.map((row, index) => {
          const Icon = ICONS[row.icon]
          const external = row.href && !row.href.startsWith('mailto:')
          const done = copied === row.id
          const Tag = row.href ? 'a' : 'button'
          const props = row.href
            ? { href: row.href, ...(external ? { target: '_blank', rel: 'noreferrer' } : {}) }
            : { type: 'button' }
          return (
            <Tag
              key={row.id}
              {...props}
              role="menuitem"
              data-row=""
              aria-haspopup={row.panel ? 'menu' : undefined}
              onMouseEnter={() => setCursor({ index, visible: true })}
              onFocus={() => setCursor({ index, visible: true })}
              onClick={() => onSelect(row)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' && row.panel) { e.preventDefault(); onSelect(row) }
              }}
              className="group relative z-[1] flex h-9 w-full cursor-pointer items-center gap-2.5 rounded-md bg-transparent px-2.5 text-left text-[13px] text-text-2 transition-colors duration-150 ease-soft hover:text-text focus-visible:text-text focus-visible:[outline-offset:-2px]"
            >
              <span
                className={cx(
                  'grid size-4 flex-none place-items-center text-muted transition-[color,transform] duration-300 ease-soft group-active:scale-75 hot:text-accent-text motion-reduce:transition-none',
                  !done && ICON_MOTION[row.icon],
                )}
              >
                {done ? <Check size={16} className="animate-[pop_420ms_var(--ease)] text-accent-text" /> : <Icon size={16} />}
              </span>
              <span className="min-w-0 flex-1 truncate">{done ? 'Copied' : row.label}</span>
              {row.panel && <ChevronRight size={14} className="flex-none text-muted transition-transform duration-200 ease-soft group-hover:translate-x-0.5" />}
              {external && <ArrowUpRight size={14} className="flex-none text-muted opacity-0 transition-[opacity,translate] duration-200 ease-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-visible:opacity-100" />}
            </Tag>
          )
        })}
      </div>
    </div>
  )
}

export default function ContactMenu({ className }) {
  const [open, setOpen] = useState(false)
  const [nav, setNav] = useState({ trail: [], direction: 0 })
  const [leaving, setLeaving] = useState(null)
  const [height, setHeight] = useState()
  const [copied, setCopied] = useState(null)
  const rootRef = useRef(null)
  const activeRef = useRef(null)
  const triggerRef = useRef(null)
  const copyTimer = useRef(0)

  const step = stepAt(nav.trail)

  // Follow the height of the step on screen, so the surface resizes as panels change.
  useEffect(() => {
    const el = activeRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight))
    ro.observe(el)
    return () => ro.disconnect()
  }, [nav, open])

  useEffect(() => {
    if (!leaving) return
    const t = setTimeout(() => setLeaving(null), PANEL_MS)
    return () => clearTimeout(t)
  }, [leaving])

  // Back to the first step once the menu has closed.
  useEffect(() => {
    if (open) return
    const t = setTimeout(() => { setNav({ trail: [], direction: 0 }); setLeaving(null) }, CLOSE_MS)
    return () => clearTimeout(t)
  }, [open])

  useEffect(() => {
    if (!open) return
    const onDown = (e) => { if (!rootRef.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  useEffect(() => () => clearTimeout(copyTimer.current), [])

  // Move focus into the step that just arrived.
  useEffect(() => {
    if (nav.direction === 0) return
    activeRef.current?.querySelector('[data-row]')?.focus({ preventScroll: true })
  }, [nav])

  const enter = (id) => {
    setLeaving({ trail: nav.trail, direction: 1 })
    setNav({ trail: [...nav.trail, id], direction: 1 })
  }
  const back = () => {
    if (!nav.trail.length) return
    setLeaving({ trail: nav.trail, direction: -1 })
    setNav({ trail: nav.trail.slice(0, -1), direction: -1 })
  }
  const dismiss = () => {
    setOpen(false)
    triggerRef.current?.focus({ preventScroll: true })
  }

  const select = async (row) => {
    if (row.panel) { track('contact_email_opened'); return enter(row.id) }
    if (row.copy) {
      try { await navigator.clipboard.writeText(row.copy) } catch { /* clipboard blocked, still confirm */ }
      track('email_copied', { source: 'menu' })
      setCopied(row.id)
      clearTimeout(copyTimer.current)
      copyTimer.current = setTimeout(() => { setCopied(null); dismiss() }, 1100)
      return
    }
    setOpen(false) // links navigate on their own
  }

  const moveFocus = (delta) => {
    const rows = [...(activeRef.current?.querySelectorAll('[data-row]') ?? [])]
    if (!rows.length) return
    const i = rows.indexOf(document.activeElement)
    const next = i < 0 ? (delta > 0 ? 0 : rows.length - 1) : (i + delta + rows.length) % rows.length
    rows[next].focus({ preventScroll: true })
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!open) { setOpen(true); return }
      moveFocus(e.key === 'ArrowDown' ? 1 : -1)
      return
    }
    if (!open) return
    if (e.key === 'Escape') {
      e.preventDefault()
      if (nav.trail.length) back()
      else dismiss()
    } else if (e.key === 'ArrowLeft' && nav.trail.length) {
      e.preventDefault()
      back()
    }
  }

  return (
    <div className="relative" ref={rootRef} onKeyDown={onKeyDown}>
      <button
        type="button"
        ref={triggerRef}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => { if (open) dismiss(); else { track('contact_menu_opened'); setOpen(true) } }}
        className={className}
      >
        Get in touch
        <ChevronDown size={14} className={cx('text-muted transition-transform duration-300 ease-soft', open && 'rotate-180')} />
      </button>
      <div
        className={cx(
          'absolute top-[calc(100%+8px)] right-0 z-[70] w-[248px] origin-top-right rounded-xl border border-line-strong bg-card p-1.5 text-left shadow-[0_16px_34px_rgb(0_0_0/0.35)] light:shadow-[0_16px_34px_rgb(9_9_11/0.12)] motion-reduce:transition-none',
          open
            ? 'visible opacity-100 [filter:blur(0)] [transform:none] [transition:opacity_.22s_ease,transform_.36s_cubic-bezier(.32,.72,0,1),filter_.28s_ease,visibility_0s]'
            : 'invisible opacity-0 [filter:blur(5px)] [transform:translateY(-6px)_scale(.97)] [transition:opacity_.18s_ease,transform_.26s_cubic-bezier(.32,.72,0,1),filter_.22s_ease,visibility_0s_linear_.26s]',
        )}
      >
        <div className="relative overflow-hidden transition-[height] duration-[400ms] ease-[cubic-bezier(.45,.05,.15,1)] motion-reduce:transition-none" style={{ height }}>
          {leaving && (
            <MenuPanel
              key={leaving.trail.join('/') || 'root'}
              {...stepAt(leaving.trail)}
              phase={leaving.direction === 1 ? 'out' : 'out-back'}
              copied={copied}
              onSelect={select}
            />
          )}
          <MenuPanel
            key={nav.trail.join('/') || 'root'}
            {...step}
            phase={nav.direction === 0 ? 'idle' : nav.direction === 1 ? 'in' : 'in-back'}
            panelRef={activeRef}
            copied={copied}
            onSelect={select}
            onBack={back}
          />
        </div>
      </div>
    </div>
  )
}
