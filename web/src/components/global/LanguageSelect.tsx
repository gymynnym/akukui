import { Select } from '../../../../registry/styles/basic/react/components/select'
import { useEffect, useRef, useState } from 'react'

export interface LanguageOption {
  href: string
  flag: string
  label: string
}

interface LanguageSelectProps {
  label: string
  current: string
  options: LanguageOption[]
}

export default function LanguageSelect({ label, current, options }: LanguageSelectProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [container, setContainer] = useState<HTMLElement | null>(null)

  useEffect(() => {
    const popover = rootRef.current?.closest<HTMLElement>('[popover]')
    if (popover) setContainer(popover)
  }, [])

  const active = options.find((option) => option.href === current)
  const accessibleLabel = active ? `${label} / ${active.label}` : label

  const items = options.map(({ href, label, flag }) => ({
    value: href,
    label,
    icon: (
      <img
        src={flag}
        alt=""
        width={24}
        height={24}
        className="lang-flag block size-5 shrink-0 object-contain in-[.masthead_[data-slot='select']]:size-6"
        aria-hidden="true"
      />
    ),
  }))

  return (
    <div
      ref={rootRef}
      className="lang-select inline-flex font-[var(--__sl-font)] text-[0.8125rem]/5 font-normal"
      title={accessibleLabel}
    >
      <Select
        className="lang-trigger in-[.masthead]:h-[var(--sl-menu-button-size)]! in-[.masthead]:gap-1.5! in-[.masthead]:rounded-[0.625rem]! in-[.masthead]:border-[var(--sl-color-hairline)]! in-[.masthead]:bg-transparent! in-[.masthead]:ps-2.5! in-[.masthead]:pe-2! in-[.masthead]:shadow-none! [@media(hover:hover)_and_(pointer:fine)]:in-[.masthead]:hover:bg-[color-mix(in_srgb,var(--sl-color-white)_7%,var(--sl-color-bg))]! in-[.masthead]:[&_[data-slot='select-value']>:not(.lang-flag)]:hidden! max-[24.999rem]:in-[.masthead]:w-[var(--sl-menu-button-size)]! max-[24.999rem]:in-[.masthead]:justify-center! max-[24.999rem]:in-[.masthead]:border-transparent! max-[24.999rem]:in-[.masthead]:p-0! max-[24.999rem]:in-[.masthead]:[&_[data-slot='select-icon']]:hidden!"
        label={accessibleLabel}
        items={items}
        value={current}
        align="end"
        container={container}
        onValueChange={(value) => {
          if (typeof value === 'string' && value !== current) window.location.assign(value)
        }}
      />
    </div>
  )
}
