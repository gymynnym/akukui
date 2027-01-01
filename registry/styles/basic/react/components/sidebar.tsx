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

const wrapperClass =
  'group/sidebar-wrapper flex w-full min-h-[var(--sidebar-height,100svh)] bg-[var(--aku-background)] text-[var(--aku-foreground)] [font-family:var(--aku-sans)] text-sm/[1.4] font-normal [--aku-sidebar-border:var(--aku-border)] has-[>[data-variant=inset]]:bg-[var(--aku-muted)]'

const sidebarClass =
  'group/sidebar sticky top-0 flex-none box-border w-[var(--sidebar-width,16rem)] h-[var(--sidebar-height,100svh)] [transition:width_var(--aku-transition)] motion-reduce:transition-none data-[side=right]:order-1 data-[variant=sidebar]:data-[side=left]:border-r data-[variant=sidebar]:data-[side=left]:border-[var(--aku-border)] data-[variant=sidebar]:data-[side=right]:border-l data-[variant=sidebar]:data-[side=right]:border-[var(--aku-border)] data-[variant=floating]:p-2 data-[collapsible=icon]:w-[3.125rem] data-[collapsible=icon]:data-[variant=floating]:w-[4.125rem] data-[collapsible=offcanvas]:w-0 data-[collapsible=offcanvas]:overflow-hidden data-[collapsible=offcanvas]:p-0 data-[collapsible=offcanvas]:border-0 max-md:[&:not([data-mode=none])]:hidden'

const innerClass =
  'flex flex-col h-full box-border overflow-hidden bg-[var(--aku-muted)] group-data-[variant=floating]/sidebar:border group-data-[variant=floating]/sidebar:border-[var(--aku-border)] group-data-[variant=floating]/sidebar:rounded-[var(--aku-radius-lg)]'

const mobilePopupClass =
  'fixed inset-y-0 left-0 right-auto z-51 w-[min(var(--sidebar-width-mobile,18rem),calc(100vw-3rem))] h-dvh max-h-none m-0 p-0 border-0 bg-[var(--aku-muted)] text-[var(--aku-foreground)] [font-family:var(--aku-sans)] text-sm/[1.4] font-normal [--aku-sidebar-border:var(--aku-border)] data-[side=right]:left-auto data-[side=right]:right-0'

const buttonBaseClass =
  'gap-2.5 box-border border-0 rounded-[var(--aku-radius-sm)] bg-transparent text-inherit [font:inherit] no-underline whitespace-nowrap cursor-pointer [transition:background-color_var(--aku-transition)] motion-reduce:transition-none [@media(hover:hover)]:hover:bg-[color-mix(in_oklab,var(--aku-foreground)_6%,transparent)] data-[active=true]:bg-[var(--aku-background)] data-[active=true]:font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--aku-ring)] disabled:opacity-50 disabled:pointer-events-none aria-disabled:opacity-50 aria-disabled:pointer-events-none'

const iconButtonClass = `flex items-center justify-center size-8 p-0 ${buttonBaseClass}`

const menuButtonClass = `flex items-center justify-start w-full h-8 px-2 overflow-hidden ${buttonBaseClass} data-[size=sm]:h-7 data-[size=sm]:text-[0.8125rem] data-[size=lg]:h-12 data-[variant=outline]:border data-[variant=outline]:border-[var(--aku-border)] [&>svg]:grid [&>svg]:place-content-center [&>svg]:flex-none [&>svg]:size-4 [&_[data-sidebar=icon]]:grid [&_[data-sidebar=icon]]:place-content-center [&_[data-sidebar=icon]]:flex-none [&_[data-sidebar=icon]]:size-4 [&_[data-sidebar=icon]>svg]:size-4 group-data-[collapsible=icon]/sidebar:w-8 group-data-[collapsible=icon]/sidebar:h-8 group-data-[collapsible=icon]/sidebar:p-0 group-data-[collapsible=icon]/sidebar:justify-center group-data-[collapsible=icon]/sidebar:[&>span:not([data-sidebar=icon])]:hidden`

const menuSubButtonClass = `flex items-center justify-start w-full h-8 px-2 overflow-hidden ${buttonBaseClass} data-[size=sm]:h-7 data-[size=sm]:text-[0.8125rem] data-[size=lg]:h-12 data-[variant=outline]:border data-[variant=outline]:border-[var(--aku-border)]`

