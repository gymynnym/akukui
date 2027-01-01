import { Copy, CopyCheck, ExternalLink, X } from 'lucide-react'
import { useEffect, useRef, useState, type RefObject } from 'react'
import { Button, type ButtonVariant } from '../../../../registry/styles/basic/react/components/button'
import { Dialog, DialogClose } from '../../../../registry/styles/basic/react/components/dialog'
import { Tabs } from '../../../../registry/styles/basic/react/components/tabs'
import { copyTextToClipboard } from '../../clipboard'
import { HighlightedCode } from './HighlightedCode'
import { BrandIconSvg } from './icons'
import type { CreateLabels } from './labels'
import {
  PACKAGE_MANAGERS,
  buildExportCss,
  buildIconInstallCommand,
  buildInstallCommand,
  buildRegistryPresetUrl,
  type CreateConfig,
  type CreateStyleOption,
  type Framework,
  type PackageManager,
} from './tokens'

interface CopyCommandDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  config: CreateConfig
  framework: Framework
  styles: readonly CreateStyleOption[]
  siteOrigin: string
  packageManager: PackageManager
  onPackageManagerChange: (pm: PackageManager) => void
  onFrameworkChange: (framework: Framework) => void
  finalFocusRef?: RefObject<HTMLElement | null>
  labels: CreateLabels
}

const FRAMEWORK_LABELS: Record<Framework, string> = {
  react: 'React',
  astro: 'Astro',
  svelte: 'Svelte',
}

type CopyTarget = 'command' | 'css' | 'icons'
type CopyFeedback = { target: CopyTarget; status: 'copied' | 'error' } | null

