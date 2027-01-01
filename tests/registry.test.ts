import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { effectsSchema, styleSchema } from '../registry/contract.ts'

test('all style and effect manifests satisfy the shared schema', () => {
  for (const entry of readdirSync('registry/styles', { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const raw = JSON.parse(readFileSync(join('registry/styles', entry.name, 'style.json'), 'utf8'))
    const style = styleSchema.parse(raw)
    assert.equal(style.id, entry.name)
  }
  const effects = effectsSchema.parse(JSON.parse(readFileSync('registry/effects/effects.json', 'utf8')))
  assert.equal(effects.id, 'effects')
})

test('style schema rejects unsupported frameworks, duplicate identifiers and unresolved previews', () => {
  const style = styleSchema.parse(JSON.parse(readFileSync('registry/styles/basic/style.json', 'utf8')))
  for (const invalid of [
    { id: '../basic' },
    { frameworks: ['vue'] },
    { frameworks: ['svelte', 'svelte'] },
    { components: ['button', 'button'] },
    { theme: { ...style.theme, modes: [] } },
    { preview: 'missing' },
  ]) {
    assert.equal(styleSchema.safeParse({ ...style, ...invalid }).success, false)
  }
})
