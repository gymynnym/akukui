'use client'

import { Dialog } from '@base-ui/react/dialog'
import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type Dispatch,
  type SetStateAction,
} from 'react'

type SidebarContextValue = {
  id: string
  state: 'expanded' | 'collapsed'
  open: boolean
  setOpen: Dispatch<SetStateAction<boolean>>
  isMobile: boolean
  openMobile: boolean
  setOpenMobile: Dispatch<SetStateAction<boolean>>
  toggleSidebar: () => void
}
const SidebarContext = createContext<SidebarContextValue | null>(null)

export function useSidebar() {
  const value = useContext(SidebarContext)
  if (!value) throw new Error('Wrap the sidebar and its trigger in SidebarProvider.')
  return value
}

export type SidebarProviderProps = ComponentProps<'div'> & {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}
export function SidebarProvider({
  defaultOpen = true,
  open: controlled,
  onOpenChange,
  className,
  children,
  ...props
}: SidebarProviderProps) {
  const id = useId()
  const [internal, setInternal] = useState(defaultOpen)
  const [openMobile, setOpenMobile] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const open = controlled ?? internal
  const setOpen = useCallback<SidebarContextValue['setOpen']>(
    (value) => {
      const next = typeof value === 'function' ? value(open) : value
      if (controlled === undefined) setInternal(next)
      onOpenChange?.(next)
    },
    [open, controlled, onOpenChange],
  )
  const toggleSidebar = useCallback(() => {
    if (root.current?.querySelector('[data-slot="sidebar"][data-mode="none"]')) return
    if (isMobile) setOpenMobile((current) => !current)
    else setOpen((current) => !current)
  }, [isMobile, setOpen])
  useEffect(() => {
    const media = matchMedia('(width < 48rem)')
    const sync = () => {
      setIsMobile(media.matches)
      setOpenMobile(false)
    }
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.altKey ||
        !(event.metaKey || event.ctrlKey) ||
        event.key.toLowerCase() !== 'b'
      )
        return
      if (
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable || event.target.closest('input, textarea, select'))
      )
        return
      if (
        !root.current?.getClientRects().length ||
        root.current.querySelector('[data-slot="sidebar"][data-mode="none"]')
      )
        return
      event.preventDefault()
      toggleSidebar()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toggleSidebar])
  return (
    <SidebarContext.Provider
      value={{
        id,
        state: open ? 'expanded' : 'collapsed',
        open,
        setOpen,
        isMobile,
        openMobile,
        setOpenMobile,
        toggleSidebar,
      }}
    >
      <div
        {...props}
        ref={root}
        data-akukui="tactile"
        data-slot="sidebar-wrapper"
        className={[
          'group/sidebar-wrapper flex w-full min-w-0 min-h-[var(--sidebar-height,100svh)] bg-[var(--aku-background)] text-sm text-[var(--aku-foreground)] has-[[data-variant=inset]]:bg-[var(--aku-sidebar)]',
          className,
        ].join(' ')}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  )
}

const panelClass =
  'flex h-full min-h-0 flex-col bg-[var(--aku-sidebar)] text-sm text-[var(--aku-foreground)] group-data-[variant=sidebar]/sidebar:group-data-[side=left]/sidebar:border-r group-data-[variant=sidebar]/sidebar:group-data-[side=right]/sidebar:border-l border-[var(--aku-sidebar-border)] shadow-[0_1px_3px_var(--aku-panel-far)] group-data-[variant=floating]/sidebar:m-2 group-data-[variant=floating]/sidebar:rounded-[var(--aku-radius-xl)] group-data-[variant=floating]/sidebar:border group-data-[variant=floating]/sidebar:shadow-[inset_0_1px_0_var(--aku-surface-highlight),0_2px_5px_var(--aku-panel-far)]'

