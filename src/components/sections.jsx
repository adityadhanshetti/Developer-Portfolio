import { useRef } from 'react'
import { activity, faq, log, origin, path, person, posts, projects, stack } from '../content'
import { usePalette, usePathProgress, useTheme } from '../hooks'
import { LEVEL, btn, chip, cx, display, eyebrow, h2, lead, linkU, mono, nudgeDown, nudgeUp, panel, prose, reveal, rise, small, title } from '../ui'
import { CopyEmail, LiveTime } from './chrome'
import { ArrowDown, ArrowUpRight, Briefcase, GitBranch, Layers, Plus, Terminal, Users } from './Icons'
import Prism from './reactbits/Prism'
import Row from './Row'
import { ThemeSwitchTrio } from './ThemeSwitch'

const STEP_ICONS = { terminal: Terminal, briefcase: Briefcase, users: Users, layers: Layers, branch: GitBranch }

const Chapter = ({ n, label }) => (
  <p className={eyebrow}>
    <b className="font-medium tabular-nums text-accent-text">{n}</b>
    <i className="h-px w-6 bg-line-strong" />
    {label}
  </p>
)
const stagger = (i) => ({ '--d': Math.min(i, 6) })
const step = (i) => ({ '--i': i })

/* A slow prism of light behind the hero. It takes its colours from the chosen palette, so picking a new
   palette recolours it live, and it switches to ink-on-paper rendering in the light theme. */
const PRISM_COLORS = {
  forest: ['#3ddc97', '#22d3ee', '#a7f3d0'],
  slate: ['#6e9bff', '#8b5cf6', '#38bdf8'],
  ember: ['#ffb48a', '#f97316', '#fde68a'],
  rose: ['#fb7185', '#f472b6', '#fdba74'],
  mono: ['#ffffff', '#9ca3af', '#e5e5e5'],
}

function HeroPrism() {
  const palette = usePalette()
  const light = useTheme() === 'light'
  return (
    <div
      className={cx(
        'pointer-events-none absolute inset-0 z-0 [mask-image:linear-gradient(to_bottom,#000_35%,transparent_92%)]',
        light ? 'opacity-45' : 'opacity-30',
      )}
      aria-hidden="true"
    >
      <Prism
        colors={PRISM_COLORS[palette]}
        lightMode={light}
        animationType="rotate"
        timeScale={0.25}
        glow={1}
        scale={3.4}
        offset={{ x: 0, y: -60 }}
        saturation={1.2}
        hoverStrength={1.2}
        resolution={0.4}
      />
    </div>
  )
}

/* 01 — Hello */
export function Hero() {
  const cell = 'flex min-w-0 flex-col gap-2 border-line px-5 py-4 max-md:border-t max-md:first:border-t-0 md:border-l md:first:border-l-0'
  const value = 'm-0 text-sm leading-5 text-text'
  return (
    <Row
      id="top"
      chapter
      variant="hero"
      className="overflow-hidden"
      lead={<HeroPrism />}
    >
      <div className={rise} style={step(0)}><Chapter n="01" label="Hello" /></div>
      <h1 className={cx(display, rise)} style={step(1)}>I design and build web products, start to finish</h1>
      <p className={cx(lead, rise)} style={step(2)}>
        This page is the short version of how I got here, what I have built and how I work. Read it top to bottom, or jump to any chapter.
      </p>
      <div className={cx('flex flex-wrap gap-3', rise)} style={step(3)}>
        <a className={btn('primary')} href="#story">Read the story<ArrowDown className={nudgeDown} /></a>
        <a className={btn('secondary')} href="#contact">Get in touch</a>
      </div>
      <div className={cx('grid grid-cols-1 md:grid-cols-3', panel, rise)} style={step(4)}>
        <div className={cell}><span className={mono}>Local time</span><p className={value}><LiveTime /></p></div>
        <div className={cell}><span className={mono}>Based in</span><p className={value}>{person.location}</p></div>
        <div className={cell}><span className={mono}>Now listening</span><p className={value}>{person.listening}</p></div>
      </div>
    </Row>
  )
}

