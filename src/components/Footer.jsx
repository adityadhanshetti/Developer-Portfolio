import { useEffect, useRef, useState } from 'react'
import { footerCredits, person } from '../content'
import { cx } from '../ui'

const VIDEO = '/videos/footer-video.mp4'
const footerMono = 'm-0 font-mono text-xs leading-4 text-[rgb(255_255_255/0.6)]'

/** Full-bleed loop. Nothing downloads until the footer is near the viewport, and it pauses when scrolled away. */
export default function Footer() {
  const ref = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const saver = navigator.connection && navigator.connection.saveData
    if (reduce || saver) return
    let loaded = false
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!loaded) { loaded = true; v.src = VIDEO; v.load() }
          v.play().catch(() => {})
        } else {
          v.pause()
        }
      },
      { rootMargin: '240px 0px' },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
      <footer
          id="footer"
          data-chapter="footer"
          className="relative isolate flex min-h-[min(100svh,860px)] flex-col justify-between overflow-hidden bg-[radial-gradient(120%_80%_at_50%_100%,var(--f1)_0%,var(--f2)_55%,var(--f3)_100%)] px-5 pt-10 pb-24 text-[#f5f5f4] after:absolute after:inset-0 after:-z-[1] after:bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--f3)_70%,transparent),transparent_28%,transparent_52%,color-mix(in_oklab,var(--f3)_75%,transparent))] md:px-12"
      >
          <video
              ref={ref}
              className={cx(
                  "absolute inset-0 -z-[2] size-full object-cover transition-[opacity,filter] duration-[900ms] ease-soft [:root[data-palette=mono]_&]:grayscale",
                  ready ? "opacity-100" : "opacity-0",
              )}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              tabIndex={-1}
              onCanPlay={() => setReady(true)}
          />
          <div className="mx-auto flex w-full max-w-[1200px] items-start justify-between gap-6 max-md:flex-col">
              <div>
                  <p className={footerMono}>
                      Always a <b className='mt-1.5 mb-0 text-md'>50-50%</b>{" "}
                      chances if you try
                  </p>
                  {/* <p className="mt-1.5 mb-0"></p> */}
              </div>
              <div>
                  <p className={cx(footerMono, "md:text-right")}>Made with</p>
                  <ul className="mt-2 mb-0 grid list-none gap-1 p-0 text-sm text-[rgb(255_255_255/0.82)] md:text-right">
                      {footerCredits.map((c) => (
                          <li key={c}>{c}</li>
                      ))}
                  </ul>
              </div>
          </div>
          <div className="flex flex-col items-center gap-4">
              <p className="m-0 flex w-full justify-center gap-[0.25em] whitespace-nowrap font-serif font-normal md:justify-between md:gap-0 text-[clamp(60px,13.5vw,200px)] leading-[0.92] tracking-[-0.04em] text-[#dedede]">
                  <span>{person.name.split(' ')[0]}</span>
                  <span>{person.name.split(' ').slice(1).join(' ')}</span>
              </p>
              {/* <nav
                  className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm"
                  aria-label="Elsewhere"
              >
                  <a
                      className={cx(
                          linkU,
                          "text-[#f5f5f4] hover:text-[rgb(255_255_255/0.6)]",
                      )}
                      href={`mailto:${person.email}`}
                  >
                      Email
                  </a>
                  {person.links.map((l) => (
                      <a
                          key={l.label}
                          className={cx(
                              linkU,
                              "text-[#f5f5f4] hover:text-[rgb(255_255_255/0.6)]",
                          )}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                      >
                          {l.label}
                      </a>
                  ))}
              </nav> */}
          </div>
      </footer>
  );
}
