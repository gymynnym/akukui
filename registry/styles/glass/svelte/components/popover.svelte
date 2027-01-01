<script lang="ts">
  import type { Snippet } from 'svelte'
  type Props = { label: string; class?: string; children?: Snippet }
  let { label, class: className, children }: Props = $props()
  const triggerClass =
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border bg-background/45 shadow-xs backdrop-blur-xs hover:bg-accent/60 hover:text-accent-foreground dark:border-input dark:bg-input/25 dark:hover:bg-input/45 h-9 px-4 py-2 has-[>svg]:px-3"
  const panelClass =
    'fixed inset-auto m-0 max-w-[calc(100vw-1rem)] max-h-[calc(100dvh-1rem)] overflow-auto z-50 w-72 origin-top rounded-md border bg-popover/50 p-4 text-popover-foreground shadow-md backdrop-blur-xs outline-hidden data-[state=closed]:pointer-events-none'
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
      panel.dataset.side = above ? 'top' : 'bottom'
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

<div data-akukui="glass" {@attach setup} data-slot="popover" class={['inline-flex max-w-full', className]}>
  <button
    type="button"
    data-trigger
    data-akukui="glass"
    data-aku-trigger=""
    popovertarget={id}
    class={triggerClass}
  >
    {label}
  </button>
  <div
    popover="auto"
    {id}
    data-akukui="glass"
    data-slot="popover-content"
    data-aku-popup=""
    class={panelClass}
  >
    {@render children?.()}
  </div>
</div>
