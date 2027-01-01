<script lang="ts">
  import type { Snippet } from 'svelte'
  type Props = { label: string; title: string; closeLabel?: string; class?: string; children?: Snippet }
  let { label, title, closeLabel = 'Close', class: className, children }: Props = $props()
  const triggerClass =
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border bg-background/45 shadow-xs backdrop-blur-xs hover:bg-accent/60 hover:text-accent-foreground dark:border-input dark:bg-input/25 dark:hover:bg-input/45 h-9 px-4 py-2 has-[>svg]:px-3"
  const panelClass =
    'fixed top-[50%] left-[50%] z-50 open:grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border bg-background/75 p-6 shadow-lg backdrop-blur-sm outline-none transition-[opacity,scale] duration-200 starting:open:opacity-0 starting:open:scale-95 motion-reduce:transition-none sm:max-w-lg m-0 max-h-[calc(100dvh-2rem)] overflow-auto backdrop:bg-black/50 backdrop:backdrop-blur-xs backdrop:transition-opacity backdrop:duration-200 starting:open:backdrop:opacity-0'
  const closeClass =
    "absolute top-4 right-4 rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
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

<div data-akukui="glass" {@attach setup} data-slot="dialog" class={['inline-flex', className]}>
  <button type="button" aria-haspopup="dialog" data-slot="dialog-trigger" class={triggerClass}>
    {label}
  </button>
  <dialog aria-labelledby={id} data-slot="dialog-content" data-akukui="glass" class={panelClass}>
    <h2 {id} data-slot="dialog-title" class="text-lg leading-none font-semibold text-center sm:text-left">
      {title}
    </h2>
    {@render children?.()}
    <button type="button" data-close data-slot="dialog-close" aria-label={closeLabel} class={closeClass}>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
      >
        <path d="M18 6 6 18M6 6l12 12" />
      </svg>
    </button>
  </dialog>
</div>
