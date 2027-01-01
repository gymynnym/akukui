<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements'

  type Props = Omit<HTMLInputAttributes, 'type' | 'size'> & {
    size?: 'sm' | 'default'
  }

  let { checked = $bindable(false), size = 'default', class: className, ...props }: Props = $props()

  const base =
    'peer relative inline-flex shrink-0 cursor-pointer appearance-none items-center rounded-full border border-[color-mix(in_oklab,var(--aku-border),var(--aku-foreground)_8%)] bg-[var(--aku-switch-track)] [background-image:linear-gradient(to_bottom,var(--aku-button-shade),transparent_70%)] shadow-[inset_0_1px_2px_var(--aku-press-well)] transition-[background-color,border-color,box-shadow] outline-none touch-manipulation align-middle focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[color-mix(in_oklab,var(--aku-ring)_50%,transparent)] aria-invalid:border-[var(--aku-destructive)] aria-invalid:ring-3 aria-invalid:ring-[var(--aku-invalid-ring)] checked:border-[color-mix(in_oklab,var(--aku-primary)_78%,black)] checked:bg-[var(--aku-primary)] checked:[background-image:linear-gradient(to_bottom,rgb(0_0_0/0.12),transparent_70%)] checked:shadow-[inset_0_1px_2px_rgb(0_0_0/0.22)] disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none before:block before:rounded-full before:bg-[var(--aku-switch-thumb)] before:[background-image:linear-gradient(to_bottom,transparent_40%,var(--aku-button-shade))] before:shadow-[inset_0_1px_0_var(--aku-button-highlight),0_0_0_0.5px_var(--aku-surface-outline),0_1px_1px_var(--aku-surface-near),0_2px_4px_var(--aku-surface-far)] motion-safe:before:[transition:translate_320ms_var(--aku-press-spring),scale_120ms_var(--aku-ease-out),background-color_150ms_ease] checked:before:translate-x-[calc(100%-2px)] rtl:checked:before:-translate-x-[calc(100%-2px)] checked:before:bg-[var(--aku-primary-foreground)] motion-safe:enabled:active:before:scale-90'

  const sizes = {
    default: 'h-[18.4px] w-8 before:size-4',
    sm: 'h-3.5 w-6 before:size-3',
  } as const
</script>

<input
  {...props}
  bind:checked
  type="checkbox"
  role="switch"
  class={[base, sizes[size], className]}
  data-akukui="tactile"
  data-slot="switch"
  data-size={size}
/>
