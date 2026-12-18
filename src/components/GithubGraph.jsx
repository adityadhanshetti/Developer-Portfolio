import { useEffect, useRef, useState } from 'react'
import { person } from '../content'
import { LEVEL, cx, mono } from '../ui'

/* Public contribution data for one GitHub user, served as JSON by a community proxy of the profile graph.
   One small request, cached for the session. */
const API = (user) => `https://github-contributions-api.jogruber.de/v4/${user}?y=last`
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const cache = {}

function toWeeks(days) {
  // Pad the first week so each column starts on Sunday, like the profile graph.
  const weeks = []
  let week = new Array(new Date(days[0].date + 'T00:00:00').getDay()).fill(null)
  for (const day of days) {
    week.push(day)
    if (week.length === 7) {
      weeks.push(week)
      week = []
    }
  }
  if (week.length) weeks.push(week)
  return weeks
}

export default function GithubGraph() {
  const user = person.githubUser
  const [state, setState] = useState(() => (cache[user] ? { status: 'ready', ...cache[user] } : { status: 'loading' }))
  const scroller = useRef(null)

  useEffect(() => {
    if (cache[user]) return
    let live = true
    fetch(API(user))
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data) => {
        if (!live) return
        const days = data.contributions
        cache[user] = { weeks: toWeeks(days), total: data.total?.lastYear ?? days.reduce((n, d) => n + d.count, 0) }
        setState({ status: 'ready', ...cache[user] })
      })
      .catch(() => live && setState({ status: 'error' }))
    return () => {
      live = false
    }
  }, [user])

  // On narrow screens the newest weeks are the interesting ones, so start scrolled to the right.
  useEffect(() => {
    if (state.status === 'ready' && scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth
  }, [state.status])

  const weeks = state.weeks ?? Array.from({ length: 53 }, () => new Array(7).fill(null))
  const ready = state.status === 'ready'

  // Month labels sit above the first week that starts in a new month.
  const labels = []
  if (ready) {
    let last = -1
    weeks.forEach((w, i) => {
      const first = w.find(Boolean)
      const m = first ? new Date(first.date + 'T00:00:00').getMonth() : last
      if (m !== last) {
        labels.push({ i, text: MONTHS[m] })
        last = m
      }
    })
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="m-0 text-sm text-text">
          {ready ? (
            <>
              <b className="font-medium tabular-nums">{state.total.toLocaleString('en-US')}</b> contributions in the last year
            </>
          ) : state.status === 'error' ? (
            'Contribution graph unavailable right now'
          ) : (
            'Loading contributions'
          )}
        </p>
        <a className={cx(mono, 'transition-colors duration-150 ease-soft hover:text-text')} href={`https://github.com/${user}`} target="_blank" rel="noreferrer">
          github.com/{user}
        </a>
      </div>

      <div ref={scroller} className="-mx-1 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className={cx('w-max transition-opacity duration-500 ease-soft', ready ? 'opacity-100' : 'opacity-50')} role="img" aria-label={ready ? `${state.total} GitHub contributions in the last year` : 'GitHub contribution graph'}>
          <div className="relative mb-1.5 h-4" aria-hidden="true">
            {labels.map((l) => (
              <span key={l.i} className={cx(mono, 'absolute top-0 text-[11px]')} style={{ left: l.i * 12 }}>{l.text}</span>
            ))}
          </div>
          <div className="grid grid-flow-col grid-rows-7 gap-[2px]" aria-hidden="true">
            {weeks.flat().map((d, i) => (
              <i
                key={d?.date ?? `p${i}`}
                title={d ? `${d.count} contribution${d.count === 1 ? '' : 's'} on ${d.date}` : undefined}
                className={cx('block size-2.5 rounded-[3px]', d ? LEVEL[d.level] : 'bg-transparent', !ready && 'bg-raised')}
              />
            ))}
          </div>
        </div>
      </div>

      {/* <div className="flex items-center justify-end gap-1.5" aria-hidden="true">
        <span className={cx(mono, 'text-[11px]')}>Less</span>
        {LEVEL.map((c) => <i key={c} className={cx('block size-2.5 rounded-[3px]', c)} />)}
        <span className={cx(mono, 'text-[11px]')}>More</span>
      </div> */}
    </div>
  )
}
