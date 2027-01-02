<script lang="ts">
  import {
    createFirework,
    type FireworkController,
    type FireworkOptions,
    type FireworkVariant,
  } from './firework-renderer'
  import './firework.css'

  let {
    variant = 'mixed',
    count = 90,
    colors,
    interval = 1400,
    manual = false,
    global = false,
  }: {
    variant?: FireworkVariant
    count?: number
    colors?: string[]
    interval?: number
    manual?: boolean
    global?: boolean
  } = $props()

  let canvas: HTMLCanvasElement
  let controller: FireworkController | undefined

  export function fire(options?: FireworkOptions) {
    controller?.fire(options)
  }

  export function clear() {
    controller?.clear()
  }

  $effect(() => {
    const instance = createFirework(canvas, { variant, count, colors, interval, manual })
    controller = instance
    return () => {
      instance.destroy()
      controller = undefined
    }
  })
</script>

<canvas
  bind:this={canvas}
  data-slot="firework"
  aria-hidden="true"
  data-variant={variant}
  data-global={global || undefined}
  data-manual={manual || undefined}
></canvas>
