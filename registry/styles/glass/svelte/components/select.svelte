<script lang="ts">
  type Props = {
    label: string
    items: readonly string[]
    placeholder?: string
    name?: string
    value?: string
    disabled?: boolean
    required?: boolean
    class?: string
  }
  let {
    label,
    items,
    placeholder,
    name,
    disabled,
    required,
    class: className,
    value = $bindable(placeholder ? '' : items[0]),
  }: Props = $props()
  const control =
    "flex w-fit items-center justify-between gap-1.5 rounded-md border border-input bg-background/40 py-2 pr-2 pl-2.5 text-sm whitespace-nowrap shadow-xs backdrop-blur-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/25 dark:hover:bg-input/45 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 max-w-full min-w-[min(9rem,100%)] supports-[appearance:base-select]:[appearance:base-select] [&::picker(select)]:[appearance:base-select] [&::picker(select)]:my-1 [&::picker(select)]:p-1 [&::picker(select)]:border-0 [&::picker(select)]:rounded-md [&::picker(select)]:bg-popover/60 [&::picker(select)]:backdrop-blur-xs [&::picker(select)]:text-popover-foreground [&::picker(select)]:shadow-md [&::picker(select)]:ring-1 [&::picker(select)]:ring-foreground/10"
  const option =
    'flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent hover:bg-accent [&::checkmark]:order-1 [&::checkmark]:ms-auto'
</script>

<select
  data-akukui="glass"
  data-slot="select"
  data-size="default"
  aria-label={label}
  {name}
  {disabled}
  {required}
  class={[control, className]}
  bind:value
>
  {#if placeholder}<option value="" disabled class={option}>{placeholder}</option>{/if}
  {#each items as item (item)}<option value={item} class={option}>{item}</option>{/each}
</select>
