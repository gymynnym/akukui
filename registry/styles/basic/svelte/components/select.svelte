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
    'box-border inline-flex items-center justify-between gap-1.5 min-w-[min(11rem,100%)] h-[2.125rem] ps-2.5 pe-3 py-0 border border-[var(--aku-border)] rounded-[var(--aku-radius-md)] bg-[var(--aku-background)] text-[var(--aku-foreground)] [font-family:var(--aku-sans)] text-[0.8125rem]/none font-medium cursor-pointer whitespace-nowrap max-w-full motion-safe:[transition:background-color_var(--aku-transition)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--aku-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-foreground)] disabled:opacity-50 disabled:cursor-not-allowed supports-[appearance:base-select]:[appearance:base-select] [&::picker(select)]:[appearance:base-select] [&::picker(select)]:my-1.5 [&::picker(select)]:p-1 [&::picker(select)]:border [&::picker(select)]:border-[var(--aku-border)] [&::picker(select)]:rounded-[var(--aku-radius-lg)] [&::picker(select)]:bg-[var(--aku-background)] [&::picker(select)]:text-[var(--aku-foreground)] [&::picker(select)]:[font-family:var(--aku-sans)] [&::picker(select)]:text-[0.8125rem]/[1.25] [&::picker(select)]:font-normal [&::picker(select)]:shadow-[0_12px_32px_rgb(0_0_0/12%),0_2px_6px_rgb(0_0_0/6%)]'
  const option =
    'px-2 py-[0.4375rem] rounded-[0.4375rem] focus:bg-[var(--aku-muted)] hover:bg-[var(--aku-muted)] checked:font-medium [&::checkmark]:order-1 [&::checkmark]:ms-auto'
</script>

<select
  data-akukui="basic"
  data-slot="select"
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
