<script lang="ts">
  import type { Snippet } from 'svelte'
  type Props = { label: string; title: string; closeLabel?: string; class?: string; children?: Snippet }
  let { label, title, closeLabel = 'Close', class: className, children }: Props = $props()
  const triggerClass =
    'inline-flex items-center min-h-[2.125rem] px-3 border border-[var(--aku-border)] rounded-[var(--aku-radius-md)] text-[var(--aku-foreground)] bg-[var(--aku-background)] [font-family:var(--aku-sans)] text-[0.8125rem]/[1.25] font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--aku-muted)]'
  const panelClass =
    'box-border fixed z-50 inset-x-0 top-[min(16dvh,9rem)] bottom-auto my-0 mx-auto w-[min(35rem,calc(100%-2rem))] max-h-[82dvh] overflow-y-auto border border-[var(--aku-border)] rounded-2xl bg-[var(--aku-background)] text-[var(--aku-foreground)] p-6 [font-family:var(--aku-sans)] text-sm/normal font-normal shadow-[0_16px_56px_rgb(0_0_0/16%),0_4px_12px_rgb(0_0_0/6%)] outline-none origin-center [transition:opacity_150ms_ease,transform_200ms_cubic-bezier(0.23,1,0.32,1)] max-[49.999rem]:top-4 max-[49.999rem]:max-h-[calc(100dvh-2rem)] backdrop:bg-[light-dark(rgb(0_0_0/24%),rgb(0_0_0/60%))] backdrop:backdrop-blur-[3px] backdrop:transition-opacity backdrop:duration-150 backdrop:ease-[ease] starting:open:backdrop:opacity-0 motion-safe:starting:open:opacity-0 motion-safe:starting:open:[transform:scale(0.96)_translateY(-6px)]'
  const closeClass =
    'absolute top-4 end-4 size-8 p-0 border-0 rounded-[var(--aku-radius-sm)] bg-transparent text-[var(--aku-muted-foreground)] [font-family:var(--aku-sans)] text-xl/none font-normal cursor-pointer hover:bg-[var(--aku-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)]'
  const id = $props.id()
  function setup(root: HTMLElement) {
    const dialog = root.querySelector('dialog')!
    root.querySelector('button')!.addEventListener('click', () => dialog.showModal())
    dialog.querySelector(':scope > [data-close]')!.addEventListener('click', () => dialog.close())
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

<div data-akukui="basic" {@attach setup} data-slot="dialog" class={['inline-flex', className]}>
  <button type="button" aria-haspopup="dialog" data-slot="dialog-trigger" class={triggerClass}>
    {label}
  </button>
  <dialog aria-labelledby={id} data-slot="dialog-content" data-akukui="basic" class={panelClass}>
    <h2
      {id}
      data-slot="dialog-title"
      class="m-0 mb-4 pe-8 [font-family:var(--aku-sans)] text-lg/normal font-medium"
    >
      {title}
    </h2>
    {@render children?.()}
    <button type="button" data-close data-slot="dialog-close" aria-label={closeLabel} class={closeClass}>
      ×
    </button>
  </dialog>
</div>
