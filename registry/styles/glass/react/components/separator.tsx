'use client'

import { Separator as SeparatorPrimitive } from '@base-ui/react/separator'
import { cn } from 'cn'

export type SeparatorProps = SeparatorPrimitive.Props

const base =
  'shrink-0 bg-[var(--aku-border)] data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch data-[orientation=vertical]:min-h-4'

export function Separator({ orientation = 'horizontal', className, ...props }: SeparatorProps) {
  const resolved =
    typeof className === 'function'
      ? (state: SeparatorPrimitive.State) => cn(base, className(state))
      : cn(base, className)

  return (
    <SeparatorPrimitive
      {...props}
      orientation={orientation}
      className={resolved}
      data-akukui="glass"
      data-slot="separator"
      data-orientation={orientation}
    />
  )
}
