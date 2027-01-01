import {
  Bell,
  Bookmark,
  Check,
  Layers,
  Plus,
  RefreshCw,
  Rocket,
  Search,
  Send,
  Settings,
  Shield,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react'
import { useId, useState } from 'react'
import { resolveStyleKit } from './registry-kit'
import type { CreateConfig } from './tokens'

interface ComponentShowcaseProps {
  config: CreateConfig
  styleName: string
}

const ROLE_OPTIONS = [
  { value: 'maintainer', label: 'Maintainer' },
  { value: 'editor', label: 'Editor' },
  { value: 'viewer', label: 'Viewer' },
] as const

const MENU_ITEMS = [
  { value: 'duplicate', label: 'Duplicate workspace' },
  { value: 'export', label: 'Export tokens' },
  { value: 'archive', label: 'Archive project', destructive: true },
] as const

const ALIGN_ITEMS = [
  { value: 'left', label: 'Left' },
  { value: 'center', label: 'Center' },
  { value: 'right', label: 'Right' },
] as const

export function ComponentShowcase({ config, styleName }: ComponentShowcaseProps) {
  const [scopeEl, setScopeEl] = useState<HTMLDivElement | null>(null)
  const kit = resolveStyleKit(config.style)
  const uid = useId()

  const [projectName, setProjectName] = useState('akukui-web')
  const [domain, setDomain] = useState('ui.akuk.in')
  const [role, setRole] = useState<string>('maintainer')
  const [notes, setNotes] = useState('Ship consistent primitives across React, Astro, and Svelte.')
  const [intensity, setIntensity] = useState<number>(68)
  const [releaseAlerts, setReleaseAlerts] = useState(true)
  const [autoDeploy, setAutoDeploy] = useState(true)
  const [compactCards, setCompactCards] = useState(false)
  const [checkDocs, setCheckDocs] = useState(true)
  const [checkTests, setCheckTests] = useState(true)
  const [checkTokens, setCheckTokens] = useState(false)
  const [bookmarked, setBookmarked] = useState(true)
  const [alignment, setAlignment] = useState<string[]>(['left'])
  const [isLoading, setIsLoading] = useState(false)
  const [lastAction, setLastAction] = useState<string | null>(null)

  const {
    Alert,
    Badge,
    Button,
    ButtonGroup,
    Card,
    Checkbox,
    Command,
    Dialog,
    DialogClose,
    DropdownMenu,
    Input,
    InputGroup,
    Kbd,
    Label,
    Popover,
    Progress,
    Select,
    Separator,
    Skeleton,
    Slider,
    Switch,
    Tabs,
    Textarea,
    Toggle,
    ToggleGroup,
    Tooltip,
  } = kit

  return (
    <div
      ref={setScopeEl}
      data-akukui={config.style}
      className="create-preview-scope preview min-h-full w-full p-4 sm:p-6"
      style={{
        backgroundColor: 'var(--aku-background)',
        color: 'var(--aku-foreground)',
      }}
    >
      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-4">
          <Card size={compactCards ? 'sm' : 'default'}>
            <header className="justify-between">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Layers size={14} aria-hidden="true" />
                Workspace
              </span>
              <Badge variant="secondary">{styleName}</Badge>
            </header>
            <h3>Project settings</h3>
            <p>Configure your registry target and default publishing options.</p>
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor={`${uid}-project`}>Project name</Label>
                <Input
                  id={`${uid}-project`}
                  value={projectName}
                  onChange={(event) => setProjectName(event.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor={`${uid}-domain`}>Registry URL</Label>
                <InputGroup>
                  <span data-slot="input-group-addon">https://</span>
                  <Input
                    id={`${uid}-domain`}
                    value={domain}
                    onChange={(event) => setDomain(event.target.value)}
                    aria-label="Registry domain"
                  />
                  <span data-slot="input-group-addon">
                    <Kbd>Enter</Kbd>
                  </span>
                </InputGroup>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Access role</Label>
                <Select
                  label="Access role"
                  items={ROLE_OPTIONS}
                  value={role}
                  container={scopeEl}
                  className="w-full! justify-between!"
                  onValueChange={(next) => {
                    if (typeof next === 'string') setRole(next)
                  }}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor={`${uid}-notes`}>Release notes</Label>
                <Textarea
                  id={`${uid}-notes`}
                  rows={3}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                />
              </div>
            </div>
            <footer className="justify-end pt-1">
              <Button variant="outline" size="sm" onClick={() => setProjectName('akukui-web')}>
                Reset
              </Button>
              <Button size="sm" onClick={() => setLastAction('Saved workspace settings')}>
                <Send size={14} aria-hidden="true" />
                Save changes
              </Button>
            </footer>
          </Card>

          <Alert>
            <h4>Token sync ready</h4>
            <p>All components update together when you adjust color or radius.</p>
          </Alert>

          <Alert variant="destructive">
            <h4>Uncommitted overrides</h4>
            <p>Review local edits in src/akukui.css before reinstalling a preset.</p>
          </Alert>

          <Command
            label="Search workspace commands"
            items={[
              { value: 'alerts', label: releaseAlerts ? 'Mute release alerts' : 'Enable release alerts' },
              { value: 'density', label: compactCards ? 'Expand cards' : 'Compact cards' },
              { value: 'deploy', label: 'Deploy workspace', disabled: true },
            ]}
            onAction={(value) => {
              if (value === 'alerts') setReleaseAlerts((enabled) => !enabled)
              if (value === 'density') setCompactCards((compact) => !compact)
            }}
          />
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <Card size={compactCards ? 'sm' : 'default'}>
            <header className="justify-between">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Rocket size={14} aria-hidden="true" />
                Actions
              </span>
              <div className="flex items-center gap-1">
                <Kbd>Cmd</Kbd>
                <Kbd>K</Kbd>
              </div>
            </header>
            <h3>Buttons and badges</h3>
            <p>Primary, semantic, outline, and icon states respond to active tokens.</p>
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm">
                <Plus size={14} aria-hidden="true" />
                Primary
              </Button>
              <Button variant="secondary" size="sm">
                Secondary
              </Button>
              <Button variant="outline" size="sm">
                Outline
              </Button>
              <Button variant="ghost" size="sm">
                Ghost
              </Button>
              <Button variant="success" size="sm">
                <Check size={14} aria-hidden="true" />
                Success
              </Button>
              <Button variant="destructive" size="sm">
                <Trash2 size={14} aria-hidden="true" />
                Delete
              </Button>
              <Button variant="link" size="sm">
                Learn more
              </Button>
            </div>
            <Separator />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <ButtonGroup aria-label="View layout">
                <Button variant="outline" size="sm">
                  Board
                </Button>
                <Button variant="outline" size="sm">
                  List
                </Button>
                <Button variant="outline" size="sm">
                  Timeline
                </Button>
              </ButtonGroup>
              <div className="flex items-center gap-1.5">
                <Button variant="outline" size="icon-sm" aria-label="Search">
                  <Search size={15} aria-hidden="true" />
                </Button>
                <Button variant="outline" size="icon-sm" aria-label="Notifications">
                  <Bell size={15} aria-hidden="true" />
                </Button>
                <Button variant="outline" size="icon-sm" aria-label="Settings">
                  <Settings size={15} aria-hidden="true" />
                </Button>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Error</Badge>
              <Badge variant="ghost">Ghost</Badge>
            </div>
          </Card>

          <Card size={compactCards ? 'sm' : 'default'}>
            <header className="justify-between">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <SlidersHorizontal size={14} aria-hidden="true" />
                Controls
              </span>
              <Badge variant="outline">{intensity}%</Badge>
            </header>
            <h3>Tabs, slider and progress</h3>
            <Tabs
              label="Control views"
              defaultValue="capacity"
              items={[
                {
                  value: 'capacity',
                  label: 'Capacity',
                  content: (
                    <div className="flex flex-col gap-3 pt-2">
                      <div className="flex items-center justify-between text-xs">
                        <span>Build quota</span>
                        <span>{intensity}% used</span>
                      </div>
                      <Slider
                        value={[intensity]}
                        min={0}
                        max={100}
                        aria-label="Build quota"
                        onValueChange={(value) => {
                          const next = Array.isArray(value) ? value[0] : value
                          if (typeof next === 'number') setIntensity(next)
                        }}
                      />
                      <Progress value={intensity} aria-label="Quota progress" />
                    </div>
                  ),
                },
                {
                  value: 'format',
                  label: 'Formatting',
                  content: (
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <ToggleGroup
                        label="Text alignment"
                        variant="outline"
                        size="sm"
                        spacing={0}
                        value={alignment}
                        onValueChange={(value) => {
                          if (value.length > 0) setAlignment(value)
                        }}
                        items={ALIGN_ITEMS}
                      />
                      <Toggle
                        variant="outline"
                        size="sm"
                        pressed={bookmarked}
                        onPressedChange={setBookmarked}
                        aria-label="Bookmark"
                      >
                        <Bookmark size={14} aria-hidden="true" />
                        Pinned
                      </Toggle>
                    </div>
                  ),
                },
              ]}
            />
          </Card>

          <Card size={compactCards ? 'sm' : 'default'}>
            <header className="justify-between">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Search size={14} aria-hidden="true" />
                Quick filter
              </span>
              <Button variant="ghost" size="xs" onClick={() => setIsLoading((value) => !value)}>
                <RefreshCw size={13} aria-hidden="true" />
                {isLoading ? 'Show data' : 'Preview loading'}
              </Button>
            </header>
            <InputGroup>
              <Input type="search" placeholder="Filter components..." aria-label="Filter components" />
              <span data-slot="input-group-addon">
                <Button size="sm" variant="outline">
                  Search
                </Button>
              </span>
            </InputGroup>
            {isLoading ? (
              <div className="flex items-center gap-3 pt-1">
                <Skeleton className="size-9 shrink-0 rounded-full" />
                <div className="flex flex-1 flex-col gap-2">
                  <Skeleton className="h-3.5 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-2 pt-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Static registry build</span>
                  <Badge variant="outline">Verified</Badge>
                </div>
                <div className="flex items-center justify-between opacity-75">
                  <span>Last action</span>
                  <span>{lastAction ?? 'Ready to inspect'}</span>
                </div>
              </div>
            )}
          </Card>
        </div>

        <div className="flex min-w-0 flex-col gap-4 md:col-span-2 xl:col-span-1">
          <Card size={compactCards ? 'sm' : 'default'}>
            <header className="justify-between">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Shield size={14} aria-hidden="true" />
                Preferences
              </span>
              <Badge variant="outline">Live</Badge>
            </header>
            <h3>Notifications and density</h3>
            <p>Toggle switches and checkboxes update this preview immediately.</p>
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <Label htmlFor={`${uid}-alerts`}>Release alerts</Label>
                  <span className="text-xs opacity-70">Notify on registry updates</span>
                </div>
                <Switch id={`${uid}-alerts`} checked={releaseAlerts} onCheckedChange={setReleaseAlerts} />
              </div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <Label htmlFor={`${uid}-deploy`}>Auto deploy</Label>
                  <span className="text-xs opacity-70">Publish static assets on merge</span>
                </div>
                <Switch id={`${uid}-deploy`} checked={autoDeploy} onCheckedChange={setAutoDeploy} />
              </div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <Label htmlFor={`${uid}-compact`}>Compact cards</Label>
                  <span className="text-xs opacity-70">Use smaller card padding</span>
                </div>
                <Switch
                  id={`${uid}-compact`}
                  size="sm"
                  checked={compactCards}
                  onCheckedChange={setCompactCards}
                />
              </div>
            </div>
            <Separator />
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2.5">
                <Checkbox id={`${uid}-chk-docs`} checked={checkDocs} onCheckedChange={setCheckDocs} />
                <Label htmlFor={`${uid}-chk-docs`}>Sync localized docs</Label>
              </div>
              <div className="flex items-center gap-2.5">
                <Checkbox id={`${uid}-chk-tests`} checked={checkTests} onCheckedChange={setCheckTests} />
                <Label htmlFor={`${uid}-chk-tests`}>Verify clean fixture install</Label>
              </div>
              <div className="flex items-center gap-2.5">
                <Checkbox id={`${uid}-chk-tokens`} checked={checkTokens} onCheckedChange={setCheckTokens} />
                <Label htmlFor={`${uid}-chk-tokens`}>Include custom CSS variables</Label>
              </div>
            </div>
          </Card>

          <Card size={compactCards ? 'sm' : 'default'}>
            <header className="justify-between">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Settings size={14} aria-hidden="true" />
                Overlays
              </span>
              <Badge variant="secondary">Interactive</Badge>
            </header>
            <h3>Menus, popovers and dialogs</h3>
            <p>Test focus management and surface elevation with real Base UI overlays.</p>
            <div className="flex flex-wrap items-center gap-2">
              <Popover label="Quick note">
                <div className="flex flex-col gap-2">
                  <strong className="text-sm font-medium">Theme token active</strong>
                  <p className="m-0 text-xs opacity-75">
                    Overlay surfaces inherit your selected style and color scheme.
                  </p>
                </div>
              </Popover>
              <DropdownMenu
                label="Actions"
                items={MENU_ITEMS}
                onAction={(action) => setLastAction(`Selected: ${action}`)}
              />
              <Tooltip label="Hint">
                <span>Press Tab or Esc to navigate overlays.</span>
              </Tooltip>
              <Dialog
                label="Inspect modal"
                title="Confirm registry preset"
                popupProps={{ className: 'create-preview-portal' }}
              >
                <div className="flex flex-col gap-4">
                  <p className="m-0 text-sm opacity-80">
                    Installing this preset copies source files for the selected style directly into your
                    workspace.
                  </p>
                  <div className="flex justify-end gap-2">
                    <DialogClose
                      render={
                        <Button variant="outline" size="sm">
                          Cancel
                        </Button>
                      }
                    />
                    <DialogClose
                      render={
                        <Button size="sm" onClick={() => setLastAction('Confirmed preset dialog')}>
                          Continue
                        </Button>
                      }
                    />
                  </div>
                </div>
              </Dialog>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