export type SidebarProps = ComponentProps<'aside'> & {
  side?: 'left' | 'right'
  variant?: 'sidebar' | 'floating' | 'inset'
  collapsible?: 'offcanvas' | 'icon' | 'none'
  closeLabel?: string
}
export function Sidebar({
  side = 'left',
  variant = 'sidebar',
  collapsible = 'offcanvas',
  closeLabel = 'Close sidebar',
  className,
  children,
  'aria-label': label = 'Sidebar',
  ...props
}: SidebarProps) {
  const { id, open, isMobile, openMobile, setOpenMobile } = useSidebar()
  if (isMobile && collapsible !== 'none')
    return (
      <Dialog.Root open={openMobile} onOpenChange={setOpenMobile}>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/30 motion-safe:transition-opacity data-starting-style:opacity-0 data-ending-style:opacity-0" />
          <Dialog.Popup
            id={id}
            data-akukui="tactile"
            data-slot="sidebar"
            data-side={side}
            data-mobile="true"
            className="fixed inset-y-0 m-0 h-dvh max-h-none w-[var(--sidebar-width-mobile,18rem)] max-w-[calc(100vw-3rem)] overflow-hidden border-0 bg-[var(--aku-sidebar)] p-0 text-[var(--aku-foreground)] shadow-xl data-[side=left]:left-0 data-[side=left]:right-auto data-[side=right]:right-0 data-[side=right]:left-auto motion-safe:transition-[translate,display,overlay] motion-safe:transition-discrete motion-safe:duration-200 motion-safe:ease-[var(--aku-ease-out)] z-50 outline-none data-[side=left]:data-starting-style:-translate-x-full data-[side=left]:data-ending-style:-translate-x-full data-[side=right]:data-starting-style:translate-x-full data-[side=right]:data-ending-style:translate-x-full"
          >
            <Dialog.Title className="sr-only">{label}</Dialog.Title>
            <aside
              {...props}
              aria-label={label}
              className={[
                panelClass,
                '[&_[data-slot=sidebar-header]]:pr-12 [&_[data-slot=sidebar-header]]:min-h-12 [&:not(:has([data-slot=sidebar-header]))]:pt-12',
                className,
              ].join(' ')}
              onClick={(event) => {
                props.onClick?.(event)
                if (
                  !event.defaultPrevented &&
                  (event.target as Element).closest(
                    'a[href], [data-slot=sidebar-menu-button]:not([aria-expanded])',
                  )
                )
                  setOpenMobile(false)
              }}
            >
              {children}
            </aside>
            <Dialog.Close
              aria-label={closeLabel}
              className="absolute top-2 right-2 inline-flex size-9 items-center justify-center text-xl cursor-pointer rounded-[var(--aku-radius-md)] border-0 bg-transparent text-[var(--aku-foreground)] hover:bg-[var(--aku-sidebar-accent)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--aku-ring)] motion-safe:transition-[background-color,scale] motion-safe:active:scale-95"
            >
              ×
            </Dialog.Close>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    )
  const collapsed = !open && collapsible !== 'none'
  return (
    <aside
      {...props}
      id={id}
      aria-label={label}
      data-slot="sidebar"
      data-sidebar="sidebar"
      data-state={collapsed ? 'collapsed' : 'expanded'}
      data-mode={collapsible}
      data-collapsible={collapsed ? collapsible : ''}
      data-side={side}
      data-variant={variant}
      inert={collapsed && collapsible === 'offcanvas'}
      className={[
        'group/sidebar sticky top-0 flex h-[var(--sidebar-height,100svh)] w-[var(--sidebar-width,16rem)] shrink-0 flex-col overflow-clip data-[side=right]:order-last data-[collapsible=icon]:w-[var(--sidebar-width-icon,3rem)] data-[collapsible=offcanvas]:w-0 motion-safe:transition-[width] motion-safe:duration-200 motion-safe:ease-[var(--aku-ease-out)] data-[variant=floating]:data-[collapsible=icon]:w-16',
        collapsible !== 'none' && 'max-md:hidden',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className={panelClass} data-slot="sidebar-inner">
        {children}
      </div>
    </aside>
  )
}
export function SidebarTrigger({ className, onClick, children, ...props }: ComponentProps<'button'>) {
  const { id, isMobile, open, openMobile, toggleSidebar } = useSidebar()
  return (
    <button
      type="button"
      data-slot="sidebar-trigger"
      data-sidebar="trigger"
      aria-label="Toggle sidebar"
      aria-keyshortcuts="Control+B Meta+B"
      aria-controls={id}
      aria-expanded={isMobile ? openMobile : open}
      {...props}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) toggleSidebar()
      }}
      className={[
        'inline-flex size-8 max-md:size-10 shrink-0 items-center justify-center cursor-pointer rounded-[var(--aku-radius-md)] border-0 bg-transparent text-[var(--aku-foreground)] hover:bg-[var(--aku-sidebar-accent)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--aku-ring)] motion-safe:transition-[background-color,scale] motion-safe:active:scale-95 group-has-[[data-mode=none]]/sidebar-wrapper:hidden',
        className,
      ].join(' ')}
    >
      {children ?? (
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M9 4v16" />
        </svg>
      )}
    </button>
  )
}
export function SidebarRail({ className, onClick, ...props }: ComponentProps<'button'>) {
  const { toggleSidebar, isMobile } = useSidebar()
  if (isMobile) return null
  return (
    <button
      type="button"
      tabIndex={-1}
      aria-label="Toggle sidebar"
      {...props}
      data-slot="sidebar-rail"
      className={[
        'absolute inset-y-0 right-0 w-1 cursor-col-resize border-0 bg-transparent hover:bg-[var(--aku-sidebar-border)] group-data-[side=right]/sidebar:left-0 group-data-[mode=none]/sidebar:hidden',
        className,
      ].join(' ')}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) toggleSidebar()
      }}
    />
  )
}

