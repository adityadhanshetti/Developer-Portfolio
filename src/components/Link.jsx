import { navigate } from '../router'

/** An anchor that changes page without a reload. Same-page and external links are left to the browser. */
export default function Link({ href, onClick, target, ...rest }) {
  const handle = (e) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || target) return
    const url = new URL(href, location.href)
    if (url.origin !== location.origin || url.pathname === location.pathname) return
    e.preventDefault()
    navigate(url.pathname + url.search + url.hash)
  }
  return <a href={href} target={target} onClick={handle} {...rest} />
}
