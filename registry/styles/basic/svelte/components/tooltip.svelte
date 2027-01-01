<script lang="ts">
  import type { Snippet } from 'svelte'
  type Props = { label: string; children?: Snippet; class?: string }
  let { label, children, class: className }: Props = $props()
  const id = $props.id()
  const triggerClass =
    'inline-flex min-h-9 cursor-pointer items-center justify-center rounded-[var(--aku-radius-md)] border border-[var(--aku-border)] bg-[var(--aku-background)] px-3.5 py-2 font-[family-name:var(--aku-sans)] text-sm/[1.25] font-medium text-[var(--aku-foreground)] [transition:background-color_var(--aku-transition)] hover:bg-[var(--aku-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)] aria-expanded:bg-[var(--aku-muted)] data-popup-open:bg-[var(--aku-muted)] motion-reduce:transition-none'
  const panelClass =
    'pointer-events-none fixed inset-auto m-0 box-border w-max max-w-[min(18rem,calc(100vw_-_1rem))] max-h-[min(var(--available-height,100dvh),calc(100dvh_-_1rem))] overflow-visible rounded-[var(--aku-radius-sm)] border-0 bg-[var(--aku-primary)] px-2.5 py-1.5 text-start font-[family-name:var(--aku-sans)] text-xs/[1.4] font-medium text-[var(--aku-primary-foreground)] shadow-[0_4px_16px_#00000014,0_1px_3px_#0000000a] wrap-anywhere after:absolute after:left-[calc(var(--aku-arrow)_-_0.25rem)] after:size-2 after:rotate-45 after:bg-[inherit] data-[side=top]:after:-bottom-1 data-[side=bottom]:after:-top-1'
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

<div data-akukui="basic" {@attach setup} data-slot="tooltip" class={['inline-flex max-w-full', className]}>
  <button
    type="button"
    data-trigger
    data-akukui="basic"
    data-aku-trigger=""
    aria-describedby={id}
    class={triggerClass}
  >
    {label}
  </button>
  <div
    popover="auto"
    {id}
    data-akukui="basic"
    data-slot="tooltip-content"
    data-aku-popup=""
    role="tooltip"
    class={panelClass}
  >
    {@render children?.()}
  </div>
</div>
