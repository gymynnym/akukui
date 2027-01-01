<script lang="ts">
  import { startWave } from './wave-renderer'
  import './wave.css'

  let { still = false }: { still?: boolean } = $props()
  let canvas: HTMLCanvasElement

  $effect(() => startWave(canvas, still))
</script>

<canvas bind:this={canvas} data-slot="wave" aria-hidden="true" data-still={still || undefined}></canvas>
