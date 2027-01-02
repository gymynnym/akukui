<script lang="ts">
  import {
    createConfetti,
    type ConfettiController,
    type ConfettiOptions,
    type ConfettiVariant,
  } from './confetti-renderer'
  import './confetti.css'

  let {
    variant = 'burst',
    count = 80,
    colors,
    manual = false,
    global = false,
  }: {
    variant?: ConfettiVariant
    count?: number
    colors?: string[]
    manual?: boolean
    global?: boolean
  } = $props()

  let canvas: HTMLCanvasElement
  let controller: ConfettiController | undefined

  export function fire(options?: ConfettiOptions) {
    controller?.fire(options)
  }

  export function clear() {
    controller?.clear()
  }

  $effect(() => {
    const instance = createConfetti(canvas, { variant, count, colors, manual })
    controller = instance
    return () => {
      instance.destroy()
      controller = undefined
    }
  })
</script>

<canvas
  bind:this={canvas}
  data-slot="confetti"
  aria-hidden="true"
  data-variant={variant}
  data-global={global || undefined}
  data-manual={manual || undefined}
></canvas>
