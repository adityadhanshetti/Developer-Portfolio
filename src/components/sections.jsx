import { useRef } from 'react'
import { activity, faq, log, origin, path, person, posts, projects, stack } from '../content'
import { usePathProgress } from '../hooks'
import { CopyEmail, LiveTime } from './chrome'
import { ArrowDown, ArrowUpRight, Plus } from './Icons'

const Chapter = ({ n, label }) => (
  <p className="eyebrow"><b className="num">{n}</b><i />{label}</p>
)
const stagger = (i) => ({ '--d': Math.min(i, 6) })

/* 01 — Hello */
export function Hero() {
  return (
    <section id="top" data-chapter="top" className="row row-hero">
      <div className="hero-leak" aria-hidden="true" />
      <div className="col">
        <div className="enter" style={{ '--i': 0 }}><Chapter n="01" label="Hello" /></div>
        <h1 className="display enter" style={{ '--i': 1 }}>I design and build web products, start to finish</h1>
        <p className="lead enter" style={{ '--i': 2 }}>
          This page is the short version of how I got here, what I have built and how I work. Read it top to bottom, or jump to any chapter.
        </p>
        <div className="flex flex-wrap gap-3 enter" style={{ '--i': 3 }}>
          <a className="btn btn-primary" href="#story">Read the story<ArrowDown className="nudge-down" /></a>
          <a className="btn btn-secondary" href="#contact">Get in touch</a>
        </div>
        <div className="now enter" style={{ '--i': 4 }}>
          <div><span className="mono">Local time</span><p><LiveTime /></p></div>
          <div><span className="mono">Based in</span><p>{person.location}</p></div>
          <div><span className="mono">Now listening</span><p>{person.listening}</p></div>
        </div>
      </div>
    </section>
  )
}

