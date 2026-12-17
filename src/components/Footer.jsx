import { useEffect, useRef, useState } from 'react'
import { footerCredits, person } from '../content'
import { LiveTime } from './chrome'

const VIDEO = '/videos/footer-video.mp4'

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
    <footer id="footer" data-chapter="footer" className="footer">
      <video ref={ref} className={ready ? 'is-ready' : ''} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} onCanPlay={() => setReady(true)} />
      <div className="top">
        <div>
          <p className="mono">Local time</p>
          <p style={{ margin: '6px 0 0' }}><LiveTime /></p>
        </div>
        <div>
          <p className="mono" style={{ textAlign: 'right' }}>Website made using</p>
          <ul className="list">{footerCredits.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </div>
      <div className="bottom">
        <p className="big">{person.name}</p>
        <nav className="socials" aria-label="Elsewhere">
          <a className="link-u" href={`mailto:${person.email}`}>Email</a>
          {person.links.map((l) => <a key={l.label} className="link-u" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}
        </nav>
      </div>
    </footer>
  )
}