const inputClass =
  'flex w-full min-w-0 h-[calc(10*var(--aku-space))] px-[calc(3*var(--aku-space))] py-[var(--aku-space)] box-border border border-[var(--aku-border)] rounded-[var(--aku-radius-lg)] bg-[var(--aku-background)] text-[var(--aku-foreground)] [font-family:var(--aku-sans)] text-sm/[1.4] font-normal [box-shadow:var(--aku-shadow)] [transition:border-color_var(--aku-transition),background-color_var(--aku-transition)] motion-reduce:transition-none placeholder:text-[var(--aku-muted-foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aku-ring)] focus-visible:border-[var(--aku-foreground)] aria-invalid:border-[var(--aku-destructive)] disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[var(--aku-muted)]'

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
        data-akukui="basic"
        data-slot="sidebar-wrapper"
        className={[wrapperClass, className].filter(Boolean).join(' ')}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  )
}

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
          <Dialog.Backdrop
            data-akukui="basic"
            data-slot="sidebar-backdrop"
            className="fixed inset-0 z-50 bg-[#0006]"
          />
          <Dialog.Popup
            id={id}
            data-akukui="basic"
            data-slot="sidebar"
            data-side={side}
            data-mobile="true"
            className={mobilePopupClass}
          >
            <Dialog.Title data-slot="sidebar-title" className="sr-only">
              {label}
            </Dialog.Title>
            <aside
              {...props}
              data-slot="sidebar-inner"
              aria-label={label}
              className={[innerClass, 'pt-11', className].filter(Boolean).join(' ')}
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
              data-slot="sidebar-close"
              className={`${iconButtonClass} absolute top-2.5 right-2 text-xl`}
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
      className={[sidebarClass, className].filter(Boolean).join(' ')}
    >
      <div data-slot="sidebar-inner" className={innerClass}>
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
      className={[iconButtonClass, className].filter(Boolean).join(' ')}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) toggleSidebar()
      }}
    >
      {children ?? (
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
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
        'absolute inset-y-0 -right-1 left-auto w-2 bg-transparent border-0 p-0 cursor-ew-resize hover:[background:linear-gradient(to_right,transparent_40%,var(--aku-border)_40%_60%,transparent_60%)] group-data-[side=right]/sidebar:right-auto group-data-[side=right]/sidebar:-left-1',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) toggleSidebar()
      }}
    />
  )
}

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
          className: menuButtonClass,
        },
        props,
      ),
      'data-akukui': 'basic',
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
        'flex-1 min-w-0 bg-[var(--aku-background)] group-has-[>[data-variant=inset]]/sidebar-wrapper:m-2 group-has-[>[data-variant=inset]]/sidebar-wrapper:border group-has-[>[data-variant=inset]]/sidebar-wrapper:border-[var(--aku-border)] group-has-[>[data-variant=inset]]/sidebar-wrapper:rounded-[var(--aku-radius-lg)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    />
  )
}

export function SidebarHeader({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      {...props}
      className={['relative flex flex-col gap-1.5 p-2', className].filter(Boolean).join(' ')}
    />
  )
}

export function SidebarFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      {...props}
      className={['relative flex flex-col gap-1.5 p-2', className].filter(Boolean).join(' ')}
    />
  )
}

export function SidebarContent({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      {...props}
      className={['min-h-0 flex-1 overflow-x-hidden overflow-y-auto', className].filter(Boolean).join(' ')}
    />
  )
}

export function SidebarGroup({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      {...props}
      className={['relative flex flex-col gap-1.5 p-2', className].filter(Boolean).join(' ')}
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
        '[font-family:var(--aku-sans)] text-xs/normal font-medium text-[var(--aku-muted-foreground)] px-2 py-1 group-data-[collapsible=icon]/sidebar:hidden',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    />
  )
}

export function SidebarGroupContent(props: ComponentProps<'div'>) {
  return <div data-slot="sidebar-group-content" data-sidebar="group-content" {...props} />
}

export function SidebarMenu({ className, ...props }: ComponentProps<'ul'>) {
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      {...props}
      className={['grid grid-cols-[minmax(0,1fr)] gap-0.5 list-none m-0 p-0', className]
        .filter(Boolean)
        .join(' ')}
    />
  )
}

export function SidebarMenuItem({ className, ...props }: ComponentProps<'li'>) {
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      {...props}
      className={['relative', className].filter(Boolean).join(' ')}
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
        'ms-auto text-xs tabular-nums text-[var(--aku-muted-foreground)] absolute end-1.5 top-1/2 -translate-y-1/2 h-6 grid place-items-center group-data-[collapsible=icon]/sidebar:hidden',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    />
  )
}

export function SidebarSeparator({ className, ...props }: ComponentProps<'hr'>) {
  return (
    <hr
      data-slot="sidebar-separator"
      data-sidebar="separator"
      {...props}
      className={['border-0 border-t border-[var(--aku-border)] m-2', className].filter(Boolean).join(' ')}
    />
  )
}

export function SidebarInput({ className, ...props }: ComponentProps<'input'>) {
  return (
    <input
      data-akukui="basic"
      data-slot="sidebar-input"
      data-sidebar="input"
      {...props}
      className={[inputClass, className].filter(Boolean).join(' ')}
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
        buttonBaseClass,
        'absolute end-1.5 top-[1.375rem] -translate-y-1/2 grid place-items-center w-8 h-6 p-0 group-data-[collapsible=icon]/sidebar:hidden',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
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
        buttonBaseClass,
        'absolute end-1.5 top-1/2 -translate-y-1/2 grid place-items-center w-8 h-6 p-0 group-data-[collapsible=icon]/sidebar:hidden',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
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
        'grid grid-cols-[minmax(0,1fr)] gap-0.5 list-none m-0 p-0 ps-2 ms-4 border-s border-[var(--aku-border)] group-data-[collapsible=icon]/sidebar:hidden',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    />
  )
}

export function SidebarMenuSubItem(props: ComponentProps<'li'>) {
  return <li data-slot="sidebar-menu-sub-item" data-sidebar="menu-sub-item" {...props} />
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
      className={[menuSubButtonClass, className].filter(Boolean).join(' ')}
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
      className={['flex items-center gap-2.5 p-2', className].filter(Boolean).join(' ')}
    >
      {showIcon && (
        <span
          data-slot="sidebar-skeleton-icon"
          className="bg-[var(--aku-border)] size-4 rounded-[var(--aku-radius-sm)]"
        />
      )}
      <span
        data-slot="sidebar-skeleton-label"
        className="bg-[var(--aku-border)] w-[65%] h-3 rounded-[var(--aku-radius-sm)]"
      />
    </div>
  )
}
