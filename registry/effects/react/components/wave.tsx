'use client'

import { useEffect, useRef } from 'react'
import { startWave } from './wave-renderer'
import './wave.css'

export function Wave({ still = false }: { still?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (canvas.current) return startWave(canvas.current, still)
  }, [still])

  return <canvas ref={canvas} data-slot="wave" aria-hidden="true" data-still={still || undefined} />
}
