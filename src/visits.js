/* Visit counter, backed by the free Abacus counter service (no account, no cookies).
   - A visit is counted once per browser tab session, so refreshing does not inflate it.
   - Only the live site counts. Local development and previews read the number without adding to it.
   - The namespace is public, so anyone who knows it could add to the count. Fine for a vanity number,
     not something to treat as precise analytics (PostHog is the source of truth for that). */
const BASE = 'https://abacus.jasoncameron.dev'
const NAMESPACE = 'adityadhanshetti-portfolio'
const KEY = 'visits'
const FLAG = 'visit-counted'

const isLive = () => import.meta.env.PROD && !['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)

async function call(path) {
  const res = await fetch(`${BASE}/${path}/${NAMESPACE}/${KEY}`)
  if (res.status === 404) return 0 // the counter does not exist until the first live visit creates it
  if (!res.ok) throw new Error(String(res.status))
  const data = await res.json()
  if (typeof data.value !== 'number') throw new Error('bad payload')
  return data.value
}

export async function getVisits() {
  let counted = false
  try { counted = sessionStorage.getItem(FLAG) === '1' } catch { /* storage blocked: count once per load instead */ }
  if (isLive() && !counted) {
    const value = await call('hit') // creates the counter on the very first visit
    try { sessionStorage.setItem(FLAG, '1') } catch { /* ignore */ }
    return value
  }
  return call('get')
}
