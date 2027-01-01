<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements'

  type Props = Omit<HTMLInputAttributes, 'type'>

  let { checked = $bindable(false), class: className, ...props }: Props = $props()

  const base =
    'relative inline-flex size-[calc(4.5*var(--aku-space))] shrink-0 cursor-pointer appearance-none items-center justify-center m-0 p-0 box-border rounded-[var(--aku-radius-sm)] border border-[var(--aku-input)] bg-background/40 backdrop-blur-xs dark:bg-input/25 text-[var(--aku-primary-foreground)] shadow-xs outline-none touch-manipulation align-middle transition-[color,box-shadow,background-color,border-color] checked:border-[var(--aku-primary)] checked:bg-[var(--aku-primary)]/80 checked:text-[var(--aku-primary-foreground)] indeterminate:border-[var(--aku-primary)] indeterminate:bg-[var(--aku-primary)]/80 indeterminate:text-[var(--aku-primary-foreground)] checked:not-indeterminate:after:content-[""] checked:not-indeterminate:after:w-[0.3125rem] checked:not-indeterminate:after:h-[0.5625rem] checked:not-indeterminate:after:mb-0.5 checked:not-indeterminate:after:border-r-[1.75px] checked:not-indeterminate:after:border-b-[1.75px] checked:not-indeterminate:after:border-current checked:not-indeterminate:after:rotate-45 indeterminate:after:content-[""] indeterminate:after:w-2 indeterminate:after:h-[1.75px] indeterminate:after:rounded-full indeterminate:after:bg-current focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none'
</script>

<input
  {...props}
  bind:checked
  type="checkbox"
  class={[base, className]}
  data-akukui="glass"
  data-slot="checkbox"
/>
