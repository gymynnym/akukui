<script lang="ts">
  import type { Snippet } from 'svelte'
  type Props = { label: string; href: string; children?: Snippet }
  let { label, href, children }: Props = $props()
  const triggerClass =
    'cursor-pointer text-sm font-medium text-[var(--aku-primary)] underline-offset-4 hover:underline'
  const panelClass =
    'rounded-[var(--aku-radius-lg)] outline-none max-w-[calc(100vw-2rem)] bg-[var(--aku-popover)] text-sm text-[var(--aku-foreground)] [background-image:linear-gradient(to_bottom,transparent_55%,var(--aku-surface-shade))] shadow-[inset_0_1px_0_var(--aku-surface-highlight),0_0_0_1px_var(--aku-surface-outline),0_2px_4px_-1px_var(--aku-surface-near),0_16px_32px_-10px_var(--aku-surface-far)] w-64 p-4 fixed inset-auto m-0 border-0 origin-top transition-[scale,opacity,display,overlay] transition-discrete duration-150 ease-[var(--aku-ease-out)] not-open:opacity-0 starting:open:opacity-0 motion-safe:not-open:scale-95 motion-safe:starting:open:scale-95'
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

<div data-akukui="tactile" {@attach setup} data-slot="hover-card" class="inline-flex">
  <a {href} data-trigger class={triggerClass}>{label}</a>
  <div popover="auto" {id} data-slot="hover-card-content" class={panelClass}>{@render children?.()}</div>
</div>
