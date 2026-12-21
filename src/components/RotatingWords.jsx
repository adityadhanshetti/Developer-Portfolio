import { useEffect, useState } from 'react'
import { cx } from '../ui'

/* Cycles through a list of phrases in place. All phrases sit in one grid cell, so the box is as wide as the
   longest one and the text around it never moves. Screen readers get the full list once; visitors who ask for
   reduced motion see the first phrase and nothing changes. */
export default function RotatingWords({ words, every = 2600, className }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (words.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      if (!document.hidden) setIndex((n) => (n + 1) % words.length)
    }, every)
    return () => clearInterval(id)
  }, [words.length, every])

  const previous = (index - 1 + words.length) % words.length
  return (
    <>
      <span className="sr-only">{words.join(', ')}</span>
      <span className={cx('inline-grid align-bottom', className)} aria-hidden="true">
        {words.map((word, n) => (
          <span
            key={word}
            className={cx(
              'col-start-1 row-start-1 whitespace-nowrap transition-[opacity,translate,filter] duration-500 ease-soft motion-reduce:transition-none',
              n === index ? 'translate-y-0 opacity-100 blur-0' : n === previous ? '-translate-y-2 opacity-0 blur-[2px]' : 'translate-y-2 opacity-0 blur-[2px]',
            )}
          >
            {word}
          </span>
        ))}
      </span>
    </>
  )
}
