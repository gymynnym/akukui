<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements'

  type Props = Omit<HTMLInputAttributes, 'type'>

  let { checked = $bindable(false), class: className, ...props }: Props = $props()

  const base =
    'relative inline-flex size-[calc(4.5*var(--aku-space))] shrink-0 cursor-pointer appearance-none items-center justify-center m-0 p-0 box-border rounded-[var(--aku-radius-sm)] border border-[var(--aku-border)] bg-[var(--aku-background)] text-[var(--aku-primary-foreground)] [box-shadow:var(--aku-shadow)] touch-manipulation align-middle [transition:background-color_var(--aku-transition),border-color_var(--aku-transition)] checked:border-[var(--aku-primary)] checked:bg-[var(--aku-primary)] checked:text-[var(--aku-primary-foreground)] indeterminate:border-[var(--aku-primary)] indeterminate:bg-[var(--aku-primary)] indeterminate:text-[var(--aku-primary-foreground)] checked:not-indeterminate:after:content-[""] checked:not-indeterminate:after:w-[0.3125rem] checked:not-indeterminate:after:h-[0.5625rem] checked:not-indeterminate:after:mb-0.5 checked:not-indeterminate:after:border-r-[1.75px] checked:not-indeterminate:after:border-b-[1.75px] checked:not-indeterminate:after:border-current checked:not-indeterminate:after:rotate-45 indeterminate:after:content-[""] indeterminate:after:w-2 indeterminate:after:h-[1.75px] indeterminate:after:rounded-full indeterminate:after:bg-current focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)] aria-invalid:border-[var(--aku-destructive)] disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50 pointer-fine:hover:not-disabled:not-data-disabled:border-[var(--aku-foreground)] motion-reduce:transition-none'
</script>

<input
  {...props}
  bind:checked
  type="checkbox"
  class={[base, className]}
  data-akukui="basic"
  data-slot="checkbox"
/>
