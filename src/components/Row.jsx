import { cx } from '../ui'

/* Rail layout: hairline between rows, vertical guides beside the column, hatch in the gutters,
   and a "+" where a guide meets a divider. Gutters and guides only appear from md up. */
const hatch =
  'md:before:pointer-events-none md:before:absolute md:before:inset-y-0 md:before:left-0 md:before:w-[calc((100%-min(760px,100%))/2)] md:before:bg-[repeating-linear-gradient(135deg,var(--hatch)_0_1px,transparent_1px_7px)] md:after:pointer-events-none md:after:absolute md:after:inset-y-0 md:after:right-0 md:after:w-[calc((100%-min(760px,100%))/2)] md:after:bg-[repeating-linear-gradient(135deg,var(--hatch)_0_1px,transparent_1px_7px)]'

const ROW = cx(
  'scroll-mt-14 grid grid-cols-1 border-b border-line md:grid-cols-[minmax(0,1fr)_minmax(0,760px)_minmax(0,1fr)]',
  hatch,
)

const cross =
  'before:absolute before:-bottom-1.5 before:-left-1.5 before:z-[2] before:size-[11px] before:bg-[linear-gradient(var(--muted),var(--muted)),linear-gradient(var(--muted),var(--muted))] before:bg-[length:100%_1px,1px_100%] before:bg-center before:bg-no-repeat before:opacity-70 max-md:before:hidden ' +
  'after:absolute after:-right-1.5 after:-bottom-1.5 after:z-[2] after:size-[11px] after:bg-[linear-gradient(var(--muted),var(--muted)),linear-gradient(var(--muted),var(--muted))] after:bg-[length:100%_1px,1px_100%] after:bg-center after:bg-no-repeat after:opacity-70 max-md:after:hidden'

const COL = cx(
  'relative min-w-0 px-5 transition-colors duration-200 ease-soft md:col-start-2 md:border-x md:border-line md:px-12',
  cross,
)

const VARIANT = {
  default: 'flex flex-col gap-6 bg-bg py-12 md:py-16',
  tight: 'flex flex-col gap-6 bg-bg py-10',
  slim: 'flex flex-col gap-3 bg-bg py-6',
  bar: 'flex h-14 flex-row items-center justify-between gap-4 bg-bg py-0',
  hero: 'flex flex-col gap-3 pt-12 pb-[72px]',
  cta: 'flex flex-col gap-6 bg-bg py-20',
}

export default function Row({ id, chapter, as: Tag = 'section', variant = 'default', sticky, className, lead, children, ...rest }) {
  return (
    <Tag
      id={id}
      data-chapter={chapter ? id : undefined}
      className={cx(sticky ? 'sticky top-0 z-40 bg-bg' : 'relative', ROW, className)}
      {...rest}
    >
      {lead}
      <div className={cx(COL, VARIANT[variant])}>{children}</div>
    </Tag>
  )
}
