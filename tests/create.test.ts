import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  buildExportCss,
  buildIconInstallCommand,
  buildInstallCommand,
  buildScopedPreviewCss,
  defaultCreateConfig,
  parseCreateConfig,
  serializeCreateConfig,
  type CreateStyleOption,
} from '../web/src/components/create/tokens.ts'

const sampleStyles: CreateStyleOption[] = [
  {
    id: 'basic',
    name: 'Basic',
    description: 'Neutral surfaces.',
    frameworks: ['react', 'astro', 'svelte'],
    components: ['button'],
  },
  {
    id: 'tactile',
    name: 'Tactile',
    description: 'Tactile surfaces.',
    frameworks: ['react', 'svelte'],
    components: ['button'],
  },
]

test('parseCreateConfig and serializeCreateConfig round-trip custom selections and sanitize invalid input', () => {
  const defaults = defaultCreateConfig(sampleStyles)
  assert.equal(serializeCreateConfig(defaults, sampleStyles), '')

  const custom = {
    ...defaults,
    style: 'tactile',
    baseColor: 'slate' as const,
    primaryColor: 'indigo' as const,
    radius: 'lg' as const,
    iconLibrary: 'lucide' as const,
  }
  const query = serializeCreateConfig(custom, sampleStyles)
  assert.deepEqual(parseCreateConfig(query, sampleStyles), custom)

  const sanitized = parseCreateConfig(
    '?style=tactile&base=unknown&primary=bad&radius=huge&icons=nope',
    sampleStyles,
  )
  assert.equal(sanitized.style, 'tactile')
  assert.equal(sanitized.baseColor, 'default')
  assert.equal(sanitized.primaryColor, 'default')
  assert.equal(sanitized.radius, 'default')
  assert.equal(sanitized.iconLibrary, 'lucide')
})

test('buildInstallCommand and buildIconInstallCommand generate framework-accurate CLI commands', () => {
  assert.equal(
    buildInstallCommand({
      siteOrigin: 'https://ui.akuk.in/',
      framework: 'react',
      style: 'basic',
      packageManager: 'pnpm',
    }),
    'pnpm dlx shadcn@latest add https://ui.akuk.in/r/react/basic/preset.json',
  )
  assert.equal(
    buildInstallCommand({
      siteOrigin: 'https://ui.akuk.in',
      framework: 'svelte',
      style: 'tactile',
      packageManager: 'npm',
    }),
    'npx shadcn-svelte@latest add https://ui.akuk.in/r/svelte/tactile/preset.json',
  )
  assert.equal(
    buildIconInstallCommand({
      framework: 'react',
      iconLibrary: 'lucide',
      packageManager: 'bun',
    }),
    'bun add lucide-react',
  )
})

test('buildScopedPreviewCss and buildExportCss emit overrides only when tokens diverge from defaults', () => {
  const defaults = defaultCreateConfig(sampleStyles)
  assert.equal(buildScopedPreviewCss('.create-preview-scope', defaults), '')
  assert.equal(buildExportCss(defaults), '')

  const customized = {
    ...defaults,
    baseColor: 'zinc' as const,
    primaryColor: 'emerald' as const,
    radius: 'none' as const,
  }
  const previewCss = buildScopedPreviewCss('.create-preview-scope', customized)
  assert.match(previewCss, /\.create-preview-scope \[data-akukui='basic'\]/)
  assert.match(previewCss, /--aku-primary: light-dark\(#059669, #10b981\);/)
  assert.match(previewCss, /--aku-radius-md: 0rem;/)

  const exportedCss = buildExportCss(customized)
  assert.match(exportedCss, /^\[data-akukui='basic'\] \{/)
  assert.match(exportedCss, /--aku-background:/)
})
