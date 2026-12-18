import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'
import { PALETTES, applyPalette, readPalette, reducedMotion, subscribe } from '../theme'
import { cx } from '../ui'
import { Check } from './Icons'

/* Colour picker for the dock. The trigger shows the current accent; the popover lists the named palettes.
   Switching cross-fades the whole page with a view transition when the browser supports it. */

// Accent of each palette in dark and light, for the preview dots (the live page uses the CSS tokens).
const SWATCH = {
  forest: ['#3ddc97', '#047857'],
  slate: ['#6e9bff', '#2563eb'],
  ember: ['#ffb48a', '#c2501b'],
  rose: ['#fb7185', '#be123c'],
  mono: ['#ffffff', '#000000'],
}

export default function PaletteMenu({ className }) {
  const palette = useSyncExternalStore(subscribe, readPalette, () => 'forest')
  const dark = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme !== 'light',
    () => true,
  )
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const listRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e) => { if (!rootRef.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  // Land on the current palette when the list opens, so arrow keys start from where you are.
  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => listRef.current?.querySelector('[aria-checked=true]')?.focus({ preventScroll: true }), 30)
    return () => clearTimeout(t)
  }, [open])

  const close = () => {
    setOpen(false)
    triggerRef.current?.focus({ preventScroll: true })
  }

  const choose = (id) => {
    if (id !== palette) {
      if (typeof document.startViewTransition === 'function' && !reducedMotion()) {
        const t = document.startViewTransition(() => flushSync(() => applyPalette(id)))
        // A transition skipped by a quicker second pick is normal, not an error.
        t.ready.catch(() => {})
        t.finished.catch(() => {})
        t.updateCallbackDone.catch(() => {})
      } else {
        applyPalette(id)
      }
    }
    close()
  }

  const move = (delta) => {
    const items = [...(listRef.current?.querySelectorAll('[role=menuitemradio]') ?? [])]
    if (!items.length) return
    const i = items.indexOf(document.activeElement)
    items[(i + delta + items.length) % items.length].focus({ preventScroll: true })
  }

  const onKeyDown = (e) => {
    if (e.key === 'Escape' && open) { e.preventDefault(); close() }
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!open) setOpen(true)
      else move(e.key === 'ArrowDown' ? 1 : -1)
    }
  }

  return (
    <div className="relative" ref={rootRef} onKeyDown={onKeyDown}>
      <button
        type="button"
        ref={triggerRef}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Colour palette, ${palette}`}
        onClick={() => (open ? close() : setOpen(true))}
        className={className}
      >
        <span className="size-3.5 rounded-full bg-accent ring-1 ring-line-strong ring-offset-2 ring-offset-card transition-transform duration-200 ease-soft group-hover/pal:scale-110" />
      </button>
      <div
        ref={listRef}
        role="menu"
        aria-label="Colour palette"
        className={cx(
          'absolute right-0 bottom-[calc(100%+12px)] z-[70] w-44 origin-bottom-right rounded-xl border border-line-strong bg-card p-1.5 shadow-[0_16px_34px_rgb(0_0_0/0.35)] light:shadow-[0_16px_34px_rgb(9_9_11/0.12)] motion-reduce:transition-none',
          open
            ? 'visible opacity-100 [filter:blur(0)] [transform:none] [transition:opacity_.22s_ease,transform_.36s_cubic-bezier(.32,.72,0,1),filter_.28s_ease,visibility_0s]'
            : 'invisible opacity-0 [filter:blur(5px)] [transform:translateY(6px)_scale(.97)] [transition:opacity_.18s_ease,transform_.26s_cubic-bezier(.32,.72,0,1),filter_.22s_ease,visibility_0s_linear_.26s]',
        )}
      >
        <p className="m-0 px-2.5 pt-1 pb-1.5 font-mono text-xs leading-4 text-muted">Colour</p>
        {PALETTES.map((p) => {
          const on = p.id === palette
          return (
            <button
              key={p.id}
              type="button"
              role="menuitemradio"
              aria-checked={on}
              tabIndex={open ? 0 : -1}
              onClick={() => choose(p.id)}
              className="group/opt flex h-9 w-full cursor-pointer items-center gap-2.5 rounded-md bg-transparent px-2.5 text-left text-[13px] text-text-2 transition-[background-color,color,scale] duration-150 ease-soft hover:bg-raised hover:text-text focus-visible:bg-raised focus-visible:text-text focus-visible:[outline-offset:-2px] active:scale-[0.98]"
            >
              <span
                className="size-3.5 flex-none rounded-full ring-1 ring-line-strong transition-transform duration-200 ease-soft group-hover/opt:scale-110"
                style={{ background: SWATCH[p.id][dark ? 0 : 1] }}
                aria-hidden="true"
              />
              <span className="flex-1">{p.label}</span>
              {on && <Check size={14} className="animate-[pop_420ms_var(--ease)] text-accent-text" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}
