<script lang="ts">
  import type { Snippet } from 'svelte'
  type Props = { label: string; title: string; closeLabel?: string; children?: Snippet }
  let { label, title, closeLabel = 'Close', children }: Props = $props()
  const triggerClass =
    'inline-flex h-9 cursor-pointer items-center justify-center rounded-[var(--aku-radius-md)] border border-[color-mix(in_oklab,var(--aku-border),var(--aku-foreground)_6%)] bg-[var(--aku-outline-bg)] px-2.5 text-sm font-medium text-[var(--aku-foreground)] hover:bg-[var(--aku-outline-hover)] outline-none focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[var(--aku-ring)]/50 [background-image:linear-gradient(to_bottom,transparent_35%,var(--aku-button-shade))] shadow-[inset_0_1px_0_var(--aku-button-highlight),inset_0_-2px_0_var(--aku-button-shade),0_1px_2px_var(--aku-button-drop)] motion-safe:transition-[scale,translate] duration-280 ease-[var(--aku-press-spring)] motion-safe:active:translate-y-px motion-safe:active:scale-[0.975] active:duration-[80ms] active:shadow-[inset_0_1px_3px_rgb(0_0_0/0.2)]'
  const closeClass =
    'absolute top-4 right-4 inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--aku-radius-md)] border-0 bg-transparent text-xl hover:bg-[var(--aku-muted)] outline-none focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[var(--aku-ring)]/50'
  const panelClass =
    'fixed inset-0 m-auto h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-[var(--aku-radius-xl)] border-0 p-6 outline-none bg-[var(--aku-popover)] text-sm text-[var(--aku-foreground)] [background-image:linear-gradient(to_bottom,transparent_55%,var(--aku-surface-shade))] shadow-[inset_0_1px_0_var(--aku-surface-highlight),0_0_0_1px_var(--aku-surface-outline),0_4px_8px_-2px_var(--aku-surface-near),0_28px_64px_-16px_var(--aku-surface-far)] backdrop:bg-black/10 backdrop:backdrop-blur-xs transition-[opacity,transform,filter,display,overlay] transition-discrete duration-160 open:duration-280 ease-[var(--aku-ease-out)] not-open:opacity-0 starting:open:opacity-0 motion-safe:starting:open:[transform:translateY(10px)_scale(0.96)] motion-safe:starting:open:blur-[3px] motion-safe:not-open:[transform:translateY(4px)_scale(0.98)] motion-reduce:duration-150 backdrop:transition-[opacity,display,overlay] backdrop:transition-discrete backdrop:duration-240 starting:open:backdrop:opacity-0 not-open:backdrop:opacity-0'
  const id = $props.id()
  function setup(root: HTMLElement) {
    const dialog = root.querySelector('dialog')!
    root.querySelector('button')!.addEventListener('click', () => dialog.showModal())
    dialog.querySelector('[data-close]')!.addEventListener('click', () => dialog.close())
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return
      const rect = dialog.getBoundingClientRect()
      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
        dialog.close()
    })
  }
</script>

<div data-akukui="tactile" {@attach setup} data-slot="dialog" class="inline-flex">
  <button type="button" aria-haspopup="dialog" class={triggerClass}>{label}</button>
  <dialog aria-labelledby={id} data-slot="dialog-content" class={panelClass}>
    <h2 {id} class="m-0 mb-6 pr-8 text-sm font-medium leading-none">{title}</h2>
    {@render children?.()}
    <button type="button" data-close class={closeClass} aria-label={closeLabel}>×</button>
  </dialog>
</div>
