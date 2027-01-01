import { Dialog, DialogClose } from '../../../../registry/styles/basic/react/components/dialog'
import { Command } from 'cmdk'
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  CornerDownLeft,
  FileText,
  Hash,
  Palette,
  Search as SearchIcon,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState, type RefObject } from 'react'

const kbdClass =
  'inline-flex items-center justify-center min-w-5 h-5 px-1 font-[var(--__sl-font-mono)] text-[0.6875rem]/none font-normal text-[var(--sl-color-gray-3)] bg-[var(--sl-color-bg)] border border-[var(--sl-color-hairline)] rounded-[0.3125rem] shadow-[0_1px_1px_rgb(0_0_0/4%)]'

interface Page {
  url: string
  title: string
  description: string
}

interface Match {
  url: string
  title: string
  section?: string
}

export interface SearchLabels {
  trigger: string
  title: string
  placeholder: string
  close: string
  searching: string
  empty: string
  results: string
  navigate: string
  open: string
}

interface SearchProps {
  pages: Page[]
  groups: { name: string; links: Match[] }[]
  labels: SearchLabels
}

const icons: Record<string, typeof FileText> = {
  '/installation/': BookOpen,
  '/theming/': Palette,
}

function normalizeRoute(url: string) {
  return url.replace(/^\/(en|ko|ja)(?=\/)/, '') || '/'
}

interface SearchHit {
  data: () => Promise<{
    url: string
    meta: { title: string }
    sub_results: { url: string; title: string }[]
  }>
}

async function searchIndex(query: string) {
  const path = import.meta.env.BASE_URL + 'pagefind/pagefind.js'
  const index = await import(/* @vite-ignore */ path)
  const { results }: { results: SearchHit[] } = await index.search(query)
  const hits = await Promise.all(results.slice(0, 8).map((result) => result.data()))
  return hits.flatMap(({ url, meta, sub_results }) => [
    { url, title: meta.title },
    ...sub_results
      .filter((item) => item.url.includes('#') && item.title !== meta.title)
      .map((item) => ({ url: item.url, title: meta.title, section: item.title })),
  ])
}

function Results({
  pages,
  groups,
  labels,
  close,
  input,
}: SearchProps & { close: () => void; input: RefObject<HTMLInputElement | null> }) {
  const [query, setQuery] = useState('')
  const [matches, setMatches] = useState<Match[]>([])
  const [loading, setLoading] = useState(false)
  const term = query.trim().toLowerCase()

  useEffect(() => {
    if (!term || import.meta.env.DEV) {
      setLoading(false)
      return
    }
    let active = true
    setLoading(true)
    const timer = setTimeout(async () => {
      try {
        const items = await searchIndex(term)
        if (active) setMatches(items)
      } catch {
        if (active) setMatches([])
      } finally {
        if (active) setLoading(false)
      }
    }, 100)
    return () => {
      active = false
      clearTimeout(timer)
    }
  }, [term])

  const direct = pages.filter((page) => page.title.toLowerCase().includes(term))
  const fallback = pages.filter((page) => page.description.toLowerCase().includes(term))
  const items = new Map<string, Match>()
  for (const item of [...direct, ...matches, ...fallback]) {
    if (!items.has(item.url)) items.set(item.url, item)
  }

  function result({ url, title, section }: Match) {
    const route = normalizeRoute(url)
    const hideIcon = !section && (route.startsWith('/components/') || route.startsWith('/effects/'))
    const Icon = hideIcon ? null : section ? Hash : (icons[route] ?? FileText)
    return (
      <Command.Item
        key={url}
        value={url}
        aria-label={section ? title + ' / ' + section : title}
        className="group flex min-h-10 cursor-pointer items-center gap-2.5 rounded-lg p-2.5 text-[var(--sl-color-white)] aria-selected:bg-[var(--sl-color-gray-6)] [&_svg]:shrink-0 [&_svg]:text-[var(--sl-color-gray-3)]"
        onSelect={() => {
          close()
          window.location.assign(url)
        }}
      >
        {Icon ? <Icon size={16} /> : null}
        {section && <span className="shrink-0 text-[var(--sl-color-gray-3)]">{title} /</span>}
        <span>{section ?? title}</span>
        <CornerDownLeft className="ms-auto opacity-0 group-aria-selected:opacity-100" size={15} />
      </Command.Item>
    )
  }

  return (
    <Command label={labels.title} shouldFilter={false} loop>
      <div className="flex h-14 items-center gap-2.5 border-b border-[var(--sl-color-hairline)] ps-4 pe-3 text-[var(--sl-color-gray-3)]">
        <SearchIcon size={19} />
        <Command.Input
          ref={input}
          placeholder={labels.placeholder}
          value={query}
          className="min-w-0 flex-1 border-0 bg-transparent p-0 font-[inherit] text-base text-[var(--sl-color-white)] outline-none placeholder:text-[var(--sl-color-gray-3)]"
          onValueChange={(value) => {
            if (value.trim().toLowerCase() !== term) setMatches([])
            setQuery(value)
          }}
        />
        <DialogClose
          aria-label={labels.close}
          className="grid h-8 min-w-8 cursor-pointer place-items-center border-0 bg-transparent p-0 text-inherit"
        >
          <kbd className={`${kbdClass} max-[49.999rem]:hidden`}>Esc</kbd>
          <X size={18} className="hidden max-[49.999rem]:block" />
        </DialogClose>
      </div>
      <Command.List
        label={labels.title}
        className="max-h-[min(51dvh,23rem)] scroll-p-2 overflow-y-auto overscroll-contain p-2 [&_[cmdk-group]+[cmdk-group]]:mt-1 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium"
      >
        {term ? (
          <>
            <Command.Empty className="px-4 py-12 text-center">
              {loading ? labels.searching : labels.empty}
            </Command.Empty>
            {items.size > 0 && (
              <Command.Group heading={labels.results}>{Array.from(items.values(), result)}</Command.Group>
            )}
          </>
        ) : (
          groups.map(({ name, links }) => (
            <Command.Group key={name} heading={name}>
              {links.map(result)}
            </Command.Group>
          ))
        )}
      </Command.List>
      <div
        className="flex items-center gap-1.5 border-t border-[var(--sl-color-hairline)] bg-[var(--sl-color-gray-7)] px-4 py-2.5 text-xs text-[var(--sl-color-gray-3)] max-[49.999rem]:hidden"
        aria-hidden="true"
      >
        <kbd className={kbdClass}>
          <ArrowUp size={12} />
        </kbd>
        <kbd className={kbdClass}>
          <ArrowDown size={12} />
        </kbd>{' '}
        {labels.navigate}
        <kbd className={`${kbdClass} ms-2.5`}>
          <CornerDownLeft size={12} />
        </kbd>{' '}
        {labels.open}
      </div>
    </Command>
  )
}

