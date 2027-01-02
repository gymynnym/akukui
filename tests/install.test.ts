import { strict as assert } from 'node:assert'
import { execFile } from 'node:child_process'
import { once } from 'node:events'
import {
  cpSync,
  existsSync,
  globSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import { createServer } from 'node:http'
import { availableParallelism, tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { after, describe, test } from 'node:test'
import { promisify } from 'node:util'
import { effectsSchema, styleSchema } from '../registry/contract.ts'

const extensions = { react: 'tsx', astro: 'astro', svelte: 'svelte' } as const

function loadCatalog() {
  const styles = readdirSync('registry/styles', { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) =>
      styleSchema.parse(JSON.parse(readFileSync(join('registry/styles', entry.name, 'style.json'), 'utf8'))),
    )
  const effects = effectsSchema.parse(JSON.parse(readFileSync('registry/effects/effects.json', 'utf8')))
  return [...styles, effects].flatMap((style) => style.frameworks.map((framework) => ({ framework, style })))
}

const run = promisify(execFile)
const packages = {
  react: ['react', 'react-dom', '@base-ui/react', 'cn'],
  astro: ['astro'],
  svelte: ['svelte', '@sveltejs/vite-plugin-svelte'],
}
const registries = loadCatalog()
const server = createServer((req, res) => {
  const path = req.url ?? ''
  if (!/^\/r\/[a-z]+\/[a-z0-9-]+\/[a-z][a-z0-9-]*\.json$/.test(path) || !existsSync('public' + path)) {
    res.writeHead(404).end()
    return
  }
  res.setHeader('Connection', 'close')
  res.setHeader('Content-Type', 'application/json')
  res.end(readFileSync('public' + path, 'utf8').replaceAll('https://ui.akuk.in/r/', origin + '/r/'))
})
server.listen(0, '127.0.0.1')
await once(server, 'listening')
after(() => server.close())
const address = server.address()
assert(address && typeof address !== 'string')
const origin = 'http://127.0.0.1:' + address.port

const concurrency = Math.max(2, Math.min(availableParallelism(), 6))

describe('registry install', { concurrency }, () => {
  for (const { framework, style } of registries) {
    const effects = style.id === 'effects'
    for (const item of effects ? style.components : [...style.components, 'preset']) {
      test(`install, build and render ${framework}/${style.id}/${item}`, async (t) => {
        const cwd = mkdtempSync(join(tmpdir(), 'akukui-'))
        t.after(() => rmSync(cwd, { recursive: true, force: true }))
        for (const folder of ['shared', framework])
          cpSync('tests/fixtures/' + folder, cwd, { recursive: true })
        const dependencies: Record<string, string> = {}
        for (const pkg of [
          ...packages[framework],
          'tailwindcss',
          '@tailwindcss/vite',
          'vite',
          'typescript',
        ]) {
          const target = join(cwd, 'node_modules', pkg)
          mkdirSync(dirname(target), { recursive: true })
          symlinkSync(resolve('node_modules', pkg), target, 'dir')
          dependencies[pkg] = JSON.parse(readFileSync(join(target, 'package.json'), 'utf8')).version
        }
        writeFileSync(
          join(cwd, 'package.json'),
          JSON.stringify({ name: 'consumer', private: true, type: 'module', dependencies }),
        )
        const base = `${origin}/r/${framework}/${style.id}`
        const cli = framework === 'svelte' ? 'shadcn-svelte' : 'shadcn'
        const bin = (name: string) => resolve('node_modules/.bin', name)
        const install = run(bin(cli), ['add', base + '/' + item + '.json', '--yes'], {
          cwd,
          env: { ...process.env, COMPONENTS_REGISTRY_URL: base },
          timeout: 60000,
        })
        install.child.stdin?.end()
        const { stdout, stderr } = await install
        const ui = framework === 'svelte' ? 'src/lib/components/ui' : 'src/components/ui'
        const components = item === 'preset' ? style.components : [item]
        for (const component of components) {
          const file = join(cwd, ui, component + '.' + extensions[framework])
          assert.ok(existsSync(file), stdout + stderr)
        }
        prepareFixture(cwd, framework, components)
        if (effects) {
          assert.ok(!existsSync(join(cwd, 'src/akukui.css')))
          const app = join(cwd, 'src/app.css')
          writeFileSync(app, "@import 'tailwindcss';")
          if (item === 'wave') {
            assert.ok(existsSync(join(cwd, ui, 'wave-renderer.ts')))
            assert.match(readFileSync(join(cwd, ui, 'wave.css'), 'utf8'), /pointer-events: none/)
          } else if (item === 'confetti') {
            assert.ok(existsSync(join(cwd, ui, 'confetti-renderer.ts')))
            assert.match(readFileSync(join(cwd, ui, 'confetti.css'), 'utf8'), /pointer-events: none/)
          } else if (item === 'firework') {
            assert.ok(existsSync(join(cwd, ui, 'firework-renderer.ts')))
            assert.match(readFileSync(join(cwd, ui, 'firework.css'), 'utf8'), /pointer-events: none/)
          } else {
            assert.match(
              readFileSync(join(cwd, ui, 'starlight.css'), 'utf8'),
              /@keyframes aku-starlight-sparkle/,
            )
          }
        } else {
          const css = readFileSync(join(cwd, 'src/akukui.css'), 'utf8')
          assert.match(css, /--aku-background/)
          for (const other of registries)
            if (other.style.id !== style.id) assert(!css.includes(other.style.id))
        }
        let html
        if (framework === 'astro') {
          await run(bin('astro'), ['build'], { cwd })
          html = readFileSync(join(cwd, 'dist/index.html'), 'utf8')
        } else {
          await run(bin('vite'), ['build'], { cwd })
          html = (await run(process.execPath, ['dist/render.js'], { cwd })).stdout
        }
        const assets = globSync('dist/**/*.css', { cwd }).map((path) => readFileSync(join(cwd, path), 'utf8'))
        if (item === 'confetti') {
          assert.match(html, /<canvas[^>]*data-slot="confetti"[^>]*aria-hidden="true"/)
          assert.match(html, /data-variant="cannons"/)
          assert.match(html, /data-manual/)
          assert.match([html, ...assets].join('\n'), /data-global/)
          return
        }
        if (item === 'firework') {
          assert.match(html, /<canvas[^>]*data-slot="firework"[^>]*aria-hidden="true"/)
          assert.match(html, /data-variant="willow"/)
          assert.match(html, /data-manual/)
          assert.match([html, ...assets].join('\n'), /data-global/)
          return
        }
        if (item === 'wave') {
          assert.match(html, /<canvas[^>]*data-slot="wave"[^>]*aria-hidden="true"/)
          assert.match(html, /data-still/)
          assert.match([html, ...assets].join('\n'), /mask-composite:\s*intersect/)
          return
        }
        if (effects) {
          assert.match(html, /data-slot="starlight"/)
          assert.match(html, /data-effort="max"/)
          assert.match([html, ...assets].join('\n'), /@keyframes aku-starlight-sparkle/)
          return
        }
        assert.match([html, ...assets].join('\n'), /--aku-primary:/)
        for (const name of components) assert.ok(html.includes(`data-slot="${name}"`))
        assert.match(html, new RegExp(`data-akukui="${style.id}"`))
        if (components.includes('sidebar')) {
          for (const slot of [
            'sidebar-wrapper',
            'sidebar-trigger',
            'sidebar-content',
            'sidebar-menu',
            'sidebar-menu-item',
            'sidebar-menu-button',
            'sidebar-inset',
          ]) {
            assert.ok(html.includes('data-slot="' + slot + '"'), slot)
          }
          assert.match(html, /data-active="true"/)
          assert.match(html, /data-mode="icon"/)
          assert.ok(!existsSync(join(cwd, ui, 'sidebar-menu-button.' + extensions[framework])))
        }
        if (style.id === 'glass' && components.includes('card')) {
          assert.match(html, /rounded-xl border bg-card\/55[\s\S]*?backdrop-blur-xs/)
          assert.match([html, ...assets].join('\n'), /\.bg-card\\\/55\s*\{/)
          assert.match([html, ...assets].join('\n'), /\.backdrop-blur-xs\s*\{/)
        }
        if (
          (framework === 'astro' && components.includes('command')) ||
          (framework !== 'react' && style.id === 'glass' && components.includes('combobox'))
        ) {
          assert.match([html, ...assets].join('\n'), /\[hidden\]\s*\{\s*display:\s*none/)
        }
        if (components.includes('command')) {
          assert.match(html, /role="combobox"/)
          assert.match(html, /role="listbox"/)
          assert.match(html, /data-slot="command-item"/)
          assert.match(html, /Ctrl N/)
          assert.match(html, /aria-disabled="true"/)
        }
        if (components.includes('combobox')) assert.match(html, /role="combobox"/)
        if (components.includes('toggle-group')) assert.match(html, /aria-label="Alignment"/)
        if (framework !== 'react' && components.includes('tooltip')) assert.match(html, /role="tooltip"/)
        if (components.includes('dialog')) {
          assert.match(html, /aria-haspopup="dialog"/)
          assert.match(html, /Open dialog/)
        }
        if (components.includes('select')) {
          assert.match(html, /aria-label="Framework"/)
          if (framework === 'react') assert.match(html, /Framework icon/)
        }
        if (components.includes('tabs')) {
          assert.match(html, /role="tablist"/)
          assert.match(html, /aria-selected="true"/)
          assert.match(html, /Notifications/)
          if (framework === 'astro') {
            assert.match(html, /data-sync-key="settings"/)
            assert.match(html, /Account icon/)
            assert.match(html, /Account panel/)
          }
        }
        if (components.includes('alert')) {
          assert.match(html, /role="alert"/)
          assert.match(html, /data-variant="destructive"/)
        }
        if (components.includes('badge')) {
          assert.match(html, /data-variant="secondary"/)
          if (framework === 'react') assert.match(html, /<a [^>]*href="\/topics\/"/)
        }
        if (components.includes('button-group')) {
          assert.match(html, /data-slot="button-group"/)
          assert.match(html, /data-orientation="vertical"/)
        }
        if (components.includes('card')) {
          assert.match(html, /<article\b/)
          assert.match(html, /data-size="sm"/)
        }
        if (components.includes('checkbox')) {
          assert.match(html, framework === 'react' ? /role="checkbox"/ : /type="checkbox"/)
        }
        if (components.includes('input')) {
          assert.match(html, /<input[^>]*data-size="sm"/)
          assert.match(html, /placeholder="Email"/)
        }
        if (components.includes('input-group')) {
          assert.match(html, /data-slot="input-group"/)
          assert.match(html, /data-slot="input-group-addon"/)
        }
        if (components.includes('kbd')) assert.match(html, /<kbd\b/)
        if (components.includes('label')) assert.match(html, /<label[^>]*data-slot="label"/)
        if (components.includes('progress')) {
          assert.match(html, /role="progressbar"/)
          assert.match(html, /data-slot="progress-indicator"/)
        }
        if (components.includes('separator')) {
          assert.match(html, /role="separator"/)
          assert.match(html, /data-orientation="vertical"/)
        }
        if (components.includes('skeleton')) assert.match(html, /aria-hidden="true"/)
        if (components.includes('slider')) {
          assert.match(html, framework === 'react' ? /data-slot="slider-thumb"/ : /type="range"/)
        }
        if (components.includes('switch')) {
          assert.match(html, /role="switch"/)
          assert.match(html, /data-size="sm"/)
        }
        if (components.includes('textarea')) assert.match(html, /<textarea[^>]*data-slot="textarea"/)
        if (components.includes('toggle')) {
          assert.match(html, /aria-pressed="true"/)
          assert.match(html, /data-variant="outline"/)
        }
        if (!components.includes('button')) return
        assert.match(html, /type="button"/)
        assert.match(html, /type="submit"/)
        assert.match(html, /disabled/)
        assert.match(html, /data-size="sm"/)
        assert.match(html, /data-variant="outline"/)
        if (style.id === 'tactile') assert.match(html, /group\/button/)
        assert.match(html, /data-variant="success"/)
        assert.match(html, /data-size="icon-xs"/)
        assert.match(html, /Save/)
        assert.match(html, /Cancel/)
      })
    }
  }
})

function prepareFixture(cwd: string, framework: keyof typeof extensions, components: string[]) {
  const paths = { react: 'src/render.tsx', astro: 'src/pages/index.astro', svelte: 'src/App.svelte' }
  const path = join(cwd, paths[framework])
  const imports = components.map((name) => {
    const title = name
      .split('-')
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join('')
    if (framework === 'react' && name === 'sidebar')
      return "import { SidebarProvider, Sidebar, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarTrigger } from './components/ui/sidebar'"
    if (framework === 'react') return `import { ${title} } from './components/ui/${name}'`
    if (framework === 'astro') return `import ${title} from '../components/ui/${name}.astro'`
    return `import ${title} from './lib/components/ui/${name}.svelte'`
  })
  const examples: Record<string, string> = {
    combobox:
      '<Combobox label="Framework" placeholder="Search frameworks" items={["React", "Astro", "Svelte"]} />',
    command:
      '<Command label="Search actions" items={[{value:"new",label:"New file",shortcut:"Ctrl N"},{value:"share",label:"Share",disabled:true}]} />',
    'context-menu':
      '<ContextMenu label="Right-click here" items={[{ value: "copy", label: "Copy" }, { value: "delete", label: "Delete", destructive: true }]} />',
    dialog: '<Dialog label="Open dialog" title="Project settings">Changes are saved automatically.</Dialog>',
    'dropdown-menu':
      '<DropdownMenu label="Actions" items={[{ value: "edit", label: "Edit" }, { value: "duplicate", label: "Duplicate" }, { value: "delete", label: "Delete", destructive: true }]} />',
    'hover-card':
      '<HoverCard label="akukui" href="/">A component registry for React, Astro and Svelte.</HoverCard>',
    popover: '<Popover label="Details">Install only the components you need.</Popover>',
    select:
      framework === 'react'
        ? '<Select label="Framework" defaultValue="astro" items={[{value:"astro",label:"Astro",icon:<span>Framework icon</span>}]} />'
        : '<Select label="Framework" placeholder="Choose a framework" items={["React", "Astro", "Svelte"]} />',
    sidebar:
      framework === 'react'
        ? '<SidebarProvider><Sidebar aria-label="Workspace" collapsible="icon"><SidebarContent><SidebarMenu><SidebarMenuItem><SidebarMenuButton isActive tooltip="Inbox"><span>Inbox</span></SidebarMenuButton></SidebarMenuItem></SidebarMenu></SidebarContent></Sidebar><SidebarInset><SidebarTrigger/></SidebarInset></SidebarProvider>'
        : '<Sidebar aria-label="Workspace" collapsible="icon" value="inbox" groups={[{label:"Workspace",items:[{value:"inbox",label:"Inbox",href:"/inbox",badge:3}]}]} />',
    tabs:
      framework === 'astro'
        ? '<Tabs label="Settings" syncKey="settings" items={[{ value: "account", label: "Account" }, { value: "alerts", label: "Notifications", content: "Updates" }]}><span slot="icon-0">Account icon</span><p slot="panel-0">Account panel</p></Tabs>'
        : '<Tabs label="Settings" items={[{ value: "account", label: "Account", content: "Edit your profile." }, { value: "alerts", label: "Notifications", content: "Choose when to receive updates." }]} />',
    'toggle-group':
      '<ToggleGroup label="Alignment" variant="outline" spacing={0} items={[{ value: "left", label: "Left" }, { value: "center", label: "Center" }, { value: "right", label: "Right" }]} />',
    tooltip: '<Tooltip label="Save">Save changes</Tooltip>',
    confetti: '<div class="relative h-64"><Confetti variant="cannons" /><Confetti manual global /></div>',
    firework: '<div class="relative h-64"><Firework variant="willow" /><Firework manual global /></div>',
    starlight: '<Starlight effort="max" />',
    wave: '<div class="relative isolate h-64"><Wave /><Wave still /></div>',
    alert: '<Alert variant="destructive"><h4>Error</h4><p>Failed</p></Alert>',
    button:
      '<Button>Save</Button><Button disabled type="submit" size="sm" variant="outline">Cancel</Button><Button variant="success" size="icon-xs" aria-label="Done">✓</Button>',
    badge:
      framework === 'react'
        ? '<Badge render={<a href="/topics/" />} variant="secondary">Topic</Badge>'
        : '<Badge variant="secondary">Topic</Badge>',
    'button-group':
      '<ButtonGroup orientation="vertical"><button type="button">A</button><button type="button">B</button></ButtonGroup>',
    card: '<Card size="sm"><h2>Post</h2></Card>',
    checkbox: framework === 'react' ? '<Checkbox defaultChecked />' : '<Checkbox checked />',
    input: '<Input size="sm" placeholder="Email" />',
    'input-group':
      '<InputGroup size="sm"><span data-slot="input-group-addon">https://</span><input placeholder="ui.akuk.in" /></InputGroup>',
    kbd: '<Kbd>K</Kbd>',
    label: '<Label>Name</Label>',
    progress: '<Progress value={60} aria-label="Progress" />',
    separator: '<Separator orientation="vertical" />',
    skeleton: '<Skeleton />',
    slider:
      framework === 'react'
        ? '<Slider defaultValue={[60]} aria-label="Volume" />'
        : '<Slider value={60} aria-label="Volume" />',
    switch: framework === 'react' ? '<Switch size="sm" defaultChecked />' : '<Switch size="sm" checked />',
    textarea: '<Textarea rows={3} placeholder="Message" />',
    toggle:
      framework === 'react'
        ? '<Toggle variant="outline" defaultPressed>Bold</Toggle>'
        : '<Toggle variant="outline" pressed>Bold</Toggle>',
  }
  const body = components
    .map((component) =>
      framework === 'react' ? examples[component].replaceAll('class=', 'className=') : examples[component],
    )
    .join('\n')
  const template = readFileSync(path, 'utf8')
  writeFileSync(path, template.replace('/* imports */', imports.join('\n')).replace('<Examples />', body))
}