const menuButtonClass =
  'group/menu-button flex h-8 max-md:h-10 w-full cursor-pointer items-center gap-2 overflow-hidden rounded-[var(--aku-radius-md)] border-0 bg-transparent px-2 text-start no-underline hover:bg-[var(--aku-sidebar-accent)] focus-visible:ring-2 focus-visible:ring-[var(--aku-ring)] outline-none disabled:pointer-events-none disabled:opacity-50 data-[active=true]:font-medium group-data-[collapsible=icon]/sidebar:w-8 group-data-[collapsible=icon]/sidebar:[&>span:not([data-sidebar=icon])]:sr-only [&_svg]:size-4 [&_svg]:shrink-0 [&>span:last-child]:truncate motion-safe:[transition:scale_120ms_var(--aku-ease-out),translate_120ms_var(--aku-ease-out),box-shadow_120ms_var(--aku-ease-out),background-color_150ms_ease] motion-safe:active:scale-[0.99] motion-safe:active:translate-y-px motion-safe:active:duration-[60ms] [&:is(:active,[aria-pressed=true],[aria-expanded=true],[data-active=true],[data-popup-open])]:bg-[var(--aku-sidebar-accent)] [&:is(:active,[aria-pressed=true],[aria-expanded=true],[data-active=true],[data-popup-open])]:[background-image:linear-gradient(to_bottom,var(--aku-button-shade),transparent_70%)] [&:is(:active,[aria-pressed=true],[aria-expanded=true],[data-active=true],[data-popup-open])]:shadow-[inset_0_1px_2px_var(--aku-press-well),inset_0_-1px_0_var(--aku-button-highlight),0_0_0_1px_color-mix(in_oklab,var(--aku-sidebar-border),var(--aku-foreground)_6%)] text-sm text-[var(--aku-foreground)] group-has-[[data-slot=sidebar-menu-badge]]/menu-item:pr-9 group-has-[[data-slot=sidebar-menu-action]]/menu-item:pr-9 group-data-[collapsible=icon]/sidebar:pr-2'