/* 02 — Origin */
export function Story() {
  const ref = useRef(null)
  usePathProgress(ref)
  return (
    <>
      <Row id="story" chapter>
        <Chapter n="02" label="Origin" />
        <h2 className={cx(h2(), reveal)} data-reveal>{origin.title}</h2>
        <div data-reveal className={reveal} style={stagger(1)}>
          {origin.body.map((p, i) => <p key={p} className={cx(prose, i > 0 && 'mt-4')}>{p}</p>)}
        </div>
        <div className={cx('grid grid-cols-1 md:grid-cols-3', panel, reveal)} data-reveal style={stagger(2)}>
          {origin.principles.map((p) => (
            <div key={p.t} className="flex flex-col gap-2 border-line p-5 max-md:border-t max-md:first:border-t-0 md:border-l md:first:border-l-0">
              <p className={title}>{p.t}</p>
              <p className={small}>{p.d}</p>
            </div>
          ))}
        </div>
      </Row>
      <Row variant="tight" aria-label="The path so far">
        <p className={cx(eyebrow, reveal)} data-reveal><i className="h-px w-6 bg-line-strong" />The path so far</p>
        <div ref={ref} className="relative mt-2 flex flex-col [--pp:0]">
          {/* Track: dashed ahead of the line, solid accent behind it, and a short comet trail at the tip */}
          <div className="pointer-events-none absolute inset-y-3.5 left-3.5 w-px" aria-hidden="true">
            <i className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,var(--line-strong)_0_4px,transparent_4px_9px)]" />
            <i className="absolute inset-0 origin-top bg-accent [transform:scaleY(var(--pp))]" />
            <i className="absolute left-1/2 h-12 w-[3px] -translate-x-1/2 -translate-y-full rounded-full bg-[linear-gradient(to_bottom,transparent,var(--accent))] [top:calc(var(--pp)*100%)]" />
          </div>
          {path.map((s) => {
            const Icon = STEP_ICONS[s.icon]
            return (
              <div
                key={s.year}
                data-step
                className="group/step relative grid grid-cols-1 gap-1 pb-10 pl-12 last:pb-0 md:grid-cols-[84px_1fr] md:gap-4"
              >
                {/* Node: ring and icon light up and pop when the line arrives */}
                <span className="absolute -top-0.5 left-0 grid size-7 place-items-center rounded-full border border-line-strong bg-bg text-muted transition-[border-color,color,background-color] duration-300 ease-soft group-[.on]/step:animate-[pop_420ms_var(--ease)] group-[.on]/step:border-accent group-[.on]/step:bg-card group-[.on]/step:text-accent-text">
                  <Icon size={14} />
                </span>
                {/* Connector from the line to the card, drawn once reached */}
                <i className="absolute top-3 left-7 h-px w-4 origin-left bg-accent transition-transform duration-300 ease-soft [transition-delay:120ms] js:scale-x-0 js:group-[.on]/step:scale-x-100" aria-hidden="true" />
                <span className={cx(mono, 'pt-0.5 tabular-nums transition-colors duration-300 ease-soft group-[.on]/step:text-accent-text')}>{s.year}</span>
                <div className="transition-[opacity,translate] duration-500 ease-soft js:translate-x-1.5 js:opacity-40 js:group-[.on]/step:translate-x-0 js:group-[.on]/step:opacity-100">
                  <p className={title}>{s.title}</p>
                  <p className={cx(mono, 'mt-0.5')}>{s.place}</p>
                  <p className={cx(small, 'mt-2')}>{s.text}</p>
                </div>
              </div>
            )
          })}
        </div>
      </Row>
    </>
  )
}

/* Small product renders for each project, drawn in code */
const thumb = 'flex h-[132px] flex-col justify-center gap-2 overflow-hidden rounded-lg border border-line bg-bg p-3 font-mono text-[11px] leading-[14px] text-text-2 md:h-[116px]'
const bubble = 'm-0 max-w-[78%] rounded-[10px] px-2.5 py-1.5'

