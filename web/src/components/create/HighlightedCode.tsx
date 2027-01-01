import type { ReactNode } from 'react'

const TOKEN_COLORS = {
  command: 'light-dark(#6f42c1, #d2a8ff)',
  keyword: 'light-dark(#d73a49, #ff7b72)',
  property: 'light-dark(#005cc5, #79c0ff)',
  string: 'light-dark(#032f62, #a5d6ff)',
  selector: 'light-dark(#22863a, #7ee787)',
  number: 'light-dark(#005cc5, #79c0ff)',
  punctuation: 'light-dark(#57606a, #8b949e)',
} as const

function renderShell(code: string): ReactNode[] {
  const parts = code.split(/(\s+)/)
  let wordIndex = 0

  return parts.map((part, index) => {
    if (!part) return null
    if (/^\s+$/.test(part)) return part

    const currentIndex = wordIndex++
    let color: string | undefined

    if (currentIndex === 0) {
      color = TOKEN_COLORS.command
    } else if (part.startsWith('-')) {
      color = TOKEN_COLORS.keyword
    } else if (part.startsWith('http://') || part.startsWith('https://')) {
      color = TOKEN_COLORS.string
    } else if (part === 'dlx' || part === 'add' || part === 'install') {
      color = TOKEN_COLORS.keyword
    } else if (part.includes('@')) {
      color = TOKEN_COLORS.property
    } else {
      color = TOKEN_COLORS.string
    }

    return (
      <span key={index} style={{ color }}>
        {part}
      </span>
    )
  })
}

const CSS_VALUE_TOKEN_RE =
  /('[^']*'|"[^"]*"|#[0-9a-fA-F]{3,8}\b|--[a-z0-9-]+|\b(?:light-dark|color-mix|rgb|oklab|oklch|var)\b|\b\d+(?:\.\d+)?(?:rem|px|%|em)?\b|\b(?:in|none|transparent|inset)\b|[(),;:/])/g

function renderCssValue(value: string, lineKey: number): ReactNode[] {
  const nodes: ReactNode[] = []
  let lastIndex = 0
  let tokenIndex = 0

  for (const match of value.matchAll(CSS_VALUE_TOKEN_RE)) {
    const start = match.index ?? 0
    if (start > lastIndex) {
      nodes.push(value.slice(lastIndex, start))
    }

    const token = match[0]
    let color: string | undefined

    if (token.startsWith("'") || token.startsWith('"')) {
      color = TOKEN_COLORS.string
    } else if (token.startsWith('#') || /^\d/.test(token)) {
      color = TOKEN_COLORS.number
    } else if (token.startsWith('--')) {
      color = TOKEN_COLORS.property
    } else if (
      token === 'light-dark' ||
      token === 'color-mix' ||
      token === 'rgb' ||
      token === 'oklab' ||
      token === 'oklch' ||
      token === 'var'
    ) {
      color = TOKEN_COLORS.command
    } else if (token === 'in' || token === 'none' || token === 'transparent' || token === 'inset') {
      color = TOKEN_COLORS.keyword
    } else if (/^[(),;:/]$/.test(token)) {
      color = TOKEN_COLORS.punctuation
    }

    nodes.push(
      <span key={`${lineKey}-${tokenIndex++}`} style={color ? { color } : undefined}>
        {token}
      </span>,
    )
    lastIndex = start + token.length
  }

  if (lastIndex < value.length) {
    nodes.push(value.slice(lastIndex))
  }

  return nodes
}

const SELECTOR_TOKEN_RE = /(\[|\]|=|'[^']*'|"[^"]*"|,|\{|\}|[a-zA-Z0-9_-]+)/g

function renderCssSelector(line: string, lineKey: number): ReactNode[] {
  const nodes: ReactNode[] = []
  let lastIndex = 0
  let tokenIndex = 0

  for (const match of line.matchAll(SELECTOR_TOKEN_RE)) {
    const start = match.index ?? 0
    if (start > lastIndex) {
      nodes.push(line.slice(lastIndex, start))
    }

    const token = match[0]
    let color: string | undefined

    if (token.startsWith("'") || token.startsWith('"')) {
      color = TOKEN_COLORS.string
    } else if (/^[[\]=,{}]$/.test(token)) {
      color = TOKEN_COLORS.punctuation
    } else {
      color = TOKEN_COLORS.selector
    }

    nodes.push(
      <span key={`${lineKey}-s-${tokenIndex++}`} style={{ color }}>
        {token}
      </span>,
    )
    lastIndex = start + token.length
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex))
  }

  return nodes
}

function renderCss(code: string): ReactNode[] {
  const lines = code.split('\n')

  return lines.map((line, lineIndex) => {
    const suffix = lineIndex < lines.length - 1 ? '\n' : ''
    const declMatch = line.match(/^(\s*)([a-zA-Z0-9_-]+)(\s*:\s*)(.*)$/)
    if (declMatch) {
      const [, indent, property, colon, rest] = declMatch
      return (
        <span key={lineIndex}>
          {indent}
          <span style={{ color: TOKEN_COLORS.property }}>{property}</span>
          <span style={{ color: TOKEN_COLORS.punctuation }}>{colon}</span>
          {renderCssValue(rest, lineIndex)}
          {suffix}
        </span>
      )
    }

    return (
      <span key={lineIndex}>
        {renderCssSelector(line, lineIndex)}
        {suffix}
      </span>
    )
  })
}

export function HighlightedCode({ code, lang }: { code: string; lang: 'sh' | 'css' }) {
  return <code>{lang === 'sh' ? renderShell(code) : renderCss(code)}</code>
}
