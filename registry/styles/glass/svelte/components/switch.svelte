<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements'

  type Props = Omit<HTMLInputAttributes, 'type' | 'size'> & {
    size?: 'sm' | 'default'
  }

  let { checked = $bindable(false), size = 'default', class: className, ...props }: Props = $props()

  const base =
    'm-0 box-border inline-flex shrink-0 cursor-pointer touch-manipulation appearance-none items-center rounded-full border-0 bg-[var(--aku-input)] p-[2px] align-middle outline-none [transition:background-color_150ms_ease,box-shadow_150ms_ease] before:block before:translate-x-0 before:rounded-full before:bg-white before:shadow-[0_1px_2px_rgb(0_0_0/15%)] before:[transition:translate_150ms_cubic-bezier(0.23,1,0.32,1)] checked:bg-[var(--aku-primary)] focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:shadow-[0_0_0_1px_var(--aku-destructive)] motion-reduce:transition-none motion-reduce:before:transition-none'

  const sizes = {
    default: 'h-5 w-9 before:size-4 checked:before:translate-x-4 rtl:checked:before:-translate-x-4',
    sm: 'h-4 w-7 before:size-3 checked:before:translate-x-3 rtl:checked:before:-translate-x-3',
  } as const
</script>

<input
  {...props}
  bind:checked
  type="checkbox"
  role="switch"
  class={[base, sizes[size], className]}
  data-akukui="glass"
  data-slot="switch"
  data-size={size}
/>