export default function Search({ pages, groups, labels }: SearchProps) {
  const input = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const [modifierKey, setModifierKey] = useState('Ctrl')
  useEffect(() => {
    const platform = navigator.platform || navigator.userAgent
    if (/Mac|iPhone|iPad|iPod/i.test(platform)) setModifierKey('⌘')
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && !event.repeat) {
        event.preventDefault()
        setOpen((value) => !value)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])
  return (
    <Dialog
      label={labels.title}
      title={labels.title}
      open={open}
      onOpenChange={setOpen}
      layout="custom"
      popupProps={{ className: 'search-panel', initialFocus: input }}
      triggerProps={{
        className:
          "relative flex size-[var(--sl-menu-button-size)] cursor-pointer items-center justify-center gap-2 rounded-[0.625rem] border border-transparent bg-transparent p-0 font-[var(--__sl-font-mono)] text-[0.8125rem]/[1.4] font-normal text-[var(--sl-color-gray-2)] [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sl-color-white)] active:bg-[var(--sl-color-gray-6)] aria-expanded:bg-[var(--sl-color-gray-6)] motion-safe:transition-colors motion-safe:duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[color-mix(in_srgb,var(--sl-color-white)_7%,var(--sl-color-bg))] max-[49.999rem]:after:absolute max-[49.999rem]:after:-inset-[5px] max-[49.999rem]:after:rounded-[inherit] max-[49.999rem]:after:content-[''] min-[50rem]:h-[2.125rem] min-[50rem]:w-max min-[50rem]:min-w-56 min-[50rem]:border-[var(--sl-color-hairline)] min-[50rem]:ps-2.5 min-[50rem]:pe-1.5 min-[50rem]:whitespace-nowrap min-[50rem]:text-[var(--sl-color-gray-3)]",
        'aria-keyshortcuts': 'Control+K Meta+K',
        children: (
          <>
            <SearchIcon size={16} strokeWidth={1.8} />
            <span className="max-[49.999rem]:hidden">{labels.trigger}</span>
            <span className="ms-auto hidden items-center gap-1 min-[50rem]:inline-flex">
              <kbd
                className={`${kbdClass} border-transparent bg-[var(--sl-color-gray-6)] px-1.5 text-[var(--sl-color-gray-2)] shadow-none`}
              >
                {modifierKey}
              </kbd>
              <kbd
                className={`${kbdClass} border-transparent bg-[var(--sl-color-gray-6)] px-1.5 text-[var(--sl-color-gray-2)] shadow-none`}
              >
                K
              </kbd>
            </span>
          </>
        ),
      }}
    >
      <Results pages={pages} groups={groups} labels={labels} input={input} close={() => setOpen(false)} />
    </Dialog>
  )
}
