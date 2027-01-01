import { RotateCcw, Shuffle, Sparkles, Terminal } from 'lucide-react'
import { useRef, type KeyboardEvent, type RefObject } from 'react'
import { Button } from '../../../../registry/styles/basic/react/components/button'
import { Label } from '../../../../registry/styles/basic/react/components/label'
import { Select } from '../../../../registry/styles/basic/react/components/select'
import type { CreateLabels } from './labels'
import { resolveStyleKit } from './registry-kit'
import {
  BASE_COLORS,
  ICON_LIBRARIES,
  PRIMARY_COLORS,
  RADIUS_OPTIONS,
  type BaseColorId,
  type CreateConfig,
  type CreateStyleOption,
  type PrimaryColorId,
  type RadiusId,
} from './tokens'

const defaultPrimaryColors: Record<string, string> = {
  basic: '#171717',
  glass: '#4798e9',
  tactile: '#1f6feb',
}

interface CustomizerSidebarProps {
  config: CreateConfig
  styles: readonly CreateStyleOption[]
  labels: CreateLabels
  isDefault: boolean
  onChange: (patch: Partial<CreateConfig>) => void
  onRandomize: () => void
  onReset: () => void
  onOpenCopyCommand: () => void
  copyButtonRef?: RefObject<HTMLButtonElement | null>
}

function PaletteSwatch({ colors }: { colors: readonly [string, string, string] }) {
  return (
    <svg
      aria-hidden="true"
      width="32"
      height="14"
      viewBox="0 0 64 28"
      shapeRendering="geometricPrecision"
      className="shrink-0"
    >
      <rect
        x="1"
        y="3"
        width="18"
        height="22"
        rx="5"
        fill={colors[0]}
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="2"
      />
      <rect
        x="23"
        y="3"
        width="18"
        height="22"
        rx="5"
        fill={colors[1]}
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="2"
      />
      <rect
        x="45"
        y="3"
        width="18"
        height="22"
        rx="5"
        fill={colors[2]}
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="2"
      />
    </svg>
  )
}

function ColorSwatch({ fill }: { fill: string }) {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      shapeRendering="geometricPrecision"
      className="shrink-0"
    >
      <circle
        cx="12"
        cy="12"
        r="9.5"
        fill={fill}
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function RadiusIcon({ arc }: { arc: number }) {
  const r = arc * 1.75
  const path = r === 0 ? 'M5 19V5H19' : `M5 19V${5 + r}A${r} ${r} 0 0 1 ${5 + r} 5H19`
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      shapeRendering="geometricPrecision"
      className="shrink-0 text-[var(--aku-muted-foreground)]"
    >
      <path d={path} />
    </svg>
  )
}

