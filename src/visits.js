/* Visit counter, backed by the free Abacus counter service (no account, no cookies).
   - A visit is counted once per browser tab session, so refreshing does not inflate it.
   - Each visit also bumps a per-day counter (`d-YYYY-MM-DD`, UTC), which feeds the /analytics chart.
   - Only the live site counts. Local development and previews read the numbers without adding to them.
   - The namespace is public, so anyone who knows it could add to the count. Fine for a vanity number,
     not something to treat as precise analytics (PostHog is the source of truth for that). */
const BASE = 'https://abacus.jasoncameron.dev'
const NAMESPACE = 'adityadhanshetti-portfolio'
const KEY = 'visits'
const FLAG = 'visit-counted'

const isLive = () => import.meta.env.PROD && !['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)

/** The date part (UTC) used for the per-day counters, like 2026-12-22. */
export const dayString = (date) => date.toISOString().slice(0, 10)

async function call(op, key) {
  const res = await fetch(`${BASE}/${op}/${NAMESPACE}/${key}`)
  if (res.status === 404) return 0 // a counter does not exist until the first live visit creates it
  if (!res.ok) throw new Error(String(res.status))
  const data = await res.json()
  if (typeof data.value !== 'number') throw new Error('bad payload')
  return data.value
}

/** Counts this visit (once per tab session, live site only) and returns the running total. */
export async function getVisits() {
  let counted = false
  try { counted = sessionStorage.getItem(FLAG) === '1' } catch { /* storage blocked: count once per load instead */ }
  if (isLive() && !counted) {
    // The day counter is a bonus: if it fails, the total still counts.
    const [value] = await Promise.all([call('hit', KEY), call('hit', `d-${dayString(new Date())}`).catch(() => {})])
    try { sessionStorage.setItem(FLAG, '1') } catch { /* ignore */ }
    return value
  }
  return call('get', KEY)
}

/** The running total, without counting a visit. Used by the analytics page. */
export const readVisits = () => call('get', KEY)

/** The last `days` days, oldest first. A day whose request failed has `count: null`. Throws if none could be read. */
export async function readDaily(days = 14) {
  const now = new Date()
  const list = Array.from({ length: days }, (_, i) => new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - (days - 1 - i))))
  const results = await Promise.allSettled(list.map((d) => call('get', `d-${dayString(d)}`)))
  if (results.every((r) => r.status === 'rejected')) throw new Error('unavailable')
  return list.map((d, i) => ({ date: dayString(d), count: results[i].status === 'fulfilled' ? results[i].value : null }))
}
