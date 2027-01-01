<script lang="ts">
  import type { HTMLTextareaAttributes } from 'svelte/elements'

  type Props = HTMLTextareaAttributes

  let { value = $bindable(), class: className, ...props }: Props = $props()

  const base =
    'flex min-h-16 w-full min-w-0 field-sizing-content resize-y rounded-[var(--aku-radius-md)] border border-[var(--aku-input)] bg-[var(--aku-input-bg)] px-2.5 py-2 text-base md:text-sm text-[var(--aku-foreground)] shadow-[inset_0_1px_2px_var(--aku-well-shadow)] transition-[color,border-color,box-shadow] outline-none placeholder:text-[var(--aku-muted-foreground)] focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[color-mix(in_oklab,var(--aku-ring)_50%,transparent)] disabled:cursor-not-allowed disabled:resize-none disabled:opacity-50 aria-invalid:border-[var(--aku-destructive)] aria-invalid:ring-3 aria-invalid:ring-[var(--aku-invalid-ring)] motion-reduce:transition-none'
</script>

<textarea
  {...props}
  bind:value
  class={[base, className]}
  data-akukui="tactile"
  data-slot="textarea"
></textarea>