/* 02 — Origin */
export function Story() {
  const ref = useRef(null)
  usePathProgress(ref)
  return (
    <>
      <section id="story" data-chapter="story" className="row">
        <div className="col">
          <Chapter n="02" label="Origin" />
          <h2 className="h2" data-reveal>{origin.title}</h2>
          <div className="prose" data-reveal style={stagger(1)}>
            {origin.body.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="principles" data-reveal style={stagger(2)}>
            {origin.principles.map((p) => (
              <div key={p.t}>
                <p className="title">{p.t}</p>
                <p className="small">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="row row-tight" aria-label="The path so far">
        <div className="col">
          <p className="eyebrow" data-reveal><i />The path so far</p>
          <div className="path" ref={ref}>
            <span className="path-fill" aria-hidden="true" />
            {path.map((s) => (
              <div className="step" key={s.year}>
                <span className="mono num">{s.year}</span>
                <div>
                  <p className="title">{s.title}</p>
                  <p className="mono" style={{ marginTop: 2 }}>{s.place}</p>
                  <p className="small" style={{ marginTop: 8 }}>{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

/* Small product renders for each project, drawn in code */
function Thumb({ id }) {
  if (id === 'great-ui') {
    return (
      <div className="thumb" aria-hidden="true">
        <span className="m-btn">Button</span>
        <div className="m-row"><span className="m-toggle" /><span>Enabled</span></div>
        <div className="m-row"><span className="m-bar"><i /></span><span>60</span></div>
      </div>
    )
  }
  if (id === 'ping') {
    return (
      <div className="thumb" aria-hidden="true">
        <p className="b">Ready to ship?</p>
        <p className="b r">Deploying now</p>
        <p className="b">Nice work</p>
      </div>
    )
  }
  return (
    <div className="thumb" aria-hidden="true">
      {[['brief.pdf', '100%'], ['design.fig', '64%'], ['demo.mp4', '28%']].map(([f, w]) => (
        <div className="f" key={f}><span><b style={{ fontWeight: 400 }}>{f}</b><b style={{ fontWeight: 400 }}>{w}</b></span><i style={{ '--w': w }} /></div>
      ))}
    </div>
  )
}

/* 03 — Work */
export function Work() {
  return (
    <section id="work" data-chapter="work" className="row">
      <div className="col">
        <Chapter n="03" label="Work" />
        <h2 className="h2" data-reveal>Things I have built</h2>
        <div className="cards">
          {projects.map((p, i) => (
            <a className="card" key={p.id} href={p.href} data-reveal style={stagger(i)}>
              <Thumb id={p.id} />
              <div>
                <p className="title">{p.title}</p>
                <p className="small" style={{ marginTop: 4 }}>{p.text}</p>
                <div className="tags">{p.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
              </div>
              <ArrowUpRight className="arrow" size={18} />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 04 — Craft */
export function Craft() {
  return (
    <>
      <section id="craft" data-chapter="craft" className="row">
        <div className="col">
          <Chapter n="04" label="Craft" />
          <h2 className="h2" data-reveal>The tools I reach for</h2>
          <div className="stack" data-reveal style={stagger(1)}>
            {stack.map((g) => (
              <div key={g.group}>
                <span className="mono">{g.group}</span>
                <ul>{g.items.map((it) => <li key={it} className="chip">{it}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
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
  const cells = CELLS
  return (
    <section className="row row-tight" aria-label="Activity">
      <div className="col">
        <div className="flex flex-wrap items-baseline justify-between gap-2" data-reveal>
          <p className="title">A year of commits, mostly after dark</p>
          <p className="mono num">{activity.total} {activity.note}</p>
        </div>
        <div className="graph-wrap">
          <div className="graph" data-reveal role="img" aria-label="Contribution graph, placeholder data">
            {cells.map((l, i) => <i key={i} data-l={l} style={{ '--c': Math.floor(i / 7) }} />)}
          </div>
        </div>
        <div className="legend mono" aria-hidden="true">
          Less{[0, 1, 2, 3, 4].map((l) => <i key={l} className="graph-i" data-l={l} style={{ background: l ? `color-mix(in oklab, var(--accent) ${[0, 28, 50, 76, 100][l]}%, var(--raised))` : undefined }} />)}More
        </div>
      </div>
    </section>
  )
}

/* 05 — Notes */
export function Notes() {
  return (
    <section id="notes" data-chapter="notes" className="row">
      <div className="col">
        <Chapter n="05" label="Notes" />
        <h2 className="h2" data-reveal>What I am learning, in public</h2>
        <div className="posts" data-reveal style={stagger(1)}>
          {posts.map((p) => (
            <a className="post" key={p.title} href={p.href}>
              <span className="mono num">{p.date}</span>
              <span className="t">{p.title}</span>
              <span className="chip">{p.tag}</span>
            </a>
          ))}
        </div>
        <div className="log" data-reveal style={stagger(2)}>
          <div className="flex items-baseline justify-between gap-3">
            <p className="title">Learning log · {log.title}</p>
            <span className="mono num">{log.date}</span>
          </div>
          <ul>{log.items.map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}

/* 06 — Questions */
export function Faq() {
  return (
    <section id="faq" data-chapter="faq" className="row">
      <div className="col">
        <Chapter n="06" label="Questions" />
        <h2 className="h2" data-reveal>Questions people ask</h2>
        <div className="faq" data-reveal style={stagger(1)}>
          {faq.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}<Plus /></summary>
              <p className="ans">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 07 — Say hello */
export function Contact() {
  return (
    <section id="contact" data-chapter="contact" className="row">
      <div className="col" style={{ paddingBlock: 80 }}>
        <Chapter n="07" label="Say hello" />
        <h2 className="h2" data-reveal style={{ fontSize: 'clamp(34px, 5.4vw, 48px)' }}>If this sounds like someone you would like on your team, say hello</h2>
        <p className="lead" data-reveal style={stagger(1)}>Tell me what you are building and where you could use a hand. I read every message.</p>
        <div className="flex flex-wrap items-center gap-3" data-reveal style={stagger(2)}>
          <a className="btn btn-primary" href={`mailto:${person.email}`}>Send an email<ArrowUpRight className="nudge-up" /></a>
          <CopyEmail />
          <a className="link-u t2" href={person.booking} style={{ marginLeft: 8 }}>Book a call</a>
        </div>
      </div>
    </section>
  )
}