export function CopyCommandDialog({
  open,
  onOpenChange,
  config,
  framework,
  styles,
  siteOrigin,
  packageManager,
  onPackageManagerChange,
  onFrameworkChange,
  finalFocusRef,
  labels,
}: CopyCommandDialogProps) {
  const [copyFeedback, setCopyFeedback] = useState<CopyFeedback>(null)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    if (!open) {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
        timerRef.current = null
      }
      setCopyFeedback(null)
    }
  }, [open])

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  const activeStyle = styles.find((item) => item.id === config.style) ?? styles[0]
  const supportedFrameworks = activeStyle?.frameworks ?? ['react', 'astro', 'svelte']

  const installCommand = buildInstallCommand({
    siteOrigin,
    framework,
    style: config.style,
    packageManager,
  })
  const iconCommand = buildIconInstallCommand({
    framework,
    iconLibrary: config.iconLibrary,
    packageManager,
  })
  const exportCss = buildExportCss(config)
  const presetUrl = buildRegistryPresetUrl(siteOrigin, framework, config.style)

  const frameworkItems = (['react', 'astro', 'svelte'] as const).map((framework) => ({
    value: framework,
    disabled: !supportedFrameworks.includes(framework),
    label: (
      <>
        <BrandIconSvg name={framework} />
        <span>{FRAMEWORK_LABELS[framework]}</span>
      </>
    ),
    content: null,
  }))

  const packageManagerItems = PACKAGE_MANAGERS.map((pm) => ({
    value: pm.id,
    label: (
      <>
        <BrandIconSvg name={pm.id} />
        <span>{pm.label}</span>
      </>
    ),
    content: null,
  }))

  async function copyText(target: CopyTarget, value: string, trigger?: HTMLElement | null) {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    const copied = await copyTextToClipboard(value, trigger?.parentElement)
    setCopyFeedback({ target, status: copied ? 'copied' : 'error' })
    timerRef.current = window.setTimeout(() => {
      setCopyFeedback(null)
      timerRef.current = null
    }, 2000)
  }

  function copyVariant(target: CopyTarget): ButtonVariant {
    if (copyFeedback?.target !== target) return 'outline'
    return copyFeedback.status === 'copied' ? 'success' : 'destructive'
  }

  function copyIcon(target: CopyTarget) {
    if (copyFeedback?.target === target) {
      return copyFeedback.status === 'copied' ? <CopyCheck size={15} /> : <X size={15} />
    }
    return <Copy size={15} />
  }

  function copyLabel(target: CopyTarget, defaultLabel: string) {
    if (copyFeedback?.target === target) {
      return copyFeedback.status === 'copied' ? labels.copied : labels.copyFailed
    }
    return defaultLabel
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      layout="custom"
      label={labels.dialogTitle}
      title={labels.dialogTitle}
      triggerProps={{ style: { display: 'none' }, 'aria-hidden': true, tabIndex: -1 }}
      popupProps={{ className: 'create-command-dialog', finalFocus: finalFocusRef }}
    >
      <div className="flex items-start justify-between gap-4 border-b border-[var(--sl-color-hairline)] px-5 py-4">
        <div className="flex flex-col gap-1">
          <h2 className="m-0 text-base font-semibold tracking-tight text-[var(--sl-color-white)]">
            {labels.dialogTitle}
          </h2>
          <p className="m-0 text-xs text-[var(--sl-color-gray-3)]">{labels.dialogDescription}</p>
        </div>
        <DialogClose
          render={
            <Button variant="ghost" size="icon-sm" aria-label={labels.dialogClose}>
              <X size={16} />
            </Button>
          }
        />
      </div>

      <div className="flex max-h-[75dvh] flex-col gap-4 overflow-y-auto px-5 py-4">
        <div className="flex flex-col gap-2">
          <div className="[--aku-tabs-panel-gap:0] [&_[data-slot='tabs-content']]:hidden">
            <Tabs
              label={labels.framework}
              value={framework}
              onValueChange={(next) => {
                if (next === 'react' || next === 'astro' || next === 'svelte') {
                  onFrameworkChange(next)
                }
              }}
              items={frameworkItems}
            />
          </div>
          <div className="[--aku-tabs-panel-gap:0] [&_[data-slot='tabs-content']]:hidden">
            <Tabs
              label="Package manager"
              value={packageManager}
              onValueChange={(next) => {
                if (next === 'npm' || next === 'pnpm' || next === 'yarn' || next === 'bun') {
                  onPackageManagerChange(next)
                }
              }}
              items={packageManagerItems}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[var(--sl-color-gray-2)]">
              {labels.registryCommandLabel}
            </span>
            <a
              href={presetUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs text-[var(--sl-color-gray-3)] no-underline transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--sl-color-white)]"
            >
              <span>{labels.presetJsonLink}</span>
              <ExternalLink size={12} />
            </a>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-[var(--sl-color-hairline)] bg-[var(--sl-color-gray-7)] p-2.5">
            <pre className="m-0 min-w-0 flex-1 overflow-x-auto bg-transparent p-0 font-[var(--__sl-font-mono)] text-xs leading-relaxed text-[var(--sl-color-white)]">
              <HighlightedCode code={installCommand} lang="sh" />
            </pre>
            <Button
              variant={copyVariant('command')}
              size="icon-sm"
              className="shrink-0 active:scale-[0.97] motion-reduce:active:scale-100"
              aria-label={copyLabel('command', labels.copy)}
              title={copyLabel('command', labels.copy)}
              onClick={(event) => void copyText('command', installCommand, event.currentTarget)}
            >
              {copyIcon('command')}
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-[var(--sl-color-gray-2)]">{labels.iconPackageLabel}</span>
          <div className="flex items-center gap-2 rounded-xl border border-[var(--sl-color-hairline)] bg-[var(--sl-color-gray-7)] p-2.5">
            <pre className="m-0 min-w-0 flex-1 overflow-x-auto bg-transparent p-0 font-[var(--__sl-font-mono)] text-xs leading-relaxed text-[var(--sl-color-white)]">
              <HighlightedCode code={iconCommand} lang="sh" />
            </pre>
            <Button
              variant={copyVariant('icons')}
              size="icon-sm"
              className="shrink-0 active:scale-[0.97] motion-reduce:active:scale-100"
              aria-label={copyLabel('icons', labels.copy)}
              title={copyLabel('icons', labels.copy)}
              onClick={(event) => void copyText('icons', iconCommand, event.currentTarget)}
            >
              {copyIcon('icons')}
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[var(--sl-color-gray-2)]">{labels.themeCssLabel}</span>
            {exportCss ? (
              <Button
                variant={copyVariant('css')}
                size="icon-sm"
                className="shrink-0 active:scale-[0.97] motion-reduce:active:scale-100"
                aria-label={copyLabel('css', labels.copyCss)}
                title={copyLabel('css', labels.copyCss)}
                onClick={(event) => void copyText('css', exportCss, event.currentTarget)}
              >
                {copyIcon('css')}
              </Button>
            ) : null}
          </div>
          {exportCss ? (
            <>
              <p className="m-0 text-xs text-[var(--sl-color-gray-3)]">{labels.themeCssHint}</p>
              <pre className="m-0 max-h-48 overflow-auto rounded-xl border border-[var(--sl-color-hairline)] bg-[var(--sl-color-gray-7)] p-3 font-[var(--__sl-font-mono)] text-xs leading-relaxed text-[var(--sl-color-white)]">
                <HighlightedCode code={exportCss} lang="css" />
              </pre>
            </>
          ) : (
            <p className="m-0 rounded-xl border border-dashed border-[var(--sl-color-hairline)] px-3 py-2.5 text-xs text-[var(--sl-color-gray-3)]">
              {labels.themeCssDefaultNote}
            </p>
          )}
        </div>

        <span className="sr-only" role="status" aria-live="polite">
          {copyFeedback?.status === 'error'
            ? labels.copyFailed
            : copyFeedback?.status === 'copied'
              ? labels.copied
              : ''}
        </span>
      </div>
    </Dialog>
  )
}