export type SidebarMenuButtonProps = useRender.ComponentProps<'button'> & {
  'data-active'?: boolean | 'true' | 'false'
  isActive?: boolean
  tooltip?: string
  variant?: 'default' | 'outline'
  size?: 'sm' | 'default' | 'lg'
}
export function SidebarMenuButton({
  render,
  isActive = false,
  tooltip,
  variant = 'default',
  size = 'default',
  ...props
}: SidebarMenuButtonProps) {
  return useRender({
    defaultTagName: 'button',
    render,
    props: {
      ...mergeProps<'button'>(
        {
          type: render ? undefined : 'button',
          title: tooltip,
          'aria-current': isActive && render ? 'page' : undefined,
          'aria-label': tooltip,
          className: [
            menuButtonClass,
            'data-[size=sm]:h-7 data-[size=sm]:text-xs data-[size=lg]:h-12 data-[variant=outline]:shadow-[0_0_0_1px_var(--aku-sidebar-border)] group-data-[collapsible=icon]/sidebar:h-8',
          ].join(' '),
        },
        props,
      ),
      'data-akukui': 'tactile',
      'data-slot': 'sidebar-menu-button',
      'data-sidebar': 'menu-button',
      'data-active': props['data-active'] ?? isActive,
      'data-size': size,
      'data-variant': variant,
    },
  })
}

export function SidebarInset({ className, ...props }: ComponentProps<'main'>) {
  return (
    <main
      data-slot="sidebar-inset"
      data-sidebar="inset"
      {...props}
      className={[
        'flex min-w-0 flex-1 flex-col bg-[var(--aku-background)] md:group-has-[[data-variant=inset]]/sidebar:m-2 md:group-has-[[data-variant=inset]]/sidebar:rounded-[var(--aku-radius-xl)] md:group-has-[[data-variant=inset]]/sidebar:shadow-[0_0_0_1px_var(--aku-sidebar-border)]',
        className,
      ].join(' ')}
    />
  )
}

export function SidebarHeader({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      {...props}
      className={[
        'flex min-w-0 flex-col gap-2 p-2 group-data-[collapsible=icon]/sidebar:overflow-hidden',
        className,
      ].join(' ')}
    />
  )
}

export function SidebarFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      {...props}
      className={[
        'flex min-w-0 flex-col gap-2 p-2 group-data-[collapsible=icon]/sidebar:overflow-hidden',
        className,
      ].join(' ')}
    />
  )
}

export function SidebarContent({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      {...props}
      className={[
        'flex min-h-0 flex-1 flex-col gap-2 overflow-x-hidden overflow-y-auto overscroll-contain',
        className,
      ].join(' ')}
    />
  )
}

export function SidebarGroup({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      {...props}
      className={['relative flex w-full min-w-0 flex-col p-2', className].join(' ')}
    />
  )
}

export function SidebarGroupLabel({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-group-label"
      data-sidebar="group-label"
      {...props}
      className={[
        'flex h-8 shrink-0 items-center px-2 text-xs font-medium whitespace-nowrap text-[var(--aku-muted-foreground)] group-data-[collapsible=icon]/sidebar:sr-only',
        className,
      ].join(' ')}
    />
  )
}

export function SidebarGroupContent({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-group-content"
      data-sidebar="group-content"
      {...props}
      className={['w-full min-w-0 text-sm', className].join(' ')}
    />
  )
}

export function SidebarMenu({ className, ...props }: ComponentProps<'ul'>) {
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      {...props}
      className={['flex w-full min-w-0 list-none flex-col gap-1', className].join(' ')}
    />
  )
}

export function SidebarMenuItem({ className, ...props }: ComponentProps<'li'>) {
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      {...props}
      className={['group/menu-item relative min-w-0', className].join(' ')}
    />
  )
}

export function SidebarMenuBadge({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      data-slot="sidebar-menu-badge"
      data-sidebar="menu-badge"
      {...props}
      className={[
        'pointer-events-none ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-[var(--aku-radius-sm)] bg-[var(--aku-background)] px-1 text-xs tabular-nums text-[var(--aku-muted-foreground)] shadow-[0_0_0_1px_var(--aku-sidebar-border)] group-data-[collapsible=icon]/sidebar:hidden absolute right-2 top-1/2 -translate-y-1/2',
        className,
      ].join(' ')}
    />
  )
}

