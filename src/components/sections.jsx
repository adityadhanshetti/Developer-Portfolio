import { experience, origin, path, person, projects, stack } from '../content'
import { usePalette, useTheme } from '../hooks'
import { btn, chip, cx, display, eyebrow, h2, lead, mono, nudgeRight, nudgeUp, panel, prose, reveal, rise, small, title } from '../ui'
import Annot from './Annot'
import Link from './Link'
import ProjectCard from './ProjectCard'
import { CopyEmail } from './chrome'
import GithubGraph from './GithubGraph'
import { ArrowRight, ArrowUpRight } from './Icons'
import Prism from './reactbits/Prism'
import Row from './Row'
import VisitCount from './VisitCount'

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
      <div className={rise} style={step(0)}>
        <Annot>font-serif text-7xl tracking-tighter text-balance</Annot>
        <h1 className={display}>I build secure backends and AI systems that hold up in production</h1>
      </div>
      <div className={rise} style={step(1)}>
        <Annot>text-lg text-text-2 max-w-xl</Annot>
        <p className={lead}>
          I am Aditya, a backend and AI engineer. This page walks through how I got here, where I have worked and what I have built, in that order.
        </p>
      </div>
      <div className={cx(panel, 'px-4 py-5', rise)} style={step(2)}>
        <GithubGraph />
      </div>
    </Row>
  )
}

/* 02 — Origin */
export function Story() {
  return (
    <>
      <Row id="story" chapter>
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
        <ol className="m-0 mt-1 list-none p-0">
          {path.map((s, i) => (
            <li
              key={s.year}
              data-reveal
              style={stagger(i)}
              className={cx('group/row grid grid-cols-1 gap-1 border-t border-line py-5 last:border-b md:grid-cols-[112px_1fr] md:gap-6', reveal)}
            >
              <span className={cx(mono, 'tabular-nums transition-colors duration-200 ease-soft group-hover/row:text-text', i === path.length - 1 && 'text-accent-text')}>{s.year}</span>
              <div>
                <p className={title}>{s.title}</p>
                <p className={cx(mono, 'mt-0.5')}>{s.place}</p>
                <p className={cx(small, 'mt-2 max-w-[34rem]')}>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Row>
    </>
  )
}

/* 03 — Experience */
export function Experience() {
  return (
    <Row id="experience" chapter>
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

/* 04 — Projects: the first three, as plain text cards. The rest, with images, live on /projects. */
const FEATURED = 3

export function Work() {
  return (
    <Row id="work" chapter>
      <div className={reveal} data-reveal>
        <Annot>font-serif text-4xl tracking-tight</Annot>
        <h2 className={h2()}>Things I have built</h2>
      </div>
      <div className="flex flex-col gap-4">
        {projects.slice(0, FEATURED).map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
      </div>
      <div className={reveal} data-reveal>
        <Link href="/projects" className={btn('secondary')}>
          All projects
          <ArrowRight className={nudgeRight} />
        </Link>
      </div>
    </Row>
  )
}

/* 05 — Craft */
export function Craft() {
  return (
    <Row id="craft" chapter>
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

/* 06 — Say hello */
export function Contact() {
  return (
    <Row id="contact" chapter variant="cta">
      <h2 className={cx(h2('text-[clamp(34px,5.4vw,48px)]'), reveal)} data-reveal>Building something that needs a serious backend or an AI feature? Let us talk</h2>
      <p className={cx(lead, reveal)} data-reveal style={stagger(1)}>Send a short note about the problem, the stack and the timeline. I read every message and reply by email.</p>
      <div className={cx('flex flex-wrap items-center gap-3', reveal)} data-reveal style={stagger(2)}>
        <a className={btn('primary')} href={`mailto:${person.email}`}>Send an email<ArrowUpRight className={nudgeUp} /></a>
        <CopyEmail />
      </div>
      <div className={cx('mt-4 border-t border-line-strong pt-5', reveal)} data-reveal style={stagger(3)}>
        <VisitCount />
      </div>
    </Row>
  )
}
