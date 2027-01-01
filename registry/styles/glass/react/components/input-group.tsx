'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cn } from 'cn'

export type InputGroupProps = useRender.ComponentProps<'div'> & {
  size?: 'sm' | 'default' | 'lg'
}

const base =
  'flex w-full min-w-0 items-center box-border rounded-[var(--aku-radius-md)] border border-[var(--aku-input)] bg-background/40 backdrop-blur-xs dark:bg-input/25 text-[var(--aku-foreground)] shadow-xs transition-[color,box-shadow] has-[textarea]:flex-col has-[textarea]:items-stretch has-[textarea]:min-h-0 has-[:is(input,textarea):focus-visible]:border-ring has-[:is(input,textarea):focus-visible]:ring-[3px] has-[:is(input,textarea):focus-visible]:ring-ring/50 has-[:is(input,textarea)[aria-invalid=true]]:border-destructive has-[:is(input,textarea)[aria-invalid=true]]:ring-destructive/20 dark:has-[:is(input,textarea)[aria-invalid=true]]:ring-destructive/40 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 has-[:is(input,textarea):disabled]:cursor-not-allowed has-[:is(input,textarea):disabled]:opacity-50 has-[:is(input,textarea):disabled]:bg-[var(--aku-muted)] data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:bg-[var(--aku-muted)] [&_:is(input,textarea)]:flex-1 [&_:is(input,textarea)]:min-w-0 [&_:is(input,textarea)]:h-auto [&_:is(input,textarea)]:box-border [&_:is(input,textarea)]:border-0 [&_:is(input,textarea)]:rounded-none [&_:is(input,textarea)]:bg-transparent [&_:is(input,textarea)]:[backdrop-filter:none] [&_:is(input,textarea)]:text-[var(--aku-foreground)] [&_:is(input,textarea)]:[font-family:var(--aku-sans)] [&_:is(input,textarea)]:font-normal [&_:is(input,textarea)]:[box-shadow:none] [&_:is(input,textarea)]:outline-none [&_:is(input,textarea)]:placeholder:text-[var(--aku-muted-foreground)] [&_:is(input,textarea):focus-visible]:outline-none [&_:is(input,textarea):focus-visible]:border-transparent [&_:is(input,textarea):focus-visible]:ring-0 [&_:is(input,textarea):disabled]:opacity-100 [&_:is(input,textarea):disabled]:bg-transparent [&_input]:py-[var(--aku-space)] [&_input]:leading-[1.4] [&_textarea]:w-full [&_textarea]:min-h-[calc(20*var(--aku-space))] [&_textarea]:py-[calc(2.5*var(--aku-space))] [&_textarea]:px-[calc(3*var(--aku-space))] [&_textarea]:text-[0.875rem]/[1.5] [&_textarea]:resize-none [&_[data-slot=input-group-addon]]:inline-flex [&_[data-slot=input-group-addon]]:items-center [&_[data-slot=input-group-addon]]:gap-[calc(1.5*var(--aku-space))] [&_[data-slot=input-group-addon]]:shrink-0 [&_[data-slot=input-group-addon]]:px-[calc(3*var(--aku-space))] [&_[data-slot=input-group-addon]]:text-[var(--aku-muted-foreground)] [&_[data-slot=input-group-addon]]:[font-family:var(--aku-sans)] [&_[data-slot=input-group-addon]]:font-normal [&_[data-slot=input-group-addon]]:text-[0.875rem]/[1.4] [&_[data-slot=input-group-addon]]:select-none [&_[data-slot=input-group-addon]:where(:not([data-align^=block])):has([data-slot=button])]:px-[calc(1.5*var(--aku-space))] [&_[data-slot=input-group-addon][data-align=block-start]]:justify-between [&_[data-slot=input-group-addon][data-align=block-start]]:w-full [&_[data-slot=input-group-addon][data-align=block-start]]:box-border [&_[data-slot=input-group-addon][data-align=block-start]]:py-[calc(2*var(--aku-space))] [&_[data-slot=input-group-addon][data-align=block-start]]:px-[calc(3*var(--aku-space))] [&_[data-slot=input-group-addon][data-align=block-start]]:border-b [&_[data-slot=input-group-addon][data-align=block-start]]:border-[var(--aku-border)] [&_[data-slot=input-group-addon][data-align=block-end]]:justify-between [&_[data-slot=input-group-addon][data-align=block-end]]:w-full [&_[data-slot=input-group-addon][data-align=block-end]]:box-border [&_[data-slot=input-group-addon][data-align=block-end]]:py-[calc(2*var(--aku-space))] [&_[data-slot=input-group-addon][data-align=block-end]]:px-[calc(3*var(--aku-space))] [&_[data-slot=input-group-addon][data-align=block-end]]:border-t [&_[data-slot=input-group-addon][data-align=block-end]]:border-[var(--aku-border)] [&>[data-slot=input-group-addon]:not([data-align^=block]):has(+input)]:pe-0 [&>[data-slot=input-group-addon]:not([data-align^=block])+input]:ps-[calc(1.5*var(--aku-space))] [&>input:has(+[data-slot=input-group-addon]:not([data-align^=block]))]:pe-[calc(1.5*var(--aku-space))] [&>input+[data-slot=input-group-addon]:not([data-align^=block])]:ps-0 [&_button[data-akukui][data-slot=button]]:py-[var(--aku-space)] [&_button[data-akukui][data-slot=button]]:rounded-[var(--aku-radius-sm)] [&_button[data-akukui][data-slot=button]]:[box-shadow:none] [&_[data-slot=separator][data-orientation=vertical]]:self-stretch [&_[data-slot=separator][data-orientation=vertical]]:my-[calc(1.5*var(--aku-space))] motion-reduce:transition-none'

const sizes = {
  sm: 'min-h-[calc(8*var(--aku-space))] [&_input]:min-h-[calc(7.5*var(--aku-space))] [&_input]:px-[calc(2.5*var(--aku-space))] [&_input]:text-[0.8125rem] [&_button[data-akukui][data-slot=button]]:min-h-[calc(6*var(--aku-space))] [&_button[data-akukui][data-slot=button]]:px-[calc(2*var(--aku-space))] [&_button[data-akukui][data-slot=button]]:text-[0.75rem]',
  default:
    'min-h-[calc(9*var(--aku-space))] [&_input]:min-h-[calc(8.5*var(--aku-space))] [&_input]:px-[calc(3*var(--aku-space))] [&_input]:text-[0.875rem] [&_button[data-akukui][data-slot=button]]:min-h-[calc(7*var(--aku-space))] [&_button[data-akukui][data-slot=button]]:px-[calc(2.5*var(--aku-space))] [&_button[data-akukui][data-slot=button]]:text-[0.8125rem]',
  lg: 'min-h-[calc(10*var(--aku-space))] [&_input]:min-h-[calc(9.5*var(--aku-space))] [&_input]:px-[calc(3.5*var(--aku-space))] [&_input]:[font-size:var(--aku-body)] [&_button[data-akukui][data-slot=button]]:min-h-[calc(8.5*var(--aku-space))] [&_button[data-akukui][data-slot=button]]:px-[calc(3*var(--aku-space))] [&_button[data-akukui][data-slot=button]]:text-[0.875rem]',
} as const

export function InputGroup({ render, role = 'group', size = 'default', ...props }: InputGroupProps) {
  return useRender({
    defaultTagName: 'div',
    render,
    props: {
      ...mergeProps<'div'>({ role, className: cn(base, sizes[size]) }, props),
      'data-akukui': 'glass',
      'data-slot': 'input-group',
      'data-size': size,
    },
  })
}
