import { useEffect, useState } from 'react'
import { cx, linkU, mono } from '../ui'
import { getVisits } from '../visits'
import { Users } from './Icons'
import Link from './Link'

/* A small, quiet visitor count. It stays out of the way until the number arrives, and disappears
   entirely if the counter service cannot be reached. */
export default function VisitCount() {
  const [count, setCount] = useState(null)

  useEffect(() => {
    let live = true
    getVisits()
      .then((n) => live && setCount(n))
      .catch(() => {})
    return () => {
      live = false
    }
  }, [])

  return (
    <p
      className={cx(
        mono,
        'm-0 inline-flex items-center gap-2 transition-opacity duration-500 ease-soft',
        count == null ? 'opacity-0' : 'opacity-100',
      )}
      aria-live="polite"
    >
      <Users size={13} aria-hidden="true" />
      {count != null && (
        <span>
          <b className="font-medium tabular-nums text-text">{count.toLocaleString('en-US')}</b> {count === 1 ? 'visit' : 'visits'} so far
        </span>
      )}
      {count != null && (
        <>
          <span aria-hidden="true">·</span>
          <Link href="/analytics" className={linkU}>See the numbers</Link>
        </>
      )}
    </p>
  )
}
