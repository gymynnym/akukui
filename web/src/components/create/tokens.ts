export type Framework = 'react' | 'astro' | 'svelte'
export type PackageManager = 'npm' | 'yarn' | 'pnpm' | 'bun'

export type BaseColorId = 'default' | 'neutral' | 'zinc' | 'slate' | 'gray' | 'stone'
export type PrimaryColorId =
  | 'default'
  | 'neutral'
  | 'blue'
  | 'indigo'
  | 'violet'
  | 'rose'
  | 'red'
  | 'orange'
  | 'amber'
  | 'emerald'
  | 'teal'
  | 'cyan'
export type RadiusId = 'default' | 'none' | 'sm' | 'md' | 'lg' | 'xl'
export type IconLibraryId = 'lucide'

export interface CreateStyleOption {
  id: string
  name: string
  description: string
  frameworks: Framework[]
  components: string[]
}

export interface CreateConfig {
  style: string
  baseColor: BaseColorId
  primaryColor: PrimaryColorId
  radius: RadiusId
  iconLibrary: IconLibraryId
}

export interface BaseColorOption {
  id: BaseColorId
  label: string
  palette: readonly [string, string, string]
  tokens: Record<string, string>
}

export interface PrimaryColorOption {
  id: PrimaryColorId
  label: string
  swatch: string
  tokens: Record<string, string>
}

export interface RadiusOption {
  id: RadiusId
  label: string
  arc: number
  tokens: Record<string, string>
}

export interface IconLibraryOption {
  id: IconLibraryId
  label: string
  packages: Record<Framework, string>
}

