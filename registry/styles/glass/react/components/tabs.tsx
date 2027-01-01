'use client'
import { Tabs as Primitive } from '@base-ui/react/tabs'
import { cn } from 'cn'
import type { ReactNode } from 'react'
export type TabsProps = Omit<Primitive.Root.Props, 'items'> & {
  label: string
  items: readonly { value: string; label: ReactNode; disabled?: boolean; content: ReactNode }[]
  orientation?: 'horizontal' | 'vertical'
  variant?: 'default' | 'line'
}

const rootBase =
  'group/tabs min-w-0 font-[family-name:var(--aku-sans)] text-sm/[1.5] font-normal text-[var(--aku-foreground)] data-[orientation=horizontal]:block data-[orientation=vertical]:flex data-[orientation=vertical]:gap-3'
const listBase =
  'm-0 flex items-center gap-1 p-0 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch aria-[orientation=vertical]:flex-col aria-[orientation=vertical]:items-stretch'
const tabBase =
  'flex cursor-pointer items-center gap-1.5 rounded-[0.4375rem] border-0 bg-transparent px-2.5 py-1.5 font-[family-name:var(--aku-sans)] text-[0.8125rem]/5 font-medium whitespace-nowrap text-[var(--aku-muted-foreground)] [&_svg]:size-[0.9375rem] [&_svg]:opacity-75 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--aku-ring)] disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-selected:text-[var(--aku-foreground)] aria-selected:[&_svg]:opacity-100 motion-safe:[transition:background-color_150ms_ease,color_150ms_ease,box-shadow_150ms_ease,backdrop-filter_150ms_ease,scale_200ms_cubic-bezier(0.22,1.35,0.4,1)] motion-safe:active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:enabled:not-aria-disabled:not-aria-selected:hover:bg-[light-dark(rgb(0_0_0/3%),rgb(255_255_255/6%))] [@media(hover:hover)_and_(pointer:fine)]:enabled:not-aria-disabled:not-aria-selected:hover:text-[var(--aku-foreground)]'
const variants = {
  default:
    'aria-selected:bg-[var(--aku-accent)]/60 aria-selected:backdrop-blur-xs aria-selected:shadow-xs dark:aria-selected:bg-input/30',
  line: 'aria-selected:rounded-none aria-selected:bg-transparent aria-selected:shadow-[inset_0_-2px_var(--aku-primary)]',
} as const
const panelBase =
  'm-0 min-w-0 group-data-[orientation=horizontal]/tabs:mt-[var(--aku-tabs-panel-gap,0.75rem)]'

export function Tabs({
  items,
  label,
  orientation = 'horizontal',
  variant = 'default',
  defaultValue,
  className,
  ...props
}: TabsProps) {
  const resolved =
    typeof className === 'function'
      ? (state: Primitive.Root.State) => cn(rootBase, className(state))
      : cn(rootBase, className)

  return (
    <Primitive.Root
      {...props}
      className={resolved}
      defaultValue={defaultValue ?? items.find((item) => !item.disabled)?.value}
      orientation={orientation}
      data-akukui="glass"
      data-slot="tabs"
    >
      <div className="tablist-wrapper overflow-x-auto">
        <Primitive.List
          activateOnFocus
          aria-label={label}
          data-slot="tabs-list"
          data-variant={variant}
          className={listBase}
        >
          {items.map((item) => (
            <Primitive.Tab
              key={item.value}
              data-slot="tabs-trigger"
              value={item.value}
              disabled={item.disabled}
              className={`${tabBase} ${variants[variant]}`}
            >
              {item.label}
            </Primitive.Tab>
          ))}
        </Primitive.List>
      </div>
      {items.map((item) => (
        <Primitive.Panel key={item.value} data-slot="tabs-content" value={item.value} className={panelBase}>
          {item.content}
        </Primitive.Panel>
      ))}
    </Primitive.Root>
  )
}
