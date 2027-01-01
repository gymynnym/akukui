'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'

export type SkeletonProps = useRender.ComponentProps<'div'>

const base =
  'block animate-pulse rounded-[var(--aku-radius-md)] bg-[var(--aku-muted)] motion-reduce:animate-none'

export function Skeleton({ render, ...props }: SkeletonProps) {
  return useRender({
    defaultTagName: 'div',
    render,
    props: {
      ...mergeProps<'div'>({ 'aria-hidden': true, className: base }, props),
      'data-akukui': 'tactile',
      'data-slot': 'skeleton',
    },
  })
}
