import { useSyncExternalStore } from 'react'

/* A tiny router for a two-page site: "/" and "/projects". No dependency, about 30 lines.
   Pages are plain paths, links keep working without JavaScript, and hash links on the same page
   (like /#contact) are left to the browser so they scroll exactly as before. */
const EVENT = 'locationchange'

function subscribe(listener) {
  window.addEventListener('popstate', listener)
  window.addEventListener(EVENT, listener)
  return () => {
    window.removeEventListener('popstate', listener)
    window.removeEventListener(EVENT, listener)
  }
}

/** The current pathname, without a trailing slash (except for the root). */
export function usePath() {
  const path = useSyncExternalStore(subscribe, () => location.pathname, () => '/')
  return path.length > 1 ? path.replace(/\/+$/, '') : path
}

export function navigate(to) {
  history.pushState({}, '', to)
  window.dispatchEvent(new Event(EVENT))
}