export const BASE_COLORS: readonly BaseColorOption[] = [
  {
    id: 'default',
    label: 'Default',
    palette: ['#ffffff', '#e5e5e5', '#171717'],
    tokens: {},
  },
  {
    id: 'neutral',
    label: 'Neutral',
    palette: ['#ffffff', '#d4d4d4', '#171717'],
    tokens: {
      '--aku-background': 'light-dark(#ffffff, #141414)',
      '--aku-foreground': 'light-dark(#171717, #fafafa)',
      '--aku-card': 'light-dark(#ffffff, #1c1c1c)',
      '--aku-popover': 'light-dark(#ffffff, #1f1f1f)',
      '--aku-secondary': 'light-dark(#f5f5f5, #262626)',
      '--aku-secondary-foreground': 'light-dark(#171717, #fafafa)',
      '--aku-muted': 'light-dark(#f5f5f5, #262626)',
      '--aku-muted-foreground': 'light-dark(#737373, #a3a3a3)',
      '--aku-accent': 'light-dark(#f0f0f0, #2e2e2e)',
      '--aku-accent-foreground': 'light-dark(#171717, #fafafa)',
      '--aku-border': 'light-dark(#e5e5e5, #333333)',
      '--aku-input': 'light-dark(#d4d4d4, #404040)',
      '--aku-outline-bg': 'light-dark(#ffffff, color-mix(in oklab, #404040 35%, transparent))',
      '--aku-outline-hover': 'light-dark(#f5f5f5, color-mix(in oklab, #404040 55%, transparent))',
      '--aku-sidebar': 'light-dark(#fafafa, #121212)',
      '--aku-sidebar-border': 'light-dark(#e5e5e5, #2a2a2a)',
      '--aku-sidebar-accent': 'light-dark(#f0f0f0, #242424)',
    },
  },
  {
    id: 'zinc',
    label: 'Zinc',
    palette: ['#fafafa', '#d4d4d8', '#18181b'],
    tokens: {
      '--aku-background': 'light-dark(#ffffff, #09090b)',
      '--aku-foreground': 'light-dark(#09090b, #fafafa)',
      '--aku-card': 'light-dark(#ffffff, #141417)',
      '--aku-popover': 'light-dark(#ffffff, #18181b)',
      '--aku-secondary': 'light-dark(#f4f4f5, #27272a)',
      '--aku-secondary-foreground': 'light-dark(#18181b, #fafafa)',
      '--aku-muted': 'light-dark(#f4f4f5, #27272a)',
      '--aku-muted-foreground': 'light-dark(#71717a, #a1a1aa)',
      '--aku-accent': 'light-dark(#ededf0, #2e2e33)',
      '--aku-accent-foreground': 'light-dark(#18181b, #fafafa)',
      '--aku-border': 'light-dark(#e4e4e7, #2e2e33)',
      '--aku-input': 'light-dark(#d4d4d8, #3f3f46)',
      '--aku-outline-bg': 'light-dark(#ffffff, color-mix(in oklab, #3f3f46 35%, transparent))',
      '--aku-outline-hover': 'light-dark(#f4f4f5, color-mix(in oklab, #3f3f46 55%, transparent))',
      '--aku-sidebar': 'light-dark(#fafafa, #0d0d10)',
      '--aku-sidebar-border': 'light-dark(#e4e4e7, #27272a)',
      '--aku-sidebar-accent': 'light-dark(#f0f0f3, #202024)',
    },
  },
  {
    id: 'slate',
    label: 'Slate',
    palette: ['#f8fafc', '#cbd5e1', '#0f172a'],
    tokens: {
      '--aku-background': 'light-dark(#ffffff, #0b1120)',
      '--aku-foreground': 'light-dark(#0f172a, #f8fafc)',
      '--aku-card': 'light-dark(#ffffff, #11192c)',
      '--aku-popover': 'light-dark(#ffffff, #152036)',
      '--aku-secondary': 'light-dark(#f1f5f9, #1e293b)',
      '--aku-secondary-foreground': 'light-dark(#0f172a, #f8fafc)',
      '--aku-muted': 'light-dark(#f1f5f9, #1e293b)',
      '--aku-muted-foreground': 'light-dark(#64748b, #94a3b8)',
      '--aku-accent': 'light-dark(#e8eff7, #263449)',
      '--aku-accent-foreground': 'light-dark(#0f172a, #f8fafc)',
      '--aku-border': 'light-dark(#e2e8f0, #293548)',
      '--aku-input': 'light-dark(#cbd5e1, #334155)',
      '--aku-outline-bg': 'light-dark(#ffffff, color-mix(in oklab, #334155 38%, transparent))',
      '--aku-outline-hover': 'light-dark(#f1f5f9, color-mix(in oklab, #334155 58%, transparent))',
      '--aku-sidebar': 'light-dark(#f8fafc, #0a101d)',
      '--aku-sidebar-border': 'light-dark(#e2e8f0, #1f2b3d)',
      '--aku-sidebar-accent': 'light-dark(#edf2f7, #192436)',
    },
  },
  {
    id: 'gray',
    label: 'Gray',
    palette: ['#f9fafb', '#d1d5db', '#111827'],
    tokens: {
      '--aku-background': 'light-dark(#ffffff, #111318)',
      '--aku-foreground': 'light-dark(#111827, #f9fafb)',
      '--aku-card': 'light-dark(#ffffff, #171b22)',
      '--aku-popover': 'light-dark(#ffffff, #1c212b)',
      '--aku-secondary': 'light-dark(#f3f4f6, #252b36)',
      '--aku-secondary-foreground': 'light-dark(#111827, #f9fafb)',
      '--aku-muted': 'light-dark(#f3f4f6, #232934)',
      '--aku-muted-foreground': 'light-dark(#6b7280, #9ca3af)',
      '--aku-accent': 'light-dark(#eceef2, #2c3340)',
      '--aku-accent-foreground': 'light-dark(#111827, #f9fafb)',
      '--aku-border': 'light-dark(#e5e7eb, #2f3745)',
      '--aku-input': 'light-dark(#d1d5db, #3b4454)',
      '--aku-outline-bg': 'light-dark(#ffffff, color-mix(in oklab, #3b4454 38%, transparent))',
      '--aku-outline-hover': 'light-dark(#f3f4f6, color-mix(in oklab, #3b4454 58%, transparent))',
      '--aku-sidebar': 'light-dark(#f9fafb, #0e1116)',
      '--aku-sidebar-border': 'light-dark(#e5e7eb, #252c38)',
      '--aku-sidebar-accent': 'light-dark(#eef0f4, #1e242e)',
    },
  },
  {
    id: 'stone',
    label: 'Stone',
    palette: ['#fafaf9', '#d6d3d1', '#1c1917'],
    tokens: {
      '--aku-background': 'light-dark(#fafaf9, #141210)',
      '--aku-foreground': 'light-dark(#1c1917, #fafaf9)',
      '--aku-card': 'light-dark(#ffffff, #1c1917)',
      '--aku-popover': 'light-dark(#ffffff, #221e1b)',
      '--aku-secondary': 'light-dark(#f5f5f4, #292524)',
      '--aku-secondary-foreground': 'light-dark(#1c1917, #fafaf9)',
      '--aku-muted': 'light-dark(#f5f5f4, #292524)',
      '--aku-muted-foreground': 'light-dark(#78716c, #a8a29e)',
      '--aku-accent': 'light-dark(#eeece9, #312c2a)',
      '--aku-accent-foreground': 'light-dark(#1c1917, #fafaf9)',
      '--aku-border': 'light-dark(#e7e5e4, #332e2c)',
      '--aku-input': 'light-dark(#d6d3d1, #44403c)',
      '--aku-outline-bg': 'light-dark(#ffffff, color-mix(in oklab, #44403c 38%, transparent))',
      '--aku-outline-hover': 'light-dark(#f5f5f4, color-mix(in oklab, #44403c 58%, transparent))',
      '--aku-sidebar': 'light-dark(#f7f6f4, #12100e)',
      '--aku-sidebar-border': 'light-dark(#e7e5e4, #2b2725)',
      '--aku-sidebar-accent': 'light-dark(#efede9, #24201e)',
    },
  },
] as const

