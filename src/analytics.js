/* Privacy-first analytics with PostHog.
   - Inert unless VITE_POSTHOG_KEY is set, so the site runs fine without it.
   - PostHog is loaded after the page is idle, so it never competes with first paint.
   - No cookies and no local storage: the visitor id lives in memory only, and Do Not Track is respected.
   Events are queued until PostHog has loaded, so nothing is lost on early clicks. */
const KEY = import.meta.env.VITE_POSTHOG_KEY
const HOST = import.meta.env.VITE_POSTHOG_HOST || 'https://us.i.posthog.com'

let client = null
const queue = []

export function track(name, props) {
  if (!KEY) return
  if (client) client.capture(name, props)
  else queue.push([name, props])
}

/* One listener covers every outbound link on the page: GitHub, LinkedIn, project repos. */
function trackLinks() {
  document.addEventListener('click', (e) => {
    const a = e.target instanceof Element ? e.target.closest('a[href]') : null
    if (!a) return
    const href = a.getAttribute('href') || ''
    if (href.startsWith('mailto:')) return track('email_clicked')
    let url
    try { url = new URL(a.href) } catch { return }
    if (url.origin !== location.origin) track('outbound_click', { href: url.href, label: a.textContent.trim().slice(0, 60) })
  })
}

/* Fires once per section, the first time its top edge reaches the upper 60% of the screen. Unlike an
   "x% visible" rule, this also works for sections taller than the viewport. Safe to call again after a
   page change: sections already reported are skipped, and only ones present on the page are observed. */
const seen = new Set()
let io = null
const SECTIONS = ['top', 'story', 'experience', 'work', 'craft', 'contact']

export function refreshSections() {
  if (!KEY) return
  io ??= new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (!en.isIntersecting || seen.has(en.target.id)) continue
        seen.add(en.target.id)
        track('section_viewed', { section: en.target.id })
        io.unobserve(en.target)
      }
    },
    { rootMargin: '0px 0px -40% 0px' },
  )
  for (const id of SECTIONS) {
    const el = document.getElementById(id)
    if (el && !seen.has(id)) io.observe(el)
  }
}

/* React renders after this module runs, so wait (a frame at a time, up to about a second) for the first section. */
function waitForPage(done, frames = 0) {
  if (document.getElementById('top') || frames > 60) done()
  else requestAnimationFrame(() => waitForPage(done, frames + 1))
}

export function initAnalytics() {
  if (!KEY) return
  trackLinks()
  const start = async () => {
    const { default: posthog } = await import('posthog-js')
    posthog.init(KEY, {
      api_host: HOST,
      persistence: 'memory', // no cookies, no local storage
      person_profiles: 'identified_only', // anonymous visits stay anonymous
      respect_dnt: true,
      autocapture: false, // only the named events above are sent
      capture_pageview: 'history_change', // also counts the /projects page when visitors move between pages
      capture_pageleave: true,
      disable_session_recording: true,
    })
    client = posthog
    for (const [name, props] of queue.splice(0)) posthog.capture(name, props)
  }
  const onLoad = () => {
    waitForPage(refreshSections) // events queue until PostHog is ready, so this does not wait for the download
    if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 4000 })
    else setTimeout(start, 1500)
  }
  if (document.readyState === 'complete') onLoad()
  else window.addEventListener('load', onLoad, { once: true })
}
