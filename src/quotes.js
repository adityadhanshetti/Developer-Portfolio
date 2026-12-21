import { quotes } from './content'

/* Picks a random quote, never the one shown last, so moving between pages always feels fresh.
   Returns null when there are no quotes.
   Picking has no side effects (React may call it twice in development). What was actually shown is
   recorded separately, with markShown, once the quote is on screen. */
let last = null

export function pickQuote() {
  if (quotes.length === 0) return null
  const pool = quotes.length > 1 ? quotes.filter((q) => q !== last) : quotes
  return pool[Math.floor(Math.random() * pool.length)]
}

export function markShown(quote) {
  last = quote
}