export function CustomizerSidebar({
  config,
  styles,
  labels,
  isDefault,
  onChange,
  onRandomize,
  onReset,
  onOpenCopyCommand,
  copyButtonRef,
}: CustomizerSidebarProps) {
  const styleRefs = useRef<(HTMLButtonElement | null)[]>([])

  function handleStyleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % styles.length
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + styles.length) % styles.length
    }
    if (nextIndex === null) return
    event.preventDefault()
    const target = styles[nextIndex]
    if (!target) return
    onChange({ style: target.id })
    styleRefs.current[nextIndex]?.focus()
  }
  const defaultBasePalette: readonly [string, string, string] =
    config.style === 'tactile' ? ['#ffffff', '#dfe4e9', '#1f2328'] : ['#ffffff', '#e5e5e5', '#171717']

  const baseColorItems = BASE_COLORS.map((option) => ({
    value: option.id,
    label: option.id === 'default' ? labels.defaultOption : option.label,
    icon: <PaletteSwatch colors={option.id === 'default' ? defaultBasePalette : option.palette} />,
  }))

  const primaryColorItems = PRIMARY_COLORS.map((option) => ({
    value: option.id,
    label: option.id === 'default' ? labels.defaultOption : option.label,
    icon: (
      <ColorSwatch
        fill={
          option.id === 'default'
            ? (defaultPrimaryColors[config.style] ?? defaultPrimaryColors.basic)
            : option.swatch
        }
      />
    ),
  }))

  const radiusItems = RADIUS_OPTIONS.map((option) => ({
    value: option.id,
    label: option.id === 'default' ? labels.defaultOption : option.label,
    icon: <RadiusIcon arc={option.arc} />,
  }))

  const iconLibraryItems = ICON_LIBRARIES.map((option) => ({
    value: option.id,
    label: option.label,
    icon: <Sparkles size={13} aria-hidden="true" />,
  }))

  return (
    <aside
      aria-label={labels.customize}
      className="flex w-full shrink-0 flex-col border-b border-[var(--sl-color-hairline)] bg-[var(--sl-color-bg)] lg:sticky lg:top-[var(--sl-nav-height)] lg:h-[calc(100svh-var(--sl-nav-height))] lg:w-[19rem] lg:border-b-0 lg:border-s"
    >
      <div className="flex h-12 shrink-0 items-center justify-between border-b border-[var(--sl-color-hairline)] px-4">
        <span className="font-[var(--__sl-font-mono)] text-xs font-medium tracking-tight text-[var(--sl-color-white)]">
          {labels.customize}
        </span>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onRandomize}
            title={labels.randomize}
            aria-label={labels.randomize}
          >
            <Shuffle size={14} />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onReset}
            disabled={isDefault}
            title={labels.reset}
            aria-label={labels.reset}
          >
            <RotateCcw size={14} />
          </Button>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 py-4">
        <section className="flex flex-col gap-2">
          <Label className="text-xs! text-[var(--sl-color-gray-3)]!">{labels.style}</Label>
          <div className="flex flex-wrap items-center gap-1.5" role="radiogroup" aria-label={labels.style}>
            {styles.map((style, index) => {
              const selected = config.style === style.id
              const StyleButton = resolveStyleKit(style.id).Button
              return (
                <StyleButton
                  key={style.id}
                  ref={(node: HTMLButtonElement | null) => {
                    styleRefs.current[index] = node
                  }}
                  role="radio"
                  aria-checked={selected}
                  tabIndex={selected ? 0 : -1}
                  size="sm"
                  variant={selected ? 'default' : 'outline'}
                  className={
                    style.id === 'glass'
                      ? 'h-[1.875rem]! min-h-0! border-solid! px-3! text-[0.8125rem]/[1.125rem]! motion-safe:active:scale-[0.97]!'
                      : 'h-[1.875rem]! min-h-0! border-solid! px-3! text-[0.8125rem]/[1.125rem]!'
                  }
                  onClick={() => onChange({ style: style.id })}
                  onKeyDown={(event) => handleStyleKeyDown(event, index)}
                >
                  {style.name}
                </StyleButton>
              )
            })}
          </div>
        </section>

        <section className="flex flex-col gap-2">
          <Label className="text-xs! text-[var(--sl-color-gray-3)]!">{labels.baseColor}</Label>
          <Select
            label={labels.baseColor}
            items={baseColorItems}
            value={config.baseColor}
            className="w-full! justify-between!"
            onValueChange={(next) => {
              if (typeof next === 'string') onChange({ baseColor: next as BaseColorId })
            }}
          />
        </section>

        <section className="flex flex-col gap-2">
          <Label className="text-xs! text-[var(--sl-color-gray-3)]!">{labels.primaryColor}</Label>
          <Select
            label={labels.primaryColor}
            items={primaryColorItems}
            value={config.primaryColor}
            className="w-full! justify-between!"
            onValueChange={(next) => {
              if (typeof next === 'string') onChange({ primaryColor: next as PrimaryColorId })
            }}
          />
        </section>

        <section className="flex flex-col gap-2">
          <Label className="text-xs! text-[var(--sl-color-gray-3)]!">{labels.radius}</Label>
          <Select
            label={labels.radius}
            items={radiusItems}
            value={config.radius}
            className="w-full! justify-between!"
            onValueChange={(next) => {
              if (typeof next === 'string') onChange({ radius: next as RadiusId })
            }}
          />
        </section>

        <section className="flex flex-col gap-2">
          <Label className="text-xs! text-[var(--sl-color-gray-3)]!">{labels.iconLibrary}</Label>
          <Select
            label={labels.iconLibrary}
            items={iconLibraryItems}
            value={config.iconLibrary}
            disabled
            className="w-full! justify-between!"
          />
        </section>
      </div>

      <div className="shrink-0 border-t border-[var(--sl-color-hairline)] bg-[var(--sl-color-bg)] p-4">
        <Button ref={copyButtonRef} className="w-full!" onClick={onOpenCopyCommand}>
          <Terminal size={15} />
          <span>{labels.copyCommand}</span>
        </Button>
      </div>
    </aside>
  )
}
