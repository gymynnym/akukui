import { getCollection } from 'astro:content'
import type { APIRoute } from 'astro'
import { supportedLocales, type Locale } from '../locales'

const defaultSite = 'https://ui.akuk.in'

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

function parseDocId(id: string): { locale: Locale; slug: string } | null {
  const match = id.match(/^(en|ko|ja)(?:\/(.*))?$/)
  if (!match) return null
  const slug = match[2] === 'index' ? '' : (match[2] ?? '')
  return { locale: match[1] as Locale, slug }
}

function renderUrlEntry(loc: string, alternates: readonly { hreflang: string; href: string }[]): string {
  const links = alternates
    .map(
      ({ hreflang, href }) =>
        `<xhtml:link rel="alternate" hreflang="${escapeXml(hreflang)}" href="${escapeXml(href)}"/>`,
    )
    .join('')
  return `<url><loc>${escapeXml(loc)}</loc>${links}</url>`
}

export const GET: APIRoute = async ({ site }) => {
  const origin = (site?.toString() ?? defaultSite).replace(/\/$/, '')
  const url = (path: string) => `${origin}${path}`

  const homeAlternates = [
    ...supportedLocales.map((locale) => ({ hreflang: locale, href: url(`/${locale}/`) })),
    { hreflang: 'x-default', href: url('/') },
  ]

  const entries: string[] = [
    renderUrlEntry(url('/'), homeAlternates),
    ...supportedLocales.map((locale) => renderUrlEntry(url(`/${locale}/`), homeAlternates)),
  ]

  const docs = await getCollection('docs')
  const slugLocales = new Map<string, Set<Locale>>()
  for (const doc of docs) {
    const parsed = parseDocId(doc.id)
    if (!parsed || !parsed.slug) continue
    const set = slugLocales.get(parsed.slug) ?? new Set<Locale>()
    set.add(parsed.locale)
    slugLocales.set(parsed.slug, set)
  }

  for (const slug of [...slugLocales.keys()].sort()) {
    const locales = supportedLocales.filter((locale) => slugLocales.get(slug)?.has(locale))
    const alternates: { hreflang: string; href: string }[] = locales.map((locale) => ({
      hreflang: locale,
      href: url(`/${locale}/${slug}/`),
    }))
    if (locales.includes('en')) {
      alternates.push({ hreflang: 'x-default', href: url(`/en/${slug}/`) })
    }
    for (const locale of locales) {
      entries.push(renderUrlEntry(url(`/${locale}/${slug}/`), alternates))
    }
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n')

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
