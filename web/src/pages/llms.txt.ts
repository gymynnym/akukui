import { getCollection } from 'astro:content'
import type { APIRoute } from 'astro'
import { effectsSchema } from '../../../registry/contract'
import effectMetadata from '../../../registry/effects/effects.json'
import { styles, supportedStyles } from '../style-support'

const defaultSite = 'https://ui.akuk.in'
const effects = effectsSchema.parse(effectMetadata)

function parseEnglishSlug(id: string): string | null {
  const match = id.match(/^en\/(.+)$/)
  if (!match || match[1] === 'index') return null
  return match[1]
}

export const GET: APIRoute = async ({ site }) => {
  const origin = (site?.toString() ?? defaultSite).replace(/\/$/, '')
  const url = (path: string) => `${origin}${path}`

  const docs = await getCollection('docs')
  const enDocs = new Map<string, { title: string; description: string }>()
  for (const doc of docs) {
    const slug = parseEnglishSlug(doc.id)
    if (!slug) continue
    enDocs.set(slug, {
      title: doc.data.title,
      description: doc.data.description ?? '',
    })
  }

  const gettingStartedSlugs = ['installation', 'theming', 'create']
  const gettingStartedLines = gettingStartedSlugs.flatMap((slug) => {
    const doc = enDocs.get(slug)
    if (!doc) return []
    const suffix = doc.description ? `: ${doc.description}` : ''
    return [`- [${doc.title}](${url(`/en/${slug}/`)})${suffix}`]
  })

  const styleLines = styles.map((style) => {
    const frameworks = style.frameworks.join(', ')
    const presets = style.frameworks
      .map((framework) => `\`${url(`/r/${framework}/${style.id}/preset.json`)}\``)
      .join(', ')
    return `- **${style.name}** (\`${style.id}\`): ${style.description} Frameworks: ${frameworks}. Presets: ${presets}`
  })

  const componentSlugs = [...new Set(styles.flatMap((style) => style.components))].sort()
  const componentLines = componentSlugs.map((slug) => {
    const doc = enDocs.get(`components/${slug}`)
    const title = doc?.title ?? slug
    const description = doc?.description ? `${doc.description} ` : ''
    const styleIds = supportedStyles(slug)
      .map((style) => style.id)
      .join(', ')
    return `- [${title}](${url(`/en/components/${slug}/`)}): ${description}Registry item: \`${slug}\`. Styles: ${styleIds}.`
  })

  const effectLines = [...effects.components].sort().map((slug) => {
    const doc = enDocs.get(`effects/${slug}`)
    const title = doc?.title ?? slug
    const description = doc?.description ? `${doc.description} ` : ''
    const frameworks = effects.frameworks.join(', ')
    return `- [${title}](${url(`/en/effects/${slug}/`)}): ${description}Registry endpoint: \`${url(`/r/<framework>/effects/${slug}.json`)}\`. Frameworks: ${frameworks}.`
  })

  const body = [
    '# akukui',
    '',
    '> Install customizable UI components and standalone effects for React, Astro, and Svelte directly into your project via shadcn-compatible registries.',
    '',
    `- Site: ${origin}`,
    `- Component endpoint: \`${origin}/r/<framework>/<style>/<name>.json\``,
    `- Style preset endpoint: \`${origin}/r/<framework>/<style>/preset.json\``,
    `- Effect endpoint: \`${origin}/r/<framework>/effects/<name>.json\``,
    '- Theme stylesheet: installed at `src/akukui.css` (import once in the app entry or layout).',
    '- CLI usage:',
    `  - React: \`npx shadcn@latest add ${origin}/r/react/<style>/<name>.json\``,
    `  - Astro: \`npx shadcn@latest add ${origin}/r/astro/<style>/<name>.json\``,
    `  - Svelte: \`npx shadcn-svelte@latest add ${origin}/r/svelte/<style>/<name>.json\``,
    '',
    '## Getting Started',
    '',
    ...gettingStartedLines,
    '',
    '## Styles',
    '',
    ...styleLines,
    '',
    '## Components',
    '',
    ...componentLines,
    '',
    '## Effects',
    '',
    ...effectLines,
    '',
    '## Optional',
    '',
    `- [Korean documentation](${url('/ko/installation/')}): Korean localized documentation.`,
    `- [Japanese documentation](${url('/ja/installation/')}): Japanese localized documentation.`,
    `- [Sitemap](${url('/sitemap.xml')}): Full multilingual XML sitemap.`,
    '',
  ].join('\n')

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
