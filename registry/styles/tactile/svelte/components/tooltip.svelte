<script lang="ts">
  import type { Snippet } from 'svelte'
  type Props = { label: string; children?: Snippet }
  let { label, children }: Props = $props()
  const triggerClass =
    'inline-flex h-9 cursor-pointer items-center justify-center rounded-[var(--aku-radius-md)] border border-[color-mix(in_oklab,var(--aku-border),var(--aku-foreground)_6%)] bg-[var(--aku-outline-bg)] px-2.5 text-sm font-medium text-[var(--aku-foreground)] hover:bg-[var(--aku-outline-hover)] outline-none focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[var(--aku-ring)]/50 [background-image:linear-gradient(to_bottom,transparent_35%,var(--aku-button-shade))] shadow-[inset_0_1px_0_var(--aku-button-highlight),inset_0_-2px_0_var(--aku-button-shade),0_1px_2px_var(--aku-button-drop)]'
  const panelClass =
    'after:absolute after:left-[var(--aku-arrow)] after:size-2 after:-translate-x-1/2 after:rotate-45 after:rounded-[1px] after:bg-[var(--aku-foreground)] data-[side=top]:after:-bottom-1 data-[side=bottom]:after:-top-1 overflow-visible w-fit max-w-[min(20rem,calc(100vw-1rem))] rounded-[var(--aku-radius-md)] bg-[var(--aku-foreground)] px-3 py-1.5 text-[0.8125rem]/[1.125rem] text-[var(--aku-background)] shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_4px_12px_-4px_var(--aku-surface-far)] fixed inset-auto m-0 border-0 origin-top transition-[scale,opacity,display,overlay] transition-discrete duration-150 ease-[var(--aku-ease-out)] not-open:opacity-0 starting:open:opacity-0 motion-safe:not-open:scale-95 motion-safe:starting:open:scale-95'
  const id = $props.id()
  function setup(root: HTMLElement) {
    const trigger = root.querySelector<HTMLElement>('[data-trigger]')!
    const panel = root.querySelector<HTMLElement>('[popover]')!
    function position() {
      const bounds = trigger.getBoundingClientRect()
      const width = panel.offsetWidth
      const height = panel.offsetHeight
      const above = bounds.top > height + 12
      const top = above ? bounds.top - height - 4 : bounds.bottom + 4
      panel.style.top = Math.max(8, Math.min(top, innerHeight - height - 8)) + 'px'
      panel.style.left =
        Math.max(8, Math.min(bounds.left + (bounds.width - width) / 2, innerWidth - width - 8)) + 'px'
      panel.style.transformOrigin = above ? 'bottom' : 'top'
      panel.dataset.side = above ? 'top' : 'bottom'
      const center = bounds.left + bounds.width / 2 - panel.offsetLeft
      panel.style.setProperty('--aku-arrow', Math.max(8, Math.min(width - 8, center)) + 'px')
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

    let timer: ReturnType<typeof setTimeout>
    function show() {
      clearTimeout(timer)
      panel.showPopover()
      position()
    }
    function hide() {
      clearTimeout(timer)
      timer = setTimeout(() => panel.hidePopover(), 120)
    }
    root.addEventListener('pointerenter', show)
    root.addEventListener('pointerleave', hide)
    root.addEventListener('focusin', show)
    root.addEventListener('focusout', (event) => {
      if (!root.contains(event.relatedTarget as Node | null)) hide()
    })

    return () => {
      cleanup()
      clearTimeout(timer)
    }
  }
</script>

<div data-akukui="tactile" {@attach setup} data-slot="tooltip" class="inline-flex">
  <button type="button" data-trigger class={triggerClass} aria-describedby={id}>{label}</button>
  <div popover="auto" {id} data-slot="tooltip-content" role="tooltip" class={panelClass}>
    {@render children?.()}
  </div>
</div>
