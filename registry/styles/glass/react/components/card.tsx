'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cn } from 'cn'
import type * as React from 'react'

export type CardProps = useRender.ComponentProps<'article'> & {
  size?: 'default' | 'sm'
}

function Card({ render, size = 'default', ...props }: CardProps) {
  return useRender({
    defaultTagName: 'article',
    render,
    props: {
      ...mergeProps<'article'>(
        {
          className: cn(
            'flex flex-col gap-6 rounded-xl border bg-card/55 py-6 text-card-foreground shadow-sm backdrop-blur-xs',
            '[&>:not([data-slot])]:mx-6 [&>:where(h2,h3,h4)]:font-semibold [&>:where(h2,h3,h4)]:leading-none [&>p]:text-sm [&>p]:text-muted-foreground [&>:where(header,footer)]:flex [&>:where(header,footer)]:flex-wrap [&>:where(header,footer)]:items-center [&>:where(header,footer)]:gap-2 [&>:where(header,footer)]:text-xs [&>:where(header,footer)]:text-muted-foreground',
            size === 'sm' && 'gap-4 py-4 [&>:not([data-slot])]:mx-4',
          ),
        },
        props,
      ),
      'data-akukui': 'glass',
      'data-slot': 'card',
      'data-size': size,
    },
  })
}

function CardHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        '@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6',
        className,
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="card-title" className={cn('leading-none font-semibold', className)} {...props} />
}

function CardDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="card-description" className={cn('text-sm text-muted-foreground', className)} {...props} />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-action"
      className={cn('col-start-2 row-span-2 row-start-1 self-start justify-self-end', className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="card-content" className={cn('px-6', className)} {...props} />
}

function CardFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-footer"
      className={cn('flex items-center px-6 [.border-t]:pt-6', className)}
      {...props}
    />
  )
}

export { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle }
