'use client'

import { type Ref, useEffect, useImperativeHandle, useRef } from 'react'
import {
  type ConfettiController,
  type ConfettiOptions,
  type ConfettiVariant,
  createConfetti,
} from './confetti-renderer'
import './confetti.css'

export type { ConfettiOptions, ConfettiVariant }

export interface ConfettiHandle {
  fire: (options?: ConfettiOptions) => void
  clear: () => void
}

export interface ConfettiProps extends ConfettiOptions {
  manual?: boolean
  global?: boolean
  ref?: Ref<ConfettiHandle>
}

export function Confetti({
  variant = 'burst',
  count = 80,
  colors,
  manual = false,
  global = false,
  ref,
}: ConfettiProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const controller = useRef<ConfettiController | null>(null)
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
    const instance = createConfetti(canvas.current, { variant, count, colors: parsedColors, manual })
    controller.current = instance
    return () => {
      instance.destroy()
      controller.current = null
    }
  }, [variant, count, serializedColors, manual])

  return (
    <canvas
      ref={canvas}
      data-slot="confetti"
      aria-hidden="true"
      data-variant={variant}
      data-global={global || undefined}
      data-manual={manual || undefined}
    />
  )
}
