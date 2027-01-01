import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ComponentShowcase } from './ComponentShowcase'
import { CopyCommandDialog } from './CopyCommandDialog'
import { CustomizerSidebar } from './CustomizerSidebar'
import type { CreateLabels } from './labels'
import {
  BASE_COLORS,
  PRIMARY_COLORS,
  RADIUS_OPTIONS,
  buildScopedPreviewCss,
  defaultCreateConfig,
  isDefaultConfig,
  parseCreateConfig,
  serializeCreateConfig,
  type CreateConfig,
  type CreateStyleOption,
  type Framework,
  type PackageManager,
} from './tokens'

interface CreateStudioProps {
  styles: readonly CreateStyleOption[]
  siteOrigin: string
  labels: CreateLabels
}

const PM_STORAGE_KEY = 'akukui-create-pm'

function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

export default function CreateStudio({ styles, siteOrigin, labels }: CreateStudioProps) {
  const [config, setConfig] = useState<CreateConfig>(() => defaultCreateConfig(styles))
  const [framework, setFramework] = useState<Framework>(() => styles[0]?.frameworks[0] ?? 'react')
  const [hydrated, setHydrated] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [packageManager, setPackageManager] = useState<PackageManager>('pnpm')
  const copyButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const parsed = parseCreateConfig(window.location.search, styles)
    setConfig(parsed)
    try {
      const savedPm = localStorage.getItem(PM_STORAGE_KEY) as PackageManager | null
      if (savedPm === 'npm' || savedPm === 'pnpm' || savedPm === 'yarn' || savedPm === 'bun') {
        setPackageManager(savedPm)
      }
    } catch {
      // Ignore storage access failures in private contexts.
    }
    setHydrated(true)
  }, [styles])

  useEffect(() => {
    if (!hydrated) return
    const query = serializeCreateConfig(config, styles)
    const nextUrl = `${window.location.pathname}${query}${window.location.hash}`
    window.history.replaceState(null, '', nextUrl)
  }, [config, hydrated, styles])

  const handleChange = useCallback(
    (patch: Partial<CreateConfig>) => {
      setConfig((prev) => {
        const next = { ...prev, ...patch }
        if (patch.style) {
          const targetStyle = styles.find((item) => item.id === patch.style)
          if (targetStyle && !targetStyle.frameworks.includes(framework)) {
            setFramework(targetStyle.frameworks[0])
          }
        }
        return next
      })
    },
    [framework, styles],
  )

  const handlePackageManagerChange = useCallback((pm: PackageManager) => {
    setPackageManager(pm)
    try {
      localStorage.setItem(PM_STORAGE_KEY, pm)
    } catch {
      // Ignore storage access failures in private contexts.
    }
  }, [])

  const handleRandomize = useCallback(() => {
    const nextStyle = pickRandom(styles)
    if (!nextStyle.frameworks.includes(framework)) {
      setFramework(nextStyle.frameworks[0])
    }
    setConfig({
      style: nextStyle.id,
      baseColor: pickRandom(BASE_COLORS).id,
      primaryColor: pickRandom(PRIMARY_COLORS).id,
      radius: pickRandom(RADIUS_OPTIONS).id,
      iconLibrary: 'lucide',
    })
  }, [framework, styles])

  const handleReset = useCallback(() => {
    setConfig(defaultCreateConfig(styles))
  }, [styles])

  const scopedCss = useMemo(() => buildScopedPreviewCss('.create-preview-scope', config), [config])
  const isDefault = useMemo(() => isDefaultConfig(config, styles), [config, styles])
  const activeStyle = styles.find((item) => item.id === config.style) ?? styles[0]

  return (
    <div className="create-studio not-content flex min-h-[calc(100svh-var(--sl-nav-height))] w-full flex-col-reverse lg:flex-row">
      {scopedCss ? <style>{scopedCss}</style> : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <ComponentShowcase config={config} styleName={activeStyle?.name ?? config.style} />
      </div>

      <CustomizerSidebar
        config={config}
        styles={styles}
        labels={labels}
        isDefault={isDefault}
        onChange={handleChange}
        onRandomize={handleRandomize}
        onReset={handleReset}
        onOpenCopyCommand={() => setDialogOpen(true)}
        copyButtonRef={copyButtonRef}
      />

      <CopyCommandDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        config={config}
        framework={framework}
        styles={styles}
        siteOrigin={siteOrigin}
        packageManager={packageManager}
        onPackageManagerChange={handlePackageManagerChange}
        onFrameworkChange={setFramework}
        finalFocusRef={copyButtonRef}
        labels={labels}
      />
    </div>
  )
}
