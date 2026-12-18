import { useRef } from 'react'
import { experience, faq, origin, path, person, projects, stack } from '../content'
import { usePalette, usePathProgress, useTheme } from '../hooks'
import { btn, chip, cx, display, eyebrow, h2, lead, linkU, mono, nudgeUp, panel, prose, reveal, rise, small, title } from '../ui'
import Annot from './Annot'
import { CopyEmail } from './chrome'
import GithubGraph from './GithubGraph'
import { ArrowUpRight, Briefcase, GitBranch, Layers, Plus, Shield, Terminal, Users } from './Icons'
import Prism from './reactbits/Prism'
import Row from './Row'
import { ThemeSwitchTrio } from './ThemeSwitch'

const STEP_ICONS = { terminal: Terminal, briefcase: Briefcase, users: Users, layers: Layers, branch: GitBranch, shield: Shield }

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
  return (
    <Row id="top" chapter variant="hero" className="overflow-hidden" lead={<HeroPrism />}>
      <div className={rise} style={step(0)}><Chapter n="01" label="Hello" /></div>
      <div className={rise} style={step(1)}>
        <Annot>font-serif text-7xl tracking-tighter text-balance</Annot>
        <h1 className={display}>I build secure backends and AI systems that hold up in production</h1>
      </div>
      <div className={rise} style={step(2)}>
        <Annot>text-lg text-text-2 max-w-xl</Annot>
        <p className={lead}>
          I am Aditya, a backend and AI engineer. This page walks through how I got here, where I have worked and what I have built, in that order.
        </p>
      </div>
      <div className={cx(panel, 'px-4 py-5', rise)} style={step(3)}>
        <GithubGraph />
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
            <div key={p.t} className="flex flex-col gap-2 border-line-strong p-5 max-md:border-t max-md:first:border-t-0 md:border-l md:first:border-l-0">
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

/* 03 — Experience */
export function Experience() {
  return (
    <Row id="experience" chapter>
      <Chapter n="03" label="Experience" />
      <h2 className={cx(h2(), reveal)} data-reveal>Where I have worked</h2>
      <div className="flex flex-col gap-8">
        {experience.map((e, i) => (
          <article key={e.company} data-reveal style={stagger(i)} className={reveal}>
            <div className={panel}>
              <header className="flex flex-col gap-1 p-5 md:flex-row md:items-baseline md:justify-between md:gap-4">
                <div>
                  <p className={title}>{e.role}</p>
                  <p className={cx(small, 'mt-0.5')}>{e.company}</p>
                </div>
                <p className={cx(mono, 'tabular-nums')}>{e.period}</p>
              </header>
              <div className="flex flex-col gap-4 border-t border-line-strong p-5">
                <p className={mono}>{e.meta}</p>
                <ul className="m-0 grid list-none gap-2.5 p-0">
                  {e.points.map((pt) => (
                    <li key={pt} className="relative pl-4 text-sm leading-[22px] text-text-2 before:absolute before:top-2.5 before:left-0 before:h-px before:w-2 before:bg-muted">{pt}</li>
                  ))}
                </ul>
              </div>
              {e.stats.length > 0 && (
                <div className="flex flex-wrap gap-1.5 border-t border-line-strong px-5 py-3.5">
                  {e.stats.map((s) => <span key={s} className={chip}>{s}</span>)}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </Row>
  )
}

/* Small product renders for each project, drawn in code */
const thumb = 'flex h-[132px] min-w-0 flex-col justify-center gap-2 overflow-hidden rounded-lg border border-line bg-bg p-3 font-mono text-[11px] leading-[14px] text-text-2 md:h-full md:min-h-[116px]'
const bubble = 'm-0 max-w-[82%] rounded-[10px] px-2.5 py-1.5'

function Thumb({ id }) {
  if (id === 'nosave') {
    return (
      <div className={thumb} aria-hidden="true">
        <p className={cx(bubble, 'bg-raised text-text')}>What does the policy say about refunds?</p>
        <div className="grid gap-1">
          {['92%', '78%', '54%'].map((w) => <i key={w} className="block h-1 rounded-full bg-raised" style={{ width: w }} />)}
        </div>
        <div className="flex gap-1.5">
          <span className="whitespace-nowrap rounded border border-line px-1.5 py-0.5 text-accent-text">[1] policy.pdf</span>
          <span className="whitespace-nowrap rounded border border-line px-1.5 py-0.5">[2] faq.md</span>
        </div>
      </div>
    )
  }
  if (id === 'campusconnect') {
    return (
      <div className={thumb} aria-hidden="true">
        <div className="flex items-center gap-2">
          <span className="grid size-5 flex-none place-items-center rounded-full bg-raised text-[9px] text-text">AK</span>
          <span className="truncate">React + Spring</span>
        </div>
        <p className={cx(bubble, 'bg-accent text-on-accent')}>Want to team up?</p>
        <p className={cx(bubble, 'self-end bg-raised text-text')}>Yes, open a workspace</p>
      </div>
    )
  }
  return (
    <div className={thumb} aria-hidden="true">
      <p className="m-0 rounded-md bg-raised p-2 text-text">Explain {'{{topic}}'} simply</p>
      <div className="flex items-center gap-2">
        <span className="rounded border border-line px-1.5 py-0.5 text-accent-text">v3</span>
        <span>1 variable</span>
      </div>
    </div>
  )
}

/* 04 — Projects */
export function Work() {
  return (
    <Row id="work" chapter>
      <Chapter n="04" label="Projects" />
      <div className={reveal} data-reveal>
        <Annot>font-serif text-4xl tracking-tight</Annot>
        <h2 className={h2()}>Things I have built</h2>
      </div>
      <div className="flex flex-col gap-4">
        {projects.map((p, i) => (
          <a
            key={p.id}
            href={p.href}
            data-reveal
            style={stagger(i)}
            className={cx('group/card grid grid-cols-1 gap-5 overflow-hidden rounded-2xl border border-line-strong bg-card p-3 transition-[border-color,opacity,translate] hover:border-[color-mix(in_oklab,var(--accent)_40%,var(--line-strong))] md:grid-cols-[212px_1fr_auto] md:pr-5', reveal)}
          >
            <Thumb id={p.id} />
            <div className="py-1">
              <p className={title}>{p.title}</p>
              <p className={cx(small, 'mt-1')}>{p.text}</p>
              <ul className="m-0 mt-3 grid list-none gap-1.5 p-0">
                {p.points.map((pt) => (
                  <li key={pt} className="relative pl-4 text-[13px] leading-5 text-text-2 before:absolute before:top-2.5 before:left-0 before:h-px before:w-2 before:bg-muted">{pt}</li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap gap-1.5">{p.tags.map((t) => <span className={chip} key={t}>{t}</span>)}</div>
            </div>
            <ArrowUpRight size={18} className="text-muted transition-[translate,color] duration-200 ease-soft group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 group-hover/card:text-accent-text max-md:hidden" />
          </a>
        ))}
      </div>
    </Row>
  )
}

/* 05 — Craft */
export function Craft() {
  return (
    <Row id="craft" chapter>
      <Chapter n="05" label="Craft" />
      <h2 className={cx(h2(), reveal)} data-reveal>The tools I reach for</h2>
      <div className={cx('grid grid-cols-1 md:grid-cols-2', panel, reveal)} data-reveal style={stagger(1)}>
        {stack.map((g) => (
          <div key={g.group} className="flex flex-col gap-3 border-line-strong p-5 max-md:not-first:border-t md:nth-[n+3]:border-t md:even:border-l">
            <span className={mono}>{g.group}</span>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">{g.items.map((it) => <li key={it} className={chip}>{it}</li>)}</ul>
          </div>
        ))}
      </div>
    </Row>
  )
}

/* 06 — Questions */
export function Faq() {
  return (
    <Row id="faq" chapter>
      <Chapter n="06" label="Questions" />
      <h2 className={cx(h2(), reveal)} data-reveal>Questions, answered</h2>
      <div className={cx('flex flex-col', reveal)} data-reveal style={stagger(1)}>
        {faq.map((f, i) => (
          <details key={f.q} open={i === 0} className="group/d border-t border-line-strong last:border-b">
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
      <h2 className={cx(h2('text-[clamp(34px,5.4vw,48px)]'), reveal)} data-reveal>Building something that needs a serious backend or an AI feature? Let us talk</h2>
      <p className={cx(lead, reveal)} data-reveal style={stagger(1)}>Send a short note about the problem, the stack and the timeline. I read every message and reply by email.</p>
      <div className={cx('flex flex-wrap items-center gap-3', reveal)} data-reveal style={stagger(2)}>
        <a className={btn('primary')} href={`mailto:${person.email}`}>Send an email<ArrowUpRight className={nudgeUp} /></a>
        <CopyEmail />
        <a className={cx(linkU, 'ml-2 text-text-2 hover:text-text')} href={person.booking}>Book a call</a>
      </div>
      <div className={cx('mt-4 flex flex-col gap-3 border-t border-line-strong pt-6', reveal)} data-reveal style={stagger(3)}>
        <p className={mono}>Pick how the theme switches</p>
        <ThemeSwitchTrio />
      </div>
    </Row>
  )
}