function Thumb({ id }) {
  if (id === 'great-ui') {
    return (
      <div className={thumb} aria-hidden="true">
        <span className="self-start rounded-md bg-accent px-2.5 py-1 font-medium text-on-accent">Button</span>
        <div className="flex items-center gap-2.5">
          <span className="relative h-4 w-7 rounded-full bg-accent after:absolute after:top-0.5 after:right-0.5 after:size-3 after:rounded-full after:bg-on-accent" />
          <span>Enabled</span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="relative h-1 flex-1 rounded-full bg-raised"><i className="absolute inset-y-0 right-[40%] left-0 rounded-full bg-text-2" /></span>
          <span>60</span>
        </div>
      </div>
    )
  }
  if (id === 'ping') {
    return (
      <div className={thumb} aria-hidden="true">
        <p className={cx(bubble, 'bg-raised text-text')}>Ready to ship?</p>
        <p className={cx(bubble, 'self-end bg-accent text-on-accent')}>Deploying now</p>
        <p className={cx(bubble, 'bg-raised text-text')}>Nice work</p>
      </div>
    )
  }
  return (
    <div className={thumb} aria-hidden="true">
      {[['brief.pdf', 100], ['design.fig', 64], ['demo.mp4', 28]].map(([f, w]) => (
        <div className="grid gap-1" key={f}>
          <span className="flex justify-between"><span>{f}</span><span>{w}%</span></span>
          <i className="relative block h-[3px] overflow-hidden rounded-full bg-raised"><b className="absolute inset-y-0 left-0 bg-accent" style={{ width: `${w}%` }} /></i>
        </div>
      ))}
    </div>
  )
}

/* 03 — Work */
export function Work() {
  return (
    <Row id="work" chapter>
      <Chapter n="03" label="Work" />
      <h2 className={cx(h2(), reveal)} data-reveal>Things I have built</h2>
      <div className="flex flex-col gap-4">
        {projects.map((p, i) => (
          <a
            key={p.id}
            href={p.href}
            data-reveal
            style={stagger(i)}
            className={cx('group/card grid grid-cols-1 items-center gap-5 rounded-2xl border border-line-strong bg-card p-3 transition-[background-color,border-color,opacity,translate] hover:bg-raised md:grid-cols-[176px_1fr_auto] md:pr-5', reveal)}
          >
            <Thumb id={p.id} />
            <div>
              <p className={title}>{p.title}</p>
              <p className={cx(small, 'mt-1')}>{p.text}</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">{p.tags.map((t) => <span className={chip} key={t}>{t}</span>)}</div>
            </div>
            <ArrowUpRight size={18} className="text-muted transition-[translate,color] duration-200 ease-soft group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 group-hover/card:text-accent-text max-md:hidden" />
          </a>
        ))}
      </div>
    </Row>
  )
}

/* 04 — Craft */
export function Craft() {
  return (
    <>
      <Row id="craft" chapter>
        <Chapter n="04" label="Craft" />
        <h2 className={cx(h2(), reveal)} data-reveal>The tools I reach for</h2>
        <div className={cx('grid grid-cols-1 md:grid-cols-2', panel, reveal)} data-reveal style={stagger(1)}>
          {stack.map((g) => (
            <div key={g.group} className="flex flex-col gap-3 border-line p-5 max-md:not-first:border-t md:nth-[n+3]:border-t md:even:border-l">
              <span className={mono}>{g.group}</span>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">{g.items.map((it) => <li key={it} className={chip}>{it}</li>)}</ul>
            </div>
          ))}
        </div>
      </Row>
      <Activity />
    </>
  )
}

// Deterministic placeholder data for the contribution graph (swap for real GitHub data later)
function makeCells() {
  let s = 11
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
  return Array.from({ length: 53 * 7 }, () => {
    const v = rnd()
    return v < 0.42 ? 0 : v < 0.66 ? 1 : v < 0.84 ? 2 : v < 0.95 ? 3 : 4
  })
}
const CELLS = makeCells()

function Activity() {
  return (
    <Row variant="tight" aria-label="Activity">
      <div className={cx('flex flex-wrap items-baseline justify-between gap-2', reveal)} data-reveal>
        <p className={title}>A year of commits, mostly after dark</p>
        <p className={cx(mono, 'tabular-nums')}>{activity.total} {activity.note}</p>
      </div>
      <div className="overflow-x-auto overflow-y-hidden">
        <div
          data-reveal
          role="img"
          aria-label="Contribution graph, placeholder data"
          className="group/g grid min-w-[560px] auto-cols-[minmax(0,1fr)] grid-flow-col grid-rows-[repeat(7,auto)] gap-[3px]"
        >
          {CELLS.map((l, i) => (
            <i
              key={i}
              style={{ '--c': Math.floor(i / 7) }}
              className={cx('aspect-square rounded-sm', LEVEL[l], 'transition-opacity duration-[360ms] ease-soft [transition-delay:calc(var(--c)*10ms)] js:opacity-0 js:group-[.in]/g:opacity-100')}
            />
          ))}
        </div>
      </div>
      <div className={cx(mono, 'flex items-center gap-1.5')} aria-hidden="true">
        Less{LEVEL.map((c, l) => <i key={l} className={cx('size-2.5 rounded-sm', c)} />)}More
      </div>
    </Row>
  )
}

