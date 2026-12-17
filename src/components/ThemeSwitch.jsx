import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { applyTheme, circleFrom, nextOf, readTheme, reducedMotion, subscribe, switchTheme, wipes } from '../theme'
import { cx } from '../ui'
import { Flame, Moon, Sun } from './Icons'

const flicker = [
  { transform: 'scale(1, 1)' },
  { transform: 'scale(.86, 1.12)' },
  { transform: 'scale(1.06, .92)' },
  { transform: 'scale(1, 1)' },
]

const CIRCLE_EASE = 'cubic-bezier(.4, 0, .2, 1)'
const LAND_EASE = 'cubic-bezier(.65, 0, .35, 1)'

function MatchShape({ flameRef, lit }) {
  return (
    <>
      <rect x="-1.4" y="-24" width="2.8" height="24" rx="1.2" fill="#e8c38f" />
      <ellipse cx="0" cy="-26" rx="3" ry="3.8" fill="#b91c1c" />
      <g
        ref={flameRef}
        data-lit={lit || undefined}
        className="[transform-box:fill-box] [transform-origin:50%_100%] [transform:scale(0)] data-[lit]:[transform:scale(1)]"
      >
        <ellipse cx="0" cy="-34" rx="4.5" ry="7.5" fill="#f97316" />
        <ellipse cx="0" cy="-32.5" rx="2.3" ry="4.2" fill="#fde047" />
      </g>
    </>
  )
}

/** A stick figure pops up, lights a match, and throws it at the button. */
function MatchScene({ target, onLand }) {
  const figureRef = useRef(null)
  const armRef = useRef(null)
  const handMatchRef = useRef(null)
  const handFlameRef = useRef(null)
  const flyingRef = useRef(null)
  const flyingFlameRef = useRef(null)
  const onLandRef = useRef(onLand)

  useEffect(() => { onLandRef.current = onLand })

  useEffect(() => {
    const figure = figureRef.current
    const arm = armRef.current
    const handMatch = handMatchRef.current
    const handFlame = handFlameRef.current
    const flying = flyingRef.current
    const flyingFlame = flyingFlameRef.current
    if (!figure || !arm || !handMatch || !handFlame || !flying || !flyingFlame) return

    const running = []
    const play = (el, keyframes, options) => {
      const a = el.animate(keyframes, options)
      running.push(a)
      return a.finished
    }

    const run = async () => {
      // Pops up from the bottom edge, waist deep, and wobbles to a stop.
      await play(figure, [
        { transform: 'translateY(105%) rotate(0deg)', easing: 'cubic-bezier(.3, 0, .2, 1)' },
        { transform: 'translateY(-3%) rotate(-5deg)', offset: 0.55, easing: 'ease-in-out' },
        { transform: 'translateY(1.5%) rotate(3deg)', offset: 0.8, easing: 'ease-in-out' },
        { transform: 'translateY(0) rotate(0deg)' },
      ], { duration: 620, fill: 'forwards' })

      // A flick of the wrist strikes the match.
      await play(arm, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(18deg)' }, { transform: 'rotate(-6deg)' }, { transform: 'rotate(0deg)' }], { duration: 260, easing: 'ease-in-out' })
      await play(handFlame, [{ transform: 'scale(0)' }, { transform: 'scale(1.3)', offset: 0.6 }, { transform: 'scale(1)' }], { duration: 240, easing: 'ease-out', fill: 'forwards' })
      play(handFlame, flicker, { duration: 260, iterations: Infinity })

      // Wind up behind the head, then throw overhand.
      await play(arm, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-70deg)' }], { duration: 280, delay: 160, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'forwards' })
      play(figure, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(6deg)' }, { transform: 'rotate(0deg)' }], { duration: 380, easing: 'ease-out', composite: 'add' })
      await play(arm, [{ transform: 'rotate(-70deg)' }, { transform: 'rotate(55deg)' }], { duration: 150, easing: 'cubic-bezier(.5, 0, .9, .6)', fill: 'forwards' })

      // The match leaves the hand and arcs onto the button.
      const hand = handMatch.getBoundingClientRect()
      const end = target.getBoundingClientRect()
      const sx = hand.left + hand.width / 2
      const sy = hand.top + hand.height / 2
      const ex = end.left + end.width / 2
      const ey = end.top + end.height / 2
      const distance = Math.hypot(ex - sx, ey - sy)
      // Thrown upward, the arc has to peak above the button so the match comes down onto it.
      const arc = Math.max(Math.min(140, Math.max(60, distance * 0.25)), (sy - ey) * 0.4)
      const steps = 24
      const path = Array.from({ length: steps + 1 }, (_, i) => {
        const t = i / steps
        const x = sx + (ex - sx) * t
        const y = sy + (ey - sy) * t - arc * 4 * t * (1 - t)
        return { transform: `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${90 + 720 * t}deg)`, opacity: 1 }
      })

      handMatch.style.opacity = '0'
      play(flyingFlame, flicker, { duration: 260, iterations: Infinity })
      const flight = flying.animate(path, { duration: Math.min(900, Math.max(650, distance * 0.9)), fill: 'forwards' })
      running.push(flight)

      // He hops and drops back down while the match is still in the air.
      play(figure, [
        { transform: 'translateY(0)', easing: 'ease-out' },
        { transform: 'translateY(-8px)', offset: 0.3, easing: 'cubic-bezier(.5, 0, .75, 0)' },
        { transform: 'translateY(105%)' },
      ], { duration: 420, delay: 200, fill: 'forwards' })

      await flight.finished
      // Removed before the old snapshot is captured, so the match is not frozen into it.
      flight.cancel()
      onLandRef.current(target)
    }

    run().catch(() => {})
    return () => { for (const a of running) a.cancel() }
  }, [target])

  return createPortal(
    <>
      <div
        ref={figureRef}
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-[clamp(16px,6vw,72px)] z-[1000] h-[188px] w-[120px] text-text [transform:translateY(105%)] [transform-origin:50%_100%]"
      >
        <svg className="block size-full overflow-visible" viewBox="0 0 96 150" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="48" y1="190" x2="48" y2="98" />
          <line x1="48" y1="98" x2="48" y2="87" />
          <circle cx="48" cy="74" r="13" />
          <circle cx="43" cy="70" r="1.6" fill="currentColor" stroke="none" />
          <circle cx="53" cy="70" r="1.6" fill="currentColor" stroke="none" />
          <path d="M43.5 79 Q48 82.5 52.5 79" strokeWidth="2.2" />
          <polyline points="48,98 30,112 22,134" />
          <g ref={armRef} className="[transform-box:view-box] [transform-origin:48px_98px]">
            <polyline points="48,98 66,84 72,60" />
            <g ref={handMatchRef} transform="translate(72 60) rotate(20)" stroke="none">
              <MatchShape flameRef={handFlameRef} />
            </g>
          </g>
        </svg>
      </div>
      <div ref={flyingRef} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-[1000] h-[48px] w-[16px] opacity-0">
        <svg className="block size-full overflow-visible" viewBox="-8 -44 16 48">
          <MatchShape flameRef={flyingFlameRef} lit />
        </svg>
      </div>
    </>,
    document.body,
  )
}

/** Sun and moon swap by rotating and scaling. The parent needs the `group` class and a data-next attribute. */
function ThemeIcon() {
  const swap = 'col-start-1 row-start-1 transition-[opacity,transform] duration-[450ms] ease-soft motion-reduce:transition-none'
  return (
    <span className="grid size-4">
      <Sun className={cx(swap, 'group-data-[next=dark]:opacity-0 group-data-[next=dark]:[transform:rotate(-90deg)_scale(.5)]')} />
      <Moon className={cx(swap, 'group-data-[next=light]:opacity-0 group-data-[next=light]:[transform:rotate(90deg)_scale(.5)]')} />
    </span>
  )
}

/** Throws the match, waits for it to land, then wipes the page into the other theme from the button. */
function useMatchThrow() {
  const [target, setTarget] = useState(null)
  const throwAt = (button) => {
    if (target) return
    if (reducedMotion()) {
      applyTheme(nextOf(readTheme()))
      return
    }
    setTarget(button)
  }
  const land = (button) => {
    switchTheme(nextOf(readTheme()), circleFrom(button), 650, LAND_EASE)
    setTarget(null)
  }
  return { scene: target && <MatchScene target={target} onLand={land} />, throwAt }
}

/** The dock's theme button: one click, one match. */
export function MatchToggle({ className }) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => 'dark')
  const next = nextOf(theme)
  const { scene, throwAt } = useMatchThrow()
  return (
    <>
      <button
        type="button"
        data-next={next}
        aria-label={`Switch to ${next} theme`}
        className={cx('group', className)}
        onClick={(e) => throwAt(e.currentTarget)}
      >
        <ThemeIcon />
      </button>
      {scene}
    </>
  )
}

