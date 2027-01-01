<script lang="ts">
  import type { Snippet } from 'svelte'
  type Props = { label: string; class?: string; children?: Snippet }
  let { label, class: className, children }: Props = $props()
  const triggerClass =
    'inline-flex items-center justify-center min-h-9 px-3.5 py-2 border border-[var(--aku-border)] rounded-[var(--aku-radius-md)] bg-[var(--aku-background)] text-[var(--aku-foreground)] [font-family:var(--aku-sans)] text-sm/[1.25] font-medium cursor-pointer [transition:background-color_var(--aku-transition)] motion-reduce:transition-none aria-expanded:bg-[var(--aku-muted)] data-popup-open:bg-[var(--aku-muted)] [@media(hover:hover)]:hover:bg-[var(--aku-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)]'
  const panelClass =
    'fixed inset-auto m-0 box-border w-72 max-w-[min(var(--available-width,100vw),calc(100vw-1rem))] max-h-[min(var(--available-height,100dvh),calc(100dvh-1rem))] overflow-auto p-4 border border-[var(--aku-border)] rounded-[var(--aku-radius-lg)] bg-[var(--aku-background)] text-[var(--aku-foreground)] shadow-[0_4px_16px_#00000014,0_1px_3px_#0000000a] [font-family:var(--aku-sans)] text-sm/normal font-normal text-start [overflow-wrap:anywhere]'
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

<div data-akukui="basic" {@attach setup} data-slot="popover" class={['inline-flex max-w-full', className]}>
  <button
    type="button"
    data-trigger
    data-akukui="basic"
    data-aku-trigger=""
    popovertarget={id}
    class={triggerClass}
  >
    {label}
  </button>
  <div
    popover="auto"
    {id}
    data-akukui="basic"
    data-slot="popover-content"
    data-aku-popup=""
    class={panelClass}
  >
    {@render children?.()}
  </div>
</div>