export const PRIMARY_COLORS: readonly PrimaryColorOption[] = [
  {
    id: 'default',
    label: 'Default',
    swatch: '#171717',
    tokens: {},
  },
  {
    id: 'neutral',
    label: 'Neutral',
    swatch: '#171717',
    tokens: {
      '--aku-primary': 'light-dark(#171717, #f5f5f5)',
      '--aku-primary-foreground': 'light-dark(#fafafa, #171717)',
      '--aku-ring': 'light-dark(#404040, #d4d4d4)',
    },
  },
  {
    id: 'blue',
    label: 'Blue',
    swatch: '#2563eb',
    tokens: {
      '--aku-primary': 'light-dark(#2563eb, #3b82f6)',
      '--aku-primary-foreground': '#ffffff',
      '--aku-ring': 'light-dark(#2563eb, #60a5fa)',
    },
  },
  {
    id: 'indigo',
    label: 'Indigo',
    swatch: '#4f46e5',
    tokens: {
      '--aku-primary': 'light-dark(#4f46e5, #6366f1)',
      '--aku-primary-foreground': '#ffffff',
      '--aku-ring': 'light-dark(#4f46e5, #818cf8)',
    },
  },
  {
    id: 'violet',
    label: 'Violet',
    swatch: '#7c3aed',
    tokens: {
      '--aku-primary': 'light-dark(#7c3aed, #8b5cf6)',
      '--aku-primary-foreground': '#ffffff',
      '--aku-ring': 'light-dark(#7c3aed, #a78bfa)',
    },
  },
  {
    id: 'rose',
    label: 'Rose',
    swatch: '#e11d48',
    tokens: {
      '--aku-primary': 'light-dark(#e11d48, #f43f5e)',
      '--aku-primary-foreground': '#ffffff',
      '--aku-ring': 'light-dark(#e11d48, #fb7185)',
    },
  },
  {
    id: 'red',
    label: 'Red',
    swatch: '#dc2626',
    tokens: {
      '--aku-primary': 'light-dark(#dc2626, #ef4444)',
      '--aku-primary-foreground': '#ffffff',
      '--aku-ring': 'light-dark(#dc2626, #f87171)',
    },
  },
  {
    id: 'orange',
    label: 'Orange',
    swatch: '#ea580c',
    tokens: {
      '--aku-primary': 'light-dark(#ea580c, #f97316)',
      '--aku-primary-foreground': '#ffffff',
      '--aku-ring': 'light-dark(#ea580c, #fb923c)',
    },
  },
  {
    id: 'amber',
    label: 'Amber',
    swatch: '#d97706',
    tokens: {
      '--aku-primary': 'light-dark(#d97706, #f59e0b)',
      '--aku-primary-foreground': 'light-dark(#ffffff, #1c1917)',
      '--aku-ring': 'light-dark(#d97706, #fbbf24)',
    },
  },
  {
    id: 'emerald',
    label: 'Emerald',
    swatch: '#059669',
    tokens: {
      '--aku-primary': 'light-dark(#059669, #10b981)',
      '--aku-primary-foreground': '#ffffff',
      '--aku-ring': 'light-dark(#059669, #34d399)',
    },
  },
  {
    id: 'teal',
    label: 'Teal',
    swatch: '#0d9488',
    tokens: {
      '--aku-primary': 'light-dark(#0d9488, #14b8a6)',
      '--aku-primary-foreground': '#ffffff',
      '--aku-ring': 'light-dark(#0d9488, #2dd4bf)',
    },
  },
  {
    id: 'cyan',
    label: 'Cyan',
    swatch: '#0891b2',
    tokens: {
      '--aku-primary': 'light-dark(#0891b2, #06b6d4)',
      '--aku-primary-foreground': '#ffffff',
      '--aku-ring': 'light-dark(#0891b2, #22d3ee)',
    },
  },
] as const

