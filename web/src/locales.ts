export type Locale = 'en' | 'ko' | 'ja'

export function parseLocale(source: string): Record<string, string> {
  const entries: Record<string, string> = {}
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

const rawLocales = import.meta.glob<string>('./locales/*.yml', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const catalogs: Record<Locale, Record<string, string>> = {
  en: parseLocale(rawLocales['./locales/en.yml']),
  ko: parseLocale(rawLocales['./locales/ko.yml']),
  ja: parseLocale(rawLocales['./locales/ja.yml']),
}

export const supportedLocales: Locale[] = ['en', 'ko', 'ja']

export function resolveLocale(locale: string | undefined): Locale {
  if (locale === 'ko' || locale === 'ja') return locale
  return 'en'
}

export function messages(locale: string | undefined) {
  const current = catalogs[resolveLocale(locale)]
  return (key: string) => current[key] ?? catalogs.en[key] ?? key
}

export function localeEntry(locale: Locale) {
  return {
    locale,
    label: catalogs[locale]['locale.label'] ?? locale,
  }
}
