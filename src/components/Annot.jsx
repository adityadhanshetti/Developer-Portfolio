/* A faint line of "leaked" utility classes above an element, as if the source showed through the page.
   Decorative only: hidden from assistive tech, and from small screens where it would crowd the layout. */
export default function Annot({ children, className = '' }) {
  return (
    <p
      className={`m-0 mb-2.5 select-none truncate border-b border-line pb-2 font-mono text-[11px] leading-4 text-muted/55 max-md:hidden ${className}`}
      aria-hidden="true"
    >
      {children}
    </p>
  )
}