export function SidebarSeparator({ className, ...props }: ComponentProps<'hr'>) {
  return (
    <hr
      data-slot="sidebar-separator"
      data-sidebar="separator"
      {...props}
      className={['mx-2 h-px shrink-0 border-0 bg-[var(--aku-sidebar-border)]', className].join(' ')}
    />
  )
}

export function SidebarInput({ className, ...props }: ComponentProps<'input'>) {
  return (
    <input
      data-slot="sidebar-input"
      data-sidebar="input"
      {...props}
      className={[
        'h-8 w-full min-w-0 rounded-[var(--aku-radius-md)] border border-[var(--aku-input)] bg-[var(--aku-background)] px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[var(--aku-ring)]',
        className,
      ].join(' ')}
    />
  )
}

export function SidebarGroupAction({ className, ...props }: ComponentProps<'button'>) {
  return (
    <button
      type="button"
      data-slot="sidebar-group-action"
      data-sidebar="group-action"
      {...props}
      className={[
        'absolute top-3 right-3 size-6 group-data-[collapsible=icon]/sidebar:hidden cursor-pointer rounded-[var(--aku-radius-md)] border-0 bg-transparent text-[var(--aku-foreground)] hover:bg-[var(--aku-sidebar-accent)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--aku-ring)] motion-safe:transition-[background-color,scale] motion-safe:active:scale-95',
        className,
      ].join(' ')}
    />
  )
}

export function SidebarMenuAction({ className, ...props }: ComponentProps<'button'>) {
  return (
    <button
      type="button"
      data-slot="sidebar-menu-action"
      data-sidebar="menu-action"
      {...props}
      className={[
        'absolute top-1 right-1 size-6 group-data-[collapsible=icon]/sidebar:hidden cursor-pointer rounded-[var(--aku-radius-md)] border-0 bg-transparent text-[var(--aku-foreground)] hover:bg-[var(--aku-sidebar-accent)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--aku-ring)] motion-safe:transition-[background-color,scale] motion-safe:active:scale-95',
        className,
      ].join(' ')}
    />
  )
}

export function SidebarMenuSub({ className, ...props }: ComponentProps<'ul'>) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      data-sidebar="menu-sub"
      {...props}
      className={[
        'mx-4 flex list-none flex-col gap-1 border-l border-[var(--aku-sidebar-border)] pl-2 group-data-[collapsible=icon]/sidebar:hidden',
        className,
      ].join(' ')}
    />
  )
}

export function SidebarMenuSubItem({ className, ...props }: ComponentProps<'li'>) {
  return (
    <li
      data-slot="sidebar-menu-sub-item"
      data-sidebar="menu-sub-item"
      {...props}
      className={['relative min-w-0', className].join(' ')}
    />
  )
}

export function SidebarMenuSubButton({
  className,
  isActive = false,
  size = 'default',
  ...props
}: ComponentProps<'a'> & { isActive?: boolean; size?: 'sm' | 'default' }) {
  return (
    <a
      data-slot="sidebar-menu-sub-button"
      data-sidebar="menu-sub-button"
      data-active={isActive}
      aria-current={isActive ? 'page' : undefined}
      data-size={size}
      {...props}
      className={[
        menuButtonClass,
        'data-[size=default]:h-7 data-[size=sm]:h-6 data-[size=sm]:text-xs',
        className,
      ].join(' ')}
    />
  )
}

export function SidebarMenuSkeleton({
  showIcon = false,
  className,
  ...props
}: ComponentProps<'div'> & { showIcon?: boolean }) {
  return (
    <div
      aria-hidden="true"
      data-slot="sidebar-menu-skeleton"
      data-sidebar="menu-skeleton"
      {...props}
      className={['flex h-8 items-center gap-2 px-2 motion-safe:animate-pulse', className].join(' ')}
    >
      {showIcon && <span className="size-4 shrink-0 rounded-sm bg-[var(--aku-sidebar-border)]" />}
      <span className="h-3 w-2/3 rounded-sm bg-[var(--aku-sidebar-border)] group-data-[collapsible=icon]/sidebar:hidden" />
    </div>
  )
}
