import { useEffect, useState } from 'react'
import { btn, cx, h2, lead, mono, rise, small, title } from '../ui'
import { readDaily, readVisits } from '../visits'
import { ArrowLeft } from './Icons'
import Link from './Link'
import Row from './Row'

/* /analytics: real numbers, read from the visit counter. Nothing here identifies a visitor.
   Set VITE_POSTHOG_SHARE_URL to also show a publicly shared PostHog dashboard below the chart. */
const SHARE_URL = (import.meta.env.VITE_POSTHOG_SHARE_URL || '').trim()
const DAYS = 14

const fmt = (n) => n.toLocaleString('en-US')
const dayLabel = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
const sum = (list) => list.reduce((a, b) => a + b, 0)

function Stat({ label, value, note }) {
  return (
    <div className="bg-card p-5">
      <dt className={mono}>{label}</dt>
      <dd className="m-0 mt-2 font-display text-[36px] font-medium leading-10 tabular-nums text-text">{value}</dd>
      <dd className={cx(mono, 'm-0 mt-1')}>{note}</dd>
    </div>
  )
}

export default function AnalyticsPage() {
  const [data, setData] = useState(null) // null while loading, 'error' if the counter cannot be reached

  useEffect(() => {
    let live = true
    Promise.all([readVisits(), readDaily(DAYS)])
      .then(([total, days]) => live && setData({ total, days }))
      .catch(() => live && setData('error'))
    return () => {
      live = false
    }
  }, [])

  const ready = data && data !== 'error'
  const days = ready ? data.days : []
  const counts = days.map((d) => d.count ?? 0)
  const max = Math.max(...counts, 1)
  const last7 = sum(counts.slice(-7))
  const prev7 = sum(counts.slice(0, DAYS - 7))
  const change = prev7 > 0 ? Math.round(((last7 - prev7) / prev7) * 100) : null

  return (
    <main>
      <Row id="analytics">
        <div className={rise} style={{ '--i': 0 }}>
          <Link href="/" className={btn('secondary', 'sm')}>
            <ArrowLeft size={14} />
            Home
          </Link>
        </div>
        <h1 className={cx(h2('text-[clamp(36px,6vw,52px)]'), rise)} style={{ '--i': 1 }}>Visitor analytics</h1>
        <p className={cx(lead, rise)} style={{ '--i': 2 }}>
          Live numbers for this site. Each visit is counted once, with no cookies and nothing that identifies you.
        </p>
      </Row>

      <Row id="numbers" variant="tight">
        <dl className={cx('m-0 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-line-strong bg-line-strong md:grid-cols-4 transition-opacity duration-500 ease-soft', ready ? 'opacity-100' : 'opacity-60')}>
          <Stat label="Total visits" value={ready ? fmt(data.total) : '–'} note="all time" />
          <Stat label="Today" value={ready ? fmt(counts[DAYS - 1]) : '–'} note="UTC day so far" />
          <Stat
            label="Last 7 days"
            value={ready ? fmt(last7) : '–'}
            note={!ready ? ' ' : change == null ? 'no earlier week yet' : `${change > 0 ? '+' : ''}${change}% vs the 7 days before`}
          />
          <Stat label="Daily average" value={ready ? (sum(counts) / DAYS).toFixed(1) : '–'} note={`last ${DAYS} days`} />
        </dl>

        <div className="rounded-[14px] border border-line-strong bg-card p-5">
          <div className="flex items-baseline justify-between gap-4">
            <p className={title}>Visits per day</p>
            <p className={mono}>{ready ? `peak ${fmt(Math.max(...counts))}` : ' '}</p>
          </div>

          {data === 'error' ? (
            <p className={cx(small, 'mt-6')}>The counter could not be reached right now. Try again in a moment.</p>
          ) : (
            <>
              <div className="mt-6 flex h-40 items-end gap-1.5" role="img" aria-label={ready ? `Bar chart of visits per day for the last ${DAYS} days` : 'Loading'}>
                {days.map((d, i) => {
                  const today = i === days.length - 1
                  return (
                    <div key={d.date} className="group/bar relative flex h-full min-w-0 flex-1 items-end">
                      <div
                        className={cx(
                          'min-h-[2px] w-full origin-bottom rounded-t-[4px] transition-colors duration-200 ease-soft animate-[grow_560ms_var(--ease)_calc(var(--i)*32ms)_both]',
                          today ? 'bg-accent' : 'bg-line-strong group-hover/bar:bg-muted',
                        )}
                        style={{ height: `${(counts[i] / max) * 100}%`, '--i': i }}
                      />
                      <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md border border-line-strong bg-raised px-2 py-1 font-mono text-[11px] leading-4 text-text opacity-0 transition-opacity duration-150 ease-soft group-hover/bar:opacity-100">
                        {dayLabel(d.date)} · {d.count == null ? 'n/a' : fmt(d.count)}
                      </span>
                    </div>
                  )
                })}
              </div>
              <div className={cx(mono, 'mt-3 flex justify-between')}>
                <span>{ready ? dayLabel(days[0].date) : ' '}</span>
                <span>{ready ? 'Today' : ' '}</span>
              </div>
              <ul className="sr-only">
                {days.map((d) => <li key={d.date}>{dayLabel(d.date)}: {d.count == null ? 'not available' : `${d.count} visits`}</li>)}
              </ul>
              {ready && sum(counts) === 0 && (
                <p className={cx(small, 'mt-4')}>No visits recorded for these days yet. Counting starts once the site is live.</p>
              )}
            </>
          )}
        </div>
        <p className={cx(mono, 'm-0 max-w-xl leading-5')}>
          Days are in UTC. Per-day counting began with this page, so the all-time total can be higher than the days shown.
        </p>
      </Row>

      {SHARE_URL.startsWith('https://') && (
        <Row id="sources" variant="tight">
          <p className={title}>Where visitors come from and what they click</p>
          <p className={small}>A public PostHog dashboard. It is anonymous and uses no cookies.</p>
          <iframe
            src={SHARE_URL}
            title="PostHog dashboard"
            loading="lazy"
            className="h-[640px] w-full rounded-[14px] border border-line-strong bg-card"
          />
        </Row>
      )}
    </main>
  )
}
