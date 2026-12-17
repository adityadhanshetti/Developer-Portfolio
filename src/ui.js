// Shared Tailwind class recipes. Components compose these instead of repeating long strings.
export const cx = (...parts) => parts.filter(Boolean).join(' ')

/* Motion */
export const reveal =
  'js:opacity-0 js:translate-y-2.5 js:seen:opacity-100 js:seen:translate-y-0 transition-[opacity,translate] duration-500 ease-soft [transition-delay:calc(var(--d,0)*50ms)]'
export const rise = 'animate-[rise_560ms_var(--ease)_calc(var(--i,0)*70ms)_both]'
export const nudgeDown = 'transition-[translate] duration-200 ease-soft group-hover/btn:translate-y-0.5'
export const nudgeUp = 'transition-[translate] duration-200 ease-soft group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5'

/* Type */
export const mono = 'font-mono text-xs leading-4 text-muted'
export const eyebrow = 'flex items-center gap-2.5 font-mono text-xs leading-4 text-muted'
export const display = 'm-0 font-serif text-[clamp(42px,7.4vw,68px)] font-normal leading-[1.03] tracking-[-0.03em] text-balance'
export const h2 = (size = 'text-[clamp(30px,4.6vw,40px)]') =>
  cx('m-0 font-serif font-normal leading-[1.1] tracking-[-0.02em] text-balance', size)
export const lead = 'm-0 max-w-xl text-[17px] leading-7 text-text-2'
export const prose = 'm-0 max-w-[38rem] text-[15.5px] leading-[26px] text-text-2'
export const title = 'm-0 text-base font-medium leading-6 text-text'
export const small = 'm-0 text-[13.5px] leading-5 text-text-2'

/* Controls */
const btnBase =
  'group/btn inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border border-transparent font-medium leading-none transition-[background-color,border-color,color,scale] duration-150 ease-soft active:scale-[0.98]'
const btnSize = { md: 'h-11 px-[18px] text-sm', sm: 'h-9 px-3.5 text-[13px]' }
const btnKind = {
  primary:
    'bg-accent text-on-accent shadow-[inset_0_1px_0_rgb(255_255_255/0.22)] hover:bg-[color-mix(in_oklab,var(--accent)_86%,white)]',
  secondary: 'border-line-strong bg-card text-text hover:bg-raised',
}
export const btn = (kind = 'primary', size = 'md') => cx(btnBase, btnSize[size], btnKind[kind])

export const linkU =
  'bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1px] bg-[position:0_100%] bg-no-repeat pb-0.5 transition-[background-size,color] duration-200 ease-soft hover:bg-[length:100%_1px]'
export const chip =
  'inline-flex h-6 items-center gap-1.5 rounded-md border border-line px-2 font-mono text-xs leading-none text-text-2'
export const dot =
  'relative size-2 flex-none rounded-full bg-accent after:absolute after:-inset-1 after:rounded-full after:border after:border-accent after:opacity-0 after:animate-[ping-soft_2.4s_var(--ease)_infinite]'
export const status =
  'inline-flex h-7 items-center gap-2.5 rounded-full border border-line-strong bg-card px-3 text-[13px] text-text-2'
export const avatar =
  'grid place-items-center border border-line-strong bg-raised font-mono leading-none text-text'

/* Surfaces */
export const panel = 'overflow-hidden rounded-[14px] border border-line-strong bg-card'

/* Contribution graph levels, from empty to busiest */
export const LEVEL = [
  'bg-raised',
  'bg-[color-mix(in_oklab,var(--accent)_28%,var(--raised))]',
  'bg-[color-mix(in_oklab,var(--accent)_50%,var(--raised))]',
  'bg-[color-mix(in_oklab,var(--accent)_76%,var(--raised))]',
  'bg-accent',
]
