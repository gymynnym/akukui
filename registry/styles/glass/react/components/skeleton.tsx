'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cn } from 'cn'

export type SkeletonProps = useRender.ComponentProps<'div'>

const base = cn('animate-pulse rounded-md bg-accent motion-reduce:animate-none')

export function Skeleton({ render, 'aria-hidden': ariaHidden = true, ...props }: SkeletonProps) {
  return useRender({
    defaultTagName: 'div',
    render,
    props: {
      ...mergeProps<'div'>({ 'aria-hidden': ariaHidden, className: base }, props),
      'data-akukui': 'glass',
      'data-slot': 'skeleton',
    },
  })
}