/* 05 — Notes */
export function Notes() {
  return (
    <Row id="notes" chapter>
      <Chapter n="05" label="Notes" />
      <h2 className={cx(h2(), reveal)} data-reveal>What I am learning, in public</h2>
      <div className={cx('flex flex-col', reveal)} data-reveal style={stagger(1)}>
        {posts.map((p) => (
          <a key={p.title} href={p.href} className="group/post grid grid-cols-1 items-baseline gap-1 border-t border-line py-4 last:border-b md:grid-cols-[96px_1fr_auto] md:gap-4">
            <span className={cx(mono, 'tabular-nums')}>{p.date}</span>
            <span className="text-text transition-colors duration-150 ease-soft group-hover/post:text-accent-text">{p.title}</span>
            <span className={chip}>{p.tag}</span>
          </a>
        ))}
      </div>
      <div className={cx('flex flex-col gap-3 p-5', panel, reveal)} data-reveal style={stagger(2)}>
        <div className="flex items-baseline justify-between gap-3">
          <p className={title}>Learning log · {log.title}</p>
          <span className={cx(mono, 'tabular-nums')}>{log.date}</span>
        </div>
        <ul className="m-0 grid list-none gap-2 p-0">
          {log.items.map((i) => (
            <li key={i} className="relative pl-4 text-sm leading-[22px] text-text-2 before:absolute before:top-2.5 before:left-0 before:h-px before:w-1.5 before:bg-muted">{i}</li>
          ))}
        </ul>
      </div>
    </Row>
  )
}

/* 06 — Questions */
export function Faq() {
  return (
    <Row id="faq" chapter>
      <Chapter n="06" label="Questions" />
      <h2 className={cx(h2(), reveal)} data-reveal>Questions people ask</h2>
      <div className={cx('flex flex-col', reveal)} data-reveal style={stagger(1)}>
        {faq.map((f, i) => (
          <details key={f.q} open={i === 0} className="group/d border-t border-line last:border-b">
            <summary className="group/s flex cursor-pointer list-none items-center justify-between gap-4 py-[18px] text-[15.5px] font-medium text-text [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus className="flex-none text-muted transition-[rotate,color] duration-200 ease-soft group-hover/s:text-text group-open/d:rotate-45 group-open/d:text-accent-text" />
            </summary>
            <p className="m-0 max-w-xl animate-[fade_300ms_var(--ease)_both] pb-5 text-[15px] leading-6 text-text-2">{f.a}</p>
          </details>
        ))}
      </div>
    </Row>
  )
}

/* 07 — Say hello */
export function Contact() {
  return (
    <Row id="contact" chapter variant="cta">
      <Chapter n="07" label="Say hello" />
      <h2 className={cx(h2('text-[clamp(34px,5.4vw,48px)]'), reveal)} data-reveal>If this sounds like someone you would like on your team, say hello</h2>
      <p className={cx(lead, reveal)} data-reveal style={stagger(1)}>Tell me what you are building and where you could use a hand. I read every message.</p>
      <div className={cx('flex flex-wrap items-center gap-3', reveal)} data-reveal style={stagger(2)}>
        <a className={btn('primary')} href={`mailto:${person.email}`}>Send an email<ArrowUpRight className={nudgeUp} /></a>
        <CopyEmail />
        <a className={cx(linkU, 'ml-2 text-text-2 hover:text-text')} href={person.booking}>Book a call</a>
      </div>
      <div className={cx('mt-4 flex flex-col gap-3 border-t border-line pt-6', reveal)} data-reveal style={stagger(3)}>
        <p className={mono}>Pick how the theme switches</p>
        <ThemeSwitchTrio />
      </div>
    </Row>
  )
}
