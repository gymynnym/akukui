<script lang="ts">
  import type { Snippet } from 'svelte'
  type Props = { label: string; children?: Snippet }
  let { label, children }: Props = $props()
  const triggerClass =
    'inline-flex h-9 cursor-pointer items-center justify-center rounded-[var(--aku-radius-md)] border border-[color-mix(in_oklab,var(--aku-border),var(--aku-foreground)_6%)] bg-[var(--aku-outline-bg)] px-2.5 text-sm font-medium text-[var(--aku-foreground)] hover:bg-[var(--aku-outline-hover)] outline-none focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[var(--aku-ring)]/50 [background-image:linear-gradient(to_bottom,transparent_35%,var(--aku-button-shade))] shadow-[inset_0_1px_0_var(--aku-button-highlight),inset_0_-2px_0_var(--aku-button-shade),0_1px_2px_var(--aku-button-drop)]'
  const panelClass =
    'rounded-[var(--aku-radius-md)] outline-none max-w-[calc(100vw-2rem)] bg-[var(--aku-popover)] text-sm text-[var(--aku-foreground)] [background-image:linear-gradient(to_bottom,transparent_55%,var(--aku-surface-shade))] shadow-[inset_0_1px_0_var(--aku-surface-highlight),0_0_0_1px_var(--aku-surface-outline),0_2px_4px_-1px_var(--aku-surface-near),0_16px_32px_-10px_var(--aku-surface-far)] w-72 p-4 fixed inset-auto m-0 border-0 origin-top transition-[scale,opacity,display,overlay] transition-discrete duration-150 ease-[var(--aku-ease-out)] not-open:opacity-0 starting:open:opacity-0 motion-safe:not-open:scale-95 motion-safe:starting:open:scale-95'
  const id = $props.id()
  function setup(root: HTMLElement) {
    const trigger = root.querySelector<HTMLElement>('[data-trigger]')!
    const panel = root.querySelector<HTMLElement>('[popover]')!
    function position() {
      const bounds = trigger.getBoundingClientRect()
      const width = panel.offsetWidth
      const height = panel.offsetHeight
      const above = bounds.bottom + height + 12 > innerHeight && bounds.top > height + 12
      const top = above ? bounds.top - height - 4 : bounds.bottom + 4
      panel.style.top = Math.max(8, Math.min(top, innerHeight - height - 8)) + 'px'
      panel.style.left =
        Math.max(8, Math.min(bounds.left + (bounds.width - width) / 2, innerWidth - width - 8)) + 'px'
      panel.style.transformOrigin = above ? 'bottom' : 'top'
    }
    panel.addEventListener('toggle', () => {
      if (panel.matches(':popover-open')) {
        position()
        window.addEventListener('resize', position)
        document.addEventListener('scroll', position, true)
      } else cleanup()
    })
    function cleanup() {
      window.removeEventListener('resize', position)
      document.removeEventListener('scroll', position, true)
    }

    return cleanup
  }
</script>

<div data-akukui="tactile" {@attach setup} data-slot="popover" class="inline-flex">
  <button type="button" data-trigger class={triggerClass} popovertarget={id}>{label}</button>
  <div popover="auto" {id} data-slot="popover-content" class={panelClass}>{@render children?.()}</div>
</div>
