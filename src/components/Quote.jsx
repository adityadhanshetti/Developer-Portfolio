import { useEffect, useState } from 'react'
import { markShown, pickQuote } from '../quotes'
import { cx, reveal } from '../ui'
import Row from './Row'

/* A small, centered quote that closes each page, above the footer. It is a random pick from the
   `quotes` pool in content.js, chosen once each time the page is opened (App remounts it per page). */
export default function Quote() {
  const [q] = useState(pickQuote)
  useEffect(() => markShown(q), [q])
  if (!q?.text) return null
  return (
    <Row id="quote" variant="slim" aria-label="Quote">
      <figure className={cx('m-0 mx-auto flex max-w-[32rem] flex-col items-center gap-1.5 text-center', reveal)} data-reveal>
        <blockquote className="m-0">
          <p className="m-0 text-[16px] leading-6 text-balance text-text">&ldquo;{q.text}&rdquo;</p>
        </blockquote>
        {q.by && <figcaption className="font-mono text-xs leading-4 text-text-2">{q.by}</figcaption>}
      </figure>
    </Row>
  )
}
