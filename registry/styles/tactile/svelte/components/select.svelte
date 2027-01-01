<script lang="ts">
  type Props = {
    label: string
    items: readonly string[]
    placeholder?: string
    name?: string
    value?: string
    disabled?: boolean
    required?: boolean
  }
  let { label, items, placeholder, name, disabled, required, value = $bindable('') }: Props = $props()
  const control =
    'flex h-9 items-center justify-between gap-1.5 rounded-[var(--aku-radius-md)] border border-[var(--aku-input)] bg-[var(--aku-input-bg)] px-2.5 text-sm text-[var(--aku-foreground)] shadow-[inset_0_1px_2px_var(--aku-well-shadow)] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-[var(--aku-destructive)] aria-invalid:ring-3 aria-invalid:ring-[var(--aku-invalid-ring)] outline-none focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[var(--aku-ring)]/50 min-w-40 cursor-pointer supports-[appearance:base-select]:[appearance:base-select] [&::picker(select)]:rounded-[var(--aku-radius-md)] [&::picker(select)]:outline-none [&::picker(select)]:max-w-[calc(100vw-2rem)] [&::picker(select)]:bg-[var(--aku-popover)] [&::picker(select)]:text-sm [&::picker(select)]:text-[var(--aku-foreground)] [&::picker(select)]:[background-image:linear-gradient(to_bottom,transparent_55%,var(--aku-surface-shade))] [&::picker(select)]:shadow-[inset_0_1px_0_var(--aku-surface-highlight),0_0_0_1px_var(--aku-surface-outline),0_2px_4px_-1px_var(--aku-surface-near),0_16px_32px_-10px_var(--aku-surface-far)] [&::picker(select)]:border-0 [&::picker(select)]:my-1 [&::picker(select)]:p-1 [&::picker(select)]:[appearance:base-select]'
  const option =
    'relative flex w-full cursor-default items-center gap-2 rounded-[var(--aku-radius-sm)] px-2 py-1.5 text-start text-sm outline-none focus:bg-[var(--aku-accent)] hover:bg-[var(--aku-accent)] data-highlighted:bg-[var(--aku-accent)] disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50'
</script>

<select
  data-akukui="tactile"
  data-slot="select"
  aria-label={label}
  {name}
  {disabled}
  {required}
  class={control}
  bind:value
>
  {#if placeholder}<option value="" disabled>{placeholder}</option>{/if}
  {#each items as item (item)}<option value={item} class={option}>{item}</option>{/each}
</select>