const pill =
  'group inline-flex h-9 cursor-pointer items-center gap-[7px] whitespace-nowrap rounded-full border border-line-strong bg-card py-0 pr-3.5 pl-[11px] text-[13px] font-medium leading-none text-text transition-[background-color,scale] duration-200 ease-soft hover:bg-raised active:scale-[0.96] motion-reduce:transition-none'

/** Three ways to switch: a diagonal wipe, a circle from the button, and the match throw. */
export function ThemeSwitchTrio() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => 'dark')
  const next = nextOf(theme)
  const { scene, throwAt } = useMatchThrow()
  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" data-next={next} aria-label={`Wipe to ${next} theme`} className={pill} onClick={() => switchTheme(next, wipes[next], 700, CIRCLE_EASE)}>
        <ThemeIcon />Wipe
      </button>
      <button type="button" data-next={next} aria-label={`Circle to ${next} theme`} className={pill} onClick={(e) => switchTheme(next, circleFrom(e.currentTarget), 650, CIRCLE_EASE)}>
        <ThemeIcon />Circle
      </button>
      <button type="button" data-next={next} aria-label={`Creative switch to ${next} theme`} className={pill} onClick={(e) => throwAt(e.currentTarget)}>
        <span className="grid size-4"><Flame className="transition-colors duration-200 ease-soft group-hover:text-[#f97316] motion-reduce:transition-none" /></span>Creative
      </button>
      {scene}
    </div>
  )
}
