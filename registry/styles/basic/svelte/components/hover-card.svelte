<script lang="ts">
  import type { Snippet } from 'svelte'
  type Props = { label: string; href: string; children?: Snippet; class?: string }
  let { label, href, children, class: className }: Props = $props()
  const id = $props.id()
  const triggerClass =
    'rounded-[var(--aku-radius-sm)] font-[family-name:var(--aku-sans)] text-sm/[1.5] font-medium text-[var(--aku-foreground)] underline underline-offset-[0.25rem] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)]'
  const panelClass =
    'fixed inset-auto m-0 box-border w-72 max-w-[min(var(--available-width,100vw),calc(100vw_-_1rem))] max-h-[min(var(--available-height,100dvh),calc(100dvh_-_1rem))] overflow-auto rounded-[var(--aku-radius-lg)] border border-[var(--aku-border)] bg-[var(--aku-background)] p-4 text-start font-[family-name:var(--aku-sans)] text-sm/[1.5] font-normal text-[var(--aku-foreground)] shadow-[0_4px_16px_#00000014,0_1px_3px_#0000000a] wrap-anywhere'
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

<div data-akukui="basic" {@attach setup} data-slot="hover-card" class={['inline-flex max-w-full', className]}>
  <a {href} data-trigger class={triggerClass}>{label}</a>
  <div
    popover="auto"
    {id}
    data-akukui="basic"
    data-slot="hover-card-content"
    data-aku-popup=""
    class={panelClass}
  >
    {@render children?.()}
  </div>
</div>
