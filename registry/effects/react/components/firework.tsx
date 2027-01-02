'use client'

import { type Ref, useEffect, useImperativeHandle, useRef } from 'react'
import {
  type FireworkController,
  type FireworkOptions,
  type FireworkVariant,
  createFirework,
} from './firework-renderer'
import './firework.css'

export type { FireworkOptions, FireworkVariant }

export interface FireworkHandle {
  fire: (options?: FireworkOptions) => void
  clear: () => void
}

export interface FireworkProps extends FireworkOptions {
  interval?: number
  manual?: boolean
  global?: boolean
  ref?: Ref<FireworkHandle>
}

export function Firework({
  variant = 'mixed',
  count = 90,
  colors,
  interval = 1400,
  manual = false,
  global = false,
  ref,
}: FireworkProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const controller = useRef<FireworkController | null>(null)
  const serializedColors = colors?.join('\0')

  useImperativeHandle(
    ref,
    () => ({
      fire: (overrides) => controller.current?.fire(overrides),
      clear: () => controller.current?.clear(),
    }),
    [],
  )

  useEffect(() => {
    if (!canvas.current) return
    const parsedColors = serializedColors ? serializedColors.split('\0') : undefined
    const instance = createFirework(canvas.current, {
      variant,
      count,
      colors: parsedColors,
      interval,
      manual,
    })
    controller.current = instance
    return () => {
      instance.destroy()
      controller.current = null
    }
  }, [variant, count, serializedColors, interval, manual])

  return (
    <canvas
      ref={canvas}
      data-slot="firework"
      aria-hidden="true"
      data-variant={variant}
      data-global={global || undefined}
      data-manual={manual || undefined}
    />
  )
}