export const RADIUS_OPTIONS: readonly RadiusOption[] = [
  {
    id: 'default',
    label: 'Default',
    arc: 4,
    tokens: {},
  },
  {
    id: 'none',
    label: '0',
    arc: 0,
    tokens: {
      '--aku-radius-sm': '0rem',
      '--aku-radius-md': '0rem',
      '--aku-radius-lg': '0rem',
      '--aku-radius-xl': '0rem',
    },
  },
  {
    id: 'sm',
    label: '0.25',
    arc: 2,
    tokens: {
      '--aku-radius-sm': '0.1875rem',
      '--aku-radius-md': '0.25rem',
      '--aku-radius-lg': '0.375rem',
      '--aku-radius-xl': '0.5rem',
    },
  },
  {
    id: 'md',
    label: '0.5',
    arc: 4,
    tokens: {
      '--aku-radius-sm': '0.3125rem',
      '--aku-radius-md': '0.5rem',
      '--aku-radius-lg': '0.625rem',
      '--aku-radius-xl': '0.75rem',
    },
  },
  {
    id: 'lg',
    label: '0.75',
    arc: 6,
    tokens: {
      '--aku-radius-sm': '0.5rem',
      '--aku-radius-md': '0.75rem',
      '--aku-radius-lg': '1rem',
      '--aku-radius-xl': '1.25rem',
    },
  },
  {
    id: 'xl',
    label: '1.0',
    arc: 8,
    tokens: {
      '--aku-radius-sm': '0.625rem',
      '--aku-radius-md': '0.875rem',
      '--aku-radius-lg': '1.25rem',
      '--aku-radius-xl': '1.5rem',
    },
  },
] as const

export const ICON_LIBRARIES: readonly IconLibraryOption[] = [
  {
    id: 'lucide',
    label: 'Lucide',
    packages: {
      react: 'lucide-react',
      astro: '@lucide/astro',
      svelte: '@lucide/svelte',
    },
  },
] as const

export const PACKAGE_MANAGERS: readonly {
  id: PackageManager
  label: string
  run: string
  add: string
}[] = [
  { id: 'pnpm', label: 'pnpm', run: 'pnpm dlx', add: 'pnpm add' },
  { id: 'npm', label: 'npm', run: 'npx', add: 'npm install' },
  { id: 'yarn', label: 'yarn', run: 'yarn dlx', add: 'yarn add' },
  { id: 'bun', label: 'bun', run: 'bunx --bun', add: 'bun add' },
] as const

export function defaultCreateConfig(styles: readonly CreateStyleOption[]): CreateConfig {
  const firstStyle = styles[0]
  return {
    style: firstStyle?.id ?? 'basic',
    baseColor: 'default',
    primaryColor: 'default',
    radius: 'default',
    iconLibrary: 'lucide',
  }
}

export function isDefaultConfig(config: CreateConfig, styles: readonly CreateStyleOption[]): boolean {
  const defaults = defaultCreateConfig(styles)
  return (
    config.style === defaults.style &&
    config.baseColor === defaults.baseColor &&
    config.primaryColor === defaults.primaryColor &&
    config.radius === defaults.radius &&
    config.iconLibrary === defaults.iconLibrary
  )
}

