<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements'

  type Props = Omit<HTMLInputAttributes, 'type'>

  let { checked = $bindable(false), class: className, ...props }: Props = $props()

  const base =
    'peer relative inline-flex size-4 shrink-0 cursor-pointer appearance-none items-center justify-center rounded-[4px] border border-[color-mix(in_oklab,var(--aku-border),var(--aku-foreground)_14%)] bg-[var(--aku-input-bg)] text-[var(--aku-primary-foreground)] [background-image:linear-gradient(to_bottom,var(--aku-button-shade),transparent_70%)] shadow-[inset_0_1px_2px_var(--aku-press-well),inset_0_-1px_0_transparent,0_1px_0_var(--aku-surface-highlight)] outline-none touch-manipulation align-middle [transition:scale_280ms_var(--aku-press-spring),box-shadow_200ms_var(--aku-ease-out),background-color_150ms_ease,border-color_150ms_ease] focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[color-mix(in_oklab,var(--aku-ring)_50%,transparent)] motion-safe:active:enabled:scale-[0.88] active:duration-[80ms] active:ease-[var(--aku-ease-out)] aria-invalid:border-[var(--aku-destructive)] aria-invalid:ring-3 aria-invalid:ring-[var(--aku-invalid-ring)] disabled:cursor-not-allowed disabled:opacity-50 checked:border-[color-mix(in_oklab,var(--aku-primary)_78%,black)] checked:bg-[var(--aku-primary)] checked:[background-image:radial-gradient(120%_80%_at_50%_0%,color-mix(in_oklab,var(--aku-primary-foreground)_24%,transparent),transparent_70%),linear-gradient(to_bottom,transparent_50%,rgb(0_0_0/0.08))] checked:shadow-[inset_0_1px_0_color-mix(in_oklab,var(--aku-primary-foreground)_30%,transparent),inset_0_-1px_1px_rgb(0_0_0/0.14),0_1px_2px_color-mix(in_oklab,var(--aku-primary)_35%,transparent)] indeterminate:border-[color-mix(in_oklab,var(--aku-primary)_78%,black)] indeterminate:bg-[var(--aku-primary)] motion-reduce:transition-none after:block after:size-3.5 after:bg-current after:opacity-0 after:[clip-path:polygon(14%_50%,20%_44%,38%_62%,81%_20%,87%_26%,38%_75%)] motion-safe:after:scale-60 motion-safe:after:[transition:scale_320ms_var(--aku-press-spring),opacity_120ms_var(--aku-ease-out)] checked:after:opacity-100 checked:after:scale-100 indeterminate:after:opacity-100 indeterminate:after:scale-100 indeterminate:after:[clip-path:inset(44%_20%_44%_20%_round_1px)]'
</script>

<input
  {...props}
  bind:checked
  type="checkbox"
  class={[base, className]}
  data-akukui="tactile"
  data-slot="checkbox"
/>
