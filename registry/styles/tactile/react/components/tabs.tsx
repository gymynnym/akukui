'use client'
import { Tabs as Primitive } from '@base-ui/react/tabs'
import type { ReactNode } from 'react'
export type TabsProps = Omit<Primitive.Root.Props, 'items'> & {
  label: string
  items: readonly { value: string; label: string; disabled?: boolean; content: ReactNode }[]
  orientation?: 'horizontal' | 'vertical'
  variant?: 'default' | 'line'
}

const list =
  'inline-flex w-fit max-w-full items-center rounded-[var(--aku-radius-lg)] p-[3px] data-[variant=default]:bg-[var(--aku-muted)] data-[variant=default]:[background-image:linear-gradient(to_bottom,var(--aku-button-shade),transparent_70%)] data-[variant=default]:shadow-[inset_0_1px_2px_var(--aku-press-well),0_1px_0_var(--aku-surface-highlight)] data-[variant=line]:gap-1 aria-[orientation=vertical]:flex-col not-aria-[orientation=vertical]:h-9'
const tab =
  'relative inline-flex cursor-pointer items-center justify-center rounded-[var(--aku-radius-md)] border border-transparent bg-transparent px-2 py-1 text-sm font-medium whitespace-nowrap text-[var(--aku-muted-foreground)] hover:text-[var(--aku-foreground)] disabled:pointer-events-none disabled:opacity-50 aria-selected:text-[var(--aku-foreground)] outline-none focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[var(--aku-ring)]/50 motion-safe:[transition:scale_280ms_var(--aku-press-spring),translate_280ms_var(--aku-press-spring),box-shadow_200ms_var(--aku-ease-out),background-color_150ms_ease,border-color_150ms_ease,color_150ms_ease]'
const variants = {
  default:
    'aria-selected:bg-[var(--aku-outline-bg)] aria-selected:focus-visible:border-[var(--aku-ring)] aria-selected:border-[color-mix(in_oklab,var(--aku-border),var(--aku-foreground)_6%)] aria-selected:[background-image:linear-gradient(to_bottom,transparent_35%,var(--aku-button-shade))] aria-selected:shadow-[inset_0_1px_0_var(--aku-button-highlight),inset_0_-2px_0_var(--aku-button-shade),0_1px_2px_var(--aku-button-drop)] motion-safe:active:scale-[var(--aku-press-scale)] motion-safe:active:translate-y-px motion-safe:active:duration-[80ms]',
  line: 'aria-selected:after:absolute aria-selected:after:inset-x-0 aria-selected:after:-bottom-1 aria-selected:after:h-0.5 aria-selected:after:bg-current',
}

export function Tabs({
  items,
  label,
  orientation = 'horizontal',
  variant = 'default',
  defaultValue,
  ...props
}: TabsProps) {
  return (
    <Primitive.Root
      {...props}
      defaultValue={defaultValue ?? items.find((item) => !item.disabled)?.value}
      orientation={orientation}
      data-akukui="tactile"
      data-slot="tabs"
      className="flex gap-2 data-[orientation=horizontal]:flex-col text-sm text-[var(--aku-foreground)]"
    >
      <Primitive.List
        activateOnFocus
        aria-label={label}
        data-slot="tabs-list"
        data-variant={variant}
        className={list}
      >
        {items.map((item) => (
          <Primitive.Tab
            key={item.value}
            data-slot="tabs-trigger"
            value={item.value}
            disabled={item.disabled}
            className={[tab, variants[variant]].join(' ')}
          >
            {item.label}
          </Primitive.Tab>
        ))}
      </Primitive.List>
      {items.map((item) => (
        <Primitive.Panel key={item.value} data-slot="tabs-content" value={item.value}>
          {item.content}
        </Primitive.Panel>
      ))}
    </Primitive.Root>
  )
}
