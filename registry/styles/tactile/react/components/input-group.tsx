'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'

export type InputGroupProps = useRender.ComponentProps<'div'> & {
  size?: 'sm' | 'default' | 'lg'
}

const base =
  'group/input-group relative flex w-full min-w-0 items-center rounded-[var(--aku-radius-md)] border border-[var(--aku-input)] bg-[var(--aku-input-bg)] text-[var(--aku-foreground)] shadow-[inset_0_1px_2px_var(--aku-well-shadow)] transition-[color,border-color,box-shadow] outline-none has-[textarea]:h-auto has-[textarea]:flex-col has-[>[data-align^=block]]:h-auto has-[>[data-align^=block]]:flex-col [&>[data-align=block-start]]:order-first [&>[data-align=inline-start]]:order-first [&>[data-align=inline-end]]:order-last has-[textarea]:items-stretch has-[:is(input,textarea):focus-visible]:border-[var(--aku-ring)] has-[:is(input,textarea):focus-visible]:ring-3 has-[:is(input,textarea):focus-visible]:ring-[color-mix(in_oklab,var(--aku-ring)_50%,transparent)] has-[:is(input,textarea)[aria-invalid=true]]:border-[var(--aku-destructive)] has-[:is(input,textarea)[aria-invalid=true]]:ring-3 has-[:is(input,textarea)[aria-invalid=true]]:ring-[var(--aku-invalid-ring)] has-[:is(input,textarea):disabled]:cursor-not-allowed has-[:is(input,textarea):disabled]:opacity-50 [&_input]:h-full [&_:is(input,textarea)]:flex-1 [&_:is(input,textarea)]:min-w-0 [&_:is(input,textarea)]:rounded-none [&_:is(input,textarea)]:border-0 [&_:is(input,textarea)]:bg-transparent [&_:is(input,textarea)]:shadow-none [&_:is(input,textarea)]:ring-0 [&_:is(input,textarea)]:outline-none [&_:is(input,textarea):focus-visible]:ring-0 [&_[data-slot=input-group-addon]]:inline-flex [&_[data-slot=input-group-addon]]:shrink-0 [&_[data-slot=input-group-addon]]:items-center [&_[data-slot=input-group-addon]]:gap-2 [&_[data-slot=input-group-addon]]:font-medium [&_[data-slot=input-group-addon]]:px-2.5 [&_[data-slot=input-group-addon]]:text-sm [&_[data-slot=input-group-addon]]:text-[var(--aku-muted-foreground)] [&_[data-slot=input-group-addon]]:select-none [&>[data-slot=input-group-addon]:has([data-slot=button])]:px-1.5 [&>[data-slot=input-group-addon]:not([data-align^=block]):has(+input)]:pe-0 [&>[data-slot=input-group-addon]:not([data-align^=block])+input]:ps-1.5 [&>input:has(+[data-slot=input-group-addon]:not([data-align^=block]))]:pe-1.5 [&>input+[data-slot=input-group-addon]:not([data-align^=block])]:ps-0 [&_[data-slot=input-group-addon][data-align=block-start]]:w-full [&_[data-slot=input-group-addon][data-align=block-start]]:justify-between [&_[data-slot=input-group-addon][data-align=block-start]]:border-b [&_[data-slot=input-group-addon][data-align=block-start]]:border-[var(--aku-border)] [&_[data-slot=input-group-addon][data-align=block-start]]:py-2 [&_[data-slot=input-group-addon][data-align=block-end]]:w-full [&_[data-slot=input-group-addon][data-align=block-end]]:justify-between [&_[data-slot=input-group-addon][data-align=block-end]]:border-t [&_[data-slot=input-group-addon][data-align=block-end]]:border-[var(--aku-border)] [&_[data-slot=input-group-addon][data-align=block-end]]:py-2 [&_[data-slot=button]]:h-7 [&_[data-slot=button]]:px-2 [&_[data-slot=button]]:text-xs motion-reduce:transition-none'

const sizes = {
  sm: 'h-8 [&_[data-slot=button]]:h-6',
  default: 'h-9',
  lg: 'h-10 [&_[data-slot=button]]:h-8',
} as const

export function InputGroup({ render, role = 'group', size = 'default', ...props }: InputGroupProps) {
  return useRender({
    defaultTagName: 'div',
    render,
    props: {
      ...mergeProps<'div'>({ role, className: `${base} ${sizes[size]}` }, props),
      'data-akukui': 'tactile',
      'data-slot': 'input-group',
      'data-size': size,
    },
  })
}