export function parseCreateConfig(search: string, styles: readonly CreateStyleOption[]): CreateConfig {
  const defaults = defaultCreateConfig(styles)
  const params = new URLSearchParams(search)

  const styleParam = params.get('style')
  const matchedStyle = styles.find((item) => item.id === styleParam) ?? styles[0]
  const styleId = matchedStyle?.id ?? defaults.style

  const baseParam = params.get('base') as BaseColorId | null
  const baseColor = BASE_COLORS.some((item) => item.id === baseParam) ? baseParam! : defaults.baseColor

  const primaryParam = params.get('primary') as PrimaryColorId | null
  const primaryColor = PRIMARY_COLORS.some((item) => item.id === primaryParam)
    ? primaryParam!
    : defaults.primaryColor

  const radiusParam = params.get('radius') as RadiusId | null
  const radius = RADIUS_OPTIONS.some((item) => item.id === radiusParam) ? radiusParam! : defaults.radius

  return {
    style: styleId,
    baseColor,
    primaryColor,
    radius,
    iconLibrary: 'lucide',
  }
}

export function serializeCreateConfig(config: CreateConfig, styles: readonly CreateStyleOption[]): string {
  const defaults = defaultCreateConfig(styles)
  const params = new URLSearchParams()

  if (config.style !== defaults.style) params.set('style', config.style)
  if (config.baseColor !== defaults.baseColor) params.set('base', config.baseColor)
  if (config.primaryColor !== defaults.primaryColor) params.set('primary', config.primaryColor)
  if (config.radius !== defaults.radius) params.set('radius', config.radius)

  const query = params.toString()
  return query ? `?${query}` : ''
}

export function buildThemeOverrides(config: CreateConfig): [string, string][] {
  const merged: Record<string, string> = {}

  const base = BASE_COLORS.find((item) => item.id === config.baseColor)
  if (base) Object.assign(merged, base.tokens)

  const primary = PRIMARY_COLORS.find((item) => item.id === config.primaryColor)
  if (primary) Object.assign(merged, primary.tokens)

  const radius = RADIUS_OPTIONS.find((item) => item.id === config.radius)
  if (radius) Object.assign(merged, radius.tokens)

  return Object.entries(merged)
}

export function buildScopedPreviewCss(scopeSelector: string, config: CreateConfig): string {
  const entries = buildThemeOverrides(config)
  if (entries.length === 0) return ''

  const declarations = entries.map(([key, value]) => `  ${key}: ${value};`).join('\n')
  return `${scopeSelector},\n${scopeSelector} [data-akukui='${config.style}'],\n.create-preview-portal[data-akukui='${config.style}'] {\n${declarations}\n}`
}

export function buildExportCss(config: CreateConfig): string {
  const entries = buildThemeOverrides(config)
  if (entries.length === 0) return ''

  const lines = entries.map(([key, value]) => `  ${key}: ${value};`)
  return `[data-akukui='${config.style}'] {\n${lines.join('\n')}\n}`
}

export function buildRegistryPresetUrl(siteOrigin: string, framework: Framework, style: string): string {
  const normalizedOrigin = siteOrigin.replace(/\/$/, '')
  return `${normalizedOrigin}/r/${framework}/${style}/preset.json`
}

export function buildInstallCommand(options: {
  siteOrigin: string
  framework: Framework
  style: string
  packageManager: PackageManager
}): string {
  const pm = PACKAGE_MANAGERS.find((item) => item.id === options.packageManager) ?? PACKAGE_MANAGERS[0]
  const cli = options.framework === 'svelte' ? 'shadcn-svelte' : 'shadcn'
  const url = buildRegistryPresetUrl(options.siteOrigin, options.framework, options.style)
  return `${pm.run} ${cli}@latest add ${url}`
}

export function buildIconInstallCommand(options: {
  framework: Framework
  iconLibrary: IconLibraryId
  packageManager: PackageManager
}): string {
  const pm = PACKAGE_MANAGERS.find((item) => item.id === options.packageManager) ?? PACKAGE_MANAGERS[0]
  const library = ICON_LIBRARIES.find((item) => item.id === options.iconLibrary) ?? ICON_LIBRARIES[0]
  return `${pm.add} ${library.packages[options.framework]}`
}
