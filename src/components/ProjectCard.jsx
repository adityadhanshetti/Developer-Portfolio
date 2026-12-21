import { chip, cx, reveal, small, title } from '../ui'
import { ArrowUpRight } from './Icons'

/* Small product renders, drawn in code. A project without one here simply shows no image. */
const thumb = 'flex h-[132px] min-w-0 flex-col justify-center gap-2 overflow-hidden rounded-lg border border-line bg-bg p-3 font-mono text-[11px] leading-[14px] text-text-2 md:h-full md:min-h-[116px]'
const bubble = 'm-0 max-w-[82%] rounded-[10px] px-2.5 py-1.5'

const THUMBS = {
  nosave: () => (
    <>
      <p className={cx(bubble, 'bg-raised text-text')}>What does the policy say about refunds?</p>
      <div className="grid gap-1">
        {['92%', '78%', '54%'].map((w) => <i key={w} className="block h-1 rounded-full bg-raised" style={{ width: w }} />)}
      </div>
      <div className="flex gap-1.5">
        <span className="whitespace-nowrap rounded border border-line px-1.5 py-0.5 text-accent-text">[1] policy.pdf</span>
        <span className="whitespace-nowrap rounded border border-line px-1.5 py-0.5">[2] faq.md</span>
      </div>
    </>
  ),
  campusconnect: () => (
    <>
      <div className="flex items-center gap-2">
        <span className="grid size-5 flex-none place-items-center rounded-full bg-raised text-[9px] text-text">AK</span>
        <span className="truncate">React + Spring</span>
      </div>
      <p className={cx(bubble, 'bg-accent text-on-accent')}>Want to team up?</p>
      <p className={cx(bubble, 'self-end bg-raised text-text')}>Yes, open a workspace</p>
    </>
  ),
  promptverse: () => (
    <>
      <p className="m-0 rounded-md bg-raised p-2 text-text">Explain {'{{topic}}'} simply</p>
      <div className="flex items-center gap-2">
        <span className="rounded border border-line px-1.5 py-0.5 text-accent-text">v3</span>
        <span>1 variable</span>
      </div>
    </>
  ),
}

/** One project. `image` adds the small product render; the landing page leaves it off. */
export default function ProjectCard({ project: p, index = 0, image = false }) {
  const Thumb = image ? THUMBS[p.id] : null
  return (
    <a
      href={p.href}
      data-reveal
      style={{ '--d': Math.min(index, 6) }}
      className={cx(
        'group/card grid grid-cols-1 gap-5 overflow-hidden rounded-2xl border border-line-strong bg-card transition-[border-color,opacity,translate] hover:border-[color-mix(in_oklab,var(--accent)_40%,var(--line-strong))]',
        Thumb ? 'p-3 md:grid-cols-[212px_1fr_auto] md:pr-5' : 'p-5 md:grid-cols-[1fr_auto]',
        reveal,
      )}
    >
      {Thumb && (
        <div className={thumb} aria-hidden="true">
          <Thumb />
        </div>
      )}
      <div className={Thumb ? 'py-1' : ''}>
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
  )
}
