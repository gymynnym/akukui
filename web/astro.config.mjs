import { readdirSync, readFileSync } from 'node:fs'
import react from '@astrojs/react'
import starlight from '@astrojs/starlight'
import svelte from '@astrojs/svelte'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'
import { effectsSchema, styleSchema } from '../registry/contract.ts'
import { codeThemes } from './src/styles/code-themes.ts'

function readLocale(code) {
  const source = readFileSync(new URL(`./src/locales/${code}.yml`, import.meta.url), 'utf8')
  const entries = {}
  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trim()
    if (!line || line.startsWith('#')) continue
    const sep = line.indexOf(':')
    if (sep === -1) continue
    const key = line.slice(0, sep).trim()
    let value = line.slice(sep + 1).trim()
    if ((value.startsWith("'") && value.endsWith("'")) || (value.startsWith('"') && value.endsWith('"'))) {
      value = value.slice(1, -1)
    }
    entries[key] = value
  }
  return entries
}

const en = readLocale('en')
const ko = readLocale('ko')
const ja = readLocale('ja')

const effectsFile = new URL('../registry/effects/effects.json', import.meta.url)
const effects = effectsSchema.parse(JSON.parse(readFileSync(effectsFile, 'utf8')))
const stylesRoot = new URL('../registry/styles/', import.meta.url)

const styleFiles = readdirSync(stylesRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()
  .map((id) => new URL(`${id}/style.json`, stylesRoot))

const styles = styleFiles.map((file) => styleSchema.parse(JSON.parse(readFileSync(file, 'utf8'))))

const componentLinks = [...new Set(styles.flatMap((style) => style.components))].sort().map((component) => {
  const supported = styles.filter((style) => style.components.includes(component))
  const names = supported.map((style) => style.name).join(' / ')
  return {
    slug: `components/${component}`,
    attrs: { title: names },
  }
})

export default defineConfig({
  site: 'https://ui.akuk.in',
  publicDir: '../public',
  outDir: '../dist',
  markdown: {
    shikiConfig: { langAlias: { Dockerfile: 'dockerfile' }, themes: codeThemes },
  },
  integrations: [
    {
      name: 'akukui-style-manifests',
      hooks: {
        'astro:config:setup'({ addWatchFile }) {
          addWatchFile(effectsFile)
          styleFiles.forEach((file) => addWatchFile(file))
        },
      },
    },
    react(),
    svelte(),
    starlight({
      title: 'akukui',
      favicon: '/favicon.png',
      head: [{ tag: 'link', attrs: { rel: 'sitemap', href: '/sitemap.xml' } }],
      defaultLocale: 'en',
      locales: {
        en: { label: en['locale.label'], lang: 'en' },
        ko: { label: ko['locale.label'], lang: 'ko' },
        ja: { label: ja['locale.label'], lang: 'ja' },
      },
      customCss: ['./src/styles/web.css', './src/styles/icons.css'],
      components: {
        MarkdownContent: './src/components/global/MarkdownContent.astro',
        Header: './src/components/global/Header.astro',
        FallbackContentNotice: './src/components/global/FallbackContentNotice.astro',
        MobileMenuToggle: './src/components/global/MobileMenuToggle.astro',
        MobileMenuFooter: './src/components/global/LanguageSelect.astro',
        Footer: './src/components/global/Footer.astro',
      },
      sidebar: [
        {
          label: en['sidebar.gettingStarted'],
          translations: { ko: ko['sidebar.gettingStarted'], ja: ja['sidebar.gettingStarted'] },
          items: ['installation', 'theming'],
        },
        {
          label: en['sidebar.components'],
          translations: { ko: ko['sidebar.components'], ja: ja['sidebar.components'] },
          items: componentLinks,
        },
        {
          label: en['sidebar.effects'],
          translations: { ko: ko['sidebar.effects'], ja: ja['sidebar.effects'] },
          items: effects.components.map((name) => `effects/${name}`),
        },
      ],
      expressiveCode: false,
      pagination: false,
      lastUpdated: false,
      credits: false,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    define: { __AKUKUI_STYLES__: JSON.stringify(styles) },
  },
})
