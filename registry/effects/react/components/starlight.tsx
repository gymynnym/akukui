import './starlight.css'
export type StarlightProps = { still?: boolean; effort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max' }
const sky =
  'pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] [background-image:radial-gradient(circle_at_9%_28%,color-mix(in_oklab,currentColor_50%,transparent)_0_0.6px,transparent_1.2px),radial-gradient(circle_at_31%_80%,color-mix(in_oklab,currentColor_50%,transparent)_0_0.6px,transparent_1.2px),radial-gradient(circle_at_68%_16%,color-mix(in_oklab,currentColor_50%,transparent)_0_0.6px,transparent_1.2px),radial-gradient(circle_at_89%_78%,color-mix(in_oklab,currentColor_50%,transparent)_0_0.6px,transparent_1.2px)]'
const star =
  'absolute opacity-0 before:absolute before:inset-0 before:bg-[color-mix(in_oklab,currentColor_88%,#ffe7a3)] before:[clip-path:polygon(50%_0%,61%_39%,100%_50%,61%_61%,50%_100%,39%_61%,0%_50%,39%_39%)]'
const twinkle =
  '[filter:drop-shadow(0_0_2px_color-mix(in_oklab,currentColor_75%,transparent))] motion-safe:animate-[aku-starlight-twinkle_6s_ease-in-out_var(--aku-star-delay,0s)_infinite] motion-reduce:animate-[aku-starlight-twinkle-fade_6s_ease-in-out_var(--aku-star-delay,0s)_infinite]'
const sparkle =
  '-translate-1/2 size-[calc(var(--aku-star-size)*var(--aku-star-scale))] [filter:drop-shadow(0_0_3px_color-mix(in_oklab,currentColor_95%,transparent))] motion-safe:animate-[aku-starlight-sparkle_var(--aku-star-cycle)_ease-in-out_calc(var(--aku-star-cycle)*var(--aku-star-phase)*-1)_infinite] motion-reduce:animate-[aku-starlight-sparkle-fade_var(--aku-star-cycle)_ease-in-out_calc(var(--aku-star-cycle)*var(--aku-star-phase)*-1)_infinite]'
const levels = {
  low: { count: 3, classes: '[--aku-star-cycle:6s] [--aku-star-scale:0.8]' },
  medium: { count: 5, classes: '[--aku-star-cycle:4.4s] [--aku-star-scale:0.9]' },
  high: { count: 7, classes: '[--aku-star-cycle:3.2s] [--aku-star-scale:1]' },
  xhigh: { count: 9, classes: '[--aku-star-cycle:2.4s] [--aku-star-scale:1.15]' },
  max: { count: 12, classes: '[--aku-star-cycle:1.6s] [--aku-star-scale:1.3]' },
}
const resting = [
  'top-[24%] left-[84%] size-[7px] -mt-[3px] -ml-[3px]',
  'top-[78%] left-[56%] size-[6px] -mt-[3px] -ml-[3px] [--aku-star-delay:1.4s]',
  'top-[20%] left-[42%] size-[4px] -mt-[2px] -ml-[2px] [--aku-star-delay:2.6s]',
  'top-[76%] left-[15%] size-[6px] -mt-[3px] -ml-[3px] [--aku-star-delay:3.7s]',
  'top-[52%] left-[95%] size-[4px] -mt-[2px] -ml-[2px] [--aku-star-delay:4.9s]',
]
const active = [
  'top-[32%] left-[92%] [--aku-star-size:8px] [--aku-star-phase:0]',
  'top-[72%] left-[55%] [--aku-star-size:6px] [--aku-star-phase:0.68]',
  'top-[30%] left-[31%] [--aku-star-size:7px] [--aku-star-phase:0.34]',
  'top-[68%] left-[76%] [--aku-star-size:7px] [--aku-star-phase:0.86]',
  'top-[34%] left-[43%] [--aku-star-size:9px] [--aku-star-phase:0.5]',
  'top-[66%] left-[14%] [--aku-star-size:7px] [--aku-star-phase:0.18]',
  'top-[28%] left-[66%] [--aku-star-size:8px] [--aku-star-phase:0.76]',
  'top-[72%] left-[23%] [--aku-star-size:6px] [--aku-star-phase:0.42]',
  'top-[54%] left-[84%] [--aku-star-size:6px] [--aku-star-phase:0.1]',
  'top-[24%] left-[49%] [--aku-star-size:6px] [--aku-star-phase:0.93]',
  'top-[30%] left-[8%] [--aku-star-size:7px] [--aku-star-phase:0.6]',
  'top-[46%] left-[70%] [--aku-star-size:7px] [--aku-star-phase:0.26]',
]
export function Starlight({ still = false, effort }: StarlightProps) {
  const level = effort && levels[effort]
  const stars = level ? active.slice(0, level.count) : resting
  const motion = still ? 'animate-none' : level ? sparkle : twinkle
  return (
    <span
      data-slot="starlight"
      aria-hidden="true"
      data-effort={effort}
      data-still={still || undefined}
      className={[sky, level?.classes].join(' ')}
    >
      {stars.map((position) => (
        <span key={position} className={[star, motion, position].join(' ')} />
      ))}
    </span>
  )
}
