export type FireworkVariant = 'mixed' | 'chrysanthemum' | 'willow' | 'ring'

export interface FireworkOptions {
  variant?: FireworkVariant
  count?: number
  colors?: string[]
  x?: number
  y?: number
}

export interface FireworkConfig extends FireworkOptions {
  interval?: number
  manual?: boolean
}

export interface FireworkController {
  fire: (overrides?: FireworkOptions) => void
  clear: () => void
  destroy: () => void
}

type BurstPattern = Exclude<FireworkVariant, 'mixed'>

interface TrailPoint {
  x: number
  y: number
  t: number
}

interface Palette {
  primary: string
  secondary: string
  core: string
}

interface Rocket {
  x: number
  y: number
  vx: number
  vy: number
  targetY: number
  wobblePhase: number
  wobbleSpeed: number
  age: number
  palette: Palette
  pattern: BurstPattern
  count: number
  trail: TrailPoint[]
  emberCarry: number
}

interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  drag: number
  gravity: number
  color: string
  core: string
  width: number
  age: number
  life: number
  trailDuration: number
  flickerSpeed: number
  flickerPhase: number
  trail: TrailPoint[]
  reduced: boolean
  splitAt: number
  splitDone: boolean
  strobe: boolean
}

interface Flash {
  x: number
  y: number
  radius: number
  color: string
  age: number
  life: number
}

const fireworkPalettes: readonly Palette[] = [
  { primary: '#fb3c68', secondary: '#ff9db5', core: '#fff1f5' },
  { primary: '#f5b942', secondary: '#fde68a', core: '#fffdf5' },
  { primary: '#38bdf8', secondary: '#bae6fd', core: '#f0f9ff' },
  { primary: '#a855f7', secondary: '#e9d5ff', core: '#faf5ff' },
  { primary: '#2dd4bf', secondary: '#99f6e4', core: '#f0fdfa' },
  { primary: '#fb923c', secondary: '#fed7aa', core: '#fff7ed' },
]

const willowPalette: Palette = { primary: '#f5b942', secondary: '#fde68a', core: '#fffdf5' }
const patterns: readonly BurstPattern[] = ['chrysanthemum', 'willow', 'ring']
const maxSparks = 750

function random(min: number, max: number) {
  return min + Math.random() * (max - min)
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value))
}

function pick<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

function resolvePalette(colors: string[] | undefined, pattern: BurstPattern): Palette {
  if (colors?.length) {
    const primary = pick(colors)
    const secondary = colors.length > 1 ? pick(colors) : primary
    return { primary, secondary, core: '#ffffff' }
  }
  if (pattern === 'willow') return willowPalette
  return pick(fireworkPalettes)
}

let probeContext: CanvasRenderingContext2D | null | undefined

function colorLuminance(color: string): number | null {
  if (!color || color === 'transparent' || color === 'rgba(0, 0, 0, 0)') return null
  if (probeContext === undefined) {
    const probe = document.createElement('canvas')
    probe.width = 1
    probe.height = 1
    probeContext = probe.getContext('2d', { willReadFrequently: true })
  }
  if (!probeContext) return null
  probeContext.clearRect(0, 0, 1, 1)
  probeContext.fillStyle = color
  probeContext.fillRect(0, 0, 1, 1)
  const [r, g, b, a] = probeContext.getImageData(0, 0, 1, 1).data
  if (a < 38) return null
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
}

function isDarkSurface(canvas: HTMLCanvasElement): boolean {
  for (let el: HTMLElement | null = canvas.parentElement; el; el = el.parentElement) {
    const lum = colorLuminance(getComputedStyle(el).backgroundColor)
    if (lum !== null) return lum < 0.45
  }
  return matchMedia('(prefers-color-scheme: dark)').matches
}

function strokePolyline(context: CanvasRenderingContext2D, points: TrailPoint[], start: number, end: number) {
  if (end <= start) return
  context.beginPath()
  context.moveTo(points[start].x, points[start].y)
  for (let i = start + 1; i <= end; i++) context.lineTo(points[i].x, points[i].y)
  context.stroke()
}

function drawTaperedTrail(
  context: CanvasRenderingContext2D,
  points: TrailPoint[],
  color: string,
  core: string,
  width: number,
  alpha: number,
  dark: boolean,
  showTip: boolean,
) {
  const count = points.length
  if (count < 2 || alpha <= 0.01) return

  context.lineCap = 'round'
  context.lineJoin = 'round'
  context.strokeStyle = color

  const last = count - 1
  if (count <= 3) {
    context.globalAlpha = alpha * (dark ? 0.2 : 0.14)
    context.lineWidth = width * 2.4
    strokePolyline(context, points, 0, last)

    context.globalAlpha = alpha * (dark ? 0.92 : 0.85)
    context.lineWidth = width
    strokePolyline(context, points, 0, last)
  } else {
    const cut1 = Math.max(1, Math.floor(last * 0.38))
    const cut2 = Math.max(cut1 + 1, Math.floor(last * 0.72))

    context.globalAlpha = alpha * (dark ? 0.16 : 0.12)
    context.lineWidth = width * 0.35
    strokePolyline(context, points, 0, cut1)

    context.globalAlpha = alpha * (dark ? 0.48 : 0.42)
    context.lineWidth = width * 0.72
    strokePolyline(context, points, cut1, cut2)

    context.globalAlpha = alpha * (dark ? 0.22 : 0.14)
    context.lineWidth = width * 2.5
    strokePolyline(context, points, cut2, last)

    context.globalAlpha = alpha * (dark ? 0.94 : 0.88)
    context.lineWidth = width * 1.05
    strokePolyline(context, points, cut2, last)
  }

  if (showTip) {
    const head = points[last]
    context.fillStyle = core
    context.globalAlpha = alpha * (dark ? 0.9 : 0.65)
    context.beginPath()
    context.arc(head.x, head.y, Math.max(0.55, width * 0.62), 0, Math.PI * 2)
    context.fill()
  }
}

export function createFirework(canvas: HTMLCanvasElement, options: FireworkConfig = {}): FireworkController {
  const context = canvas.getContext('2d')
  const noop: FireworkController = { fire() {}, clear() {}, destroy() {} }
  if (!context) return noop

  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const scheme = matchMedia('(prefers-color-scheme: dark)')
  const rockets: Rocket[] = []
  const sparks: Spark[] = []
  const flashes: Flash[] = []
  const salvoTimers = new Set<number>()
  let width = 0
  let height = 0
  let visible = false
  let dark = true
  let frame = 0
  let last = 0
  let autoTimer = 0
  let reducedAutoFired = false
  let pendingFire: FireworkOptions | null = null

  const clearTimers = () => {
    if (autoTimer) {
      clearTimeout(autoTimer)
      autoTimer = 0
    }
    for (const id of salvoTimers) clearTimeout(id)
    salvoTimers.clear()
  }

  const updateSurface = () => {
    dark = isDarkSurface(canvas)
  }

  const appendSparks = (batch: Spark[]) => {
    sparks.push(...batch)
    if (sparks.length > maxSparks) {
      sparks.splice(0, sparks.length - maxSparks)
    }
  }

  const spawnCrackle = (originX: number, originY: number, color: string, core: string, scale: number) => {
    const twigs = Math.floor(random(3, 6))
    const batch: Spark[] = []
    for (let i = 0; i < twigs; i++) {
      const angle = (Math.PI * 2 * i) / twigs + random(-0.4, 0.4)
      const speed = random(55, 115) * scale
      batch.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        drag: random(0.9, 0.94),
        gravity: random(100, 150) * scale,
        color,
        core,
        width: random(0.65, 1.0),
        age: 0,
        life: random(0.24, 0.4),
        trailDuration: 0.12,
        flickerSpeed: random(30, 44),
        flickerPhase: random(0, Math.PI * 2),
        trail: [{ x: originX, y: originY, t: 0 }],
        reduced: false,
        splitAt: 2,
        splitDone: true,
        strobe: true,
      })
    }
    flashes.push({ x: originX, y: originY, radius: 14 * scale, color: core, age: 0, life: 0.09 })
    appendSparks(batch)
  }

  const explode = (
    originX: number,
    originY: number,
    pattern: BurstPattern,
    count: number,
    palette: Palette,
    scale: number,
  ) => {
    const batch: Spark[] = []

    if (reduced.matches) {
      const reducedCount = Math.max(18, Math.min(Math.round(count * 0.4), 36))
      const maxRadius = 76 * scale
      for (let i = 0; i < reducedCount; i++) {
        const angle = (Math.PI * 2 * i) / reducedCount + random(-0.06, 0.06)
        const inner = maxRadius * random(0.2, 0.36)
        const outer = maxRadius * random(0.62, 1.0)
        batch.push({
          x: originX + Math.cos(angle) * outer,
          y: originY + Math.sin(angle) * outer,
          vx: 0,
          vy: 0,
          drag: 1,
          gravity: 0,
          color: i % 3 === 0 ? palette.secondary : palette.primary,
          core: palette.core,
          width: random(1.0, 1.5),
          age: 0,
          life: random(1.1, 1.5),
          trailDuration: 2,
          flickerSpeed: 0,
          flickerPhase: 0,
          trail: [
            { x: originX + Math.cos(angle) * inner, y: originY + Math.sin(angle) * inner, t: 0 },
            { x: originX + Math.cos(angle) * outer, y: originY + Math.sin(angle) * outer, t: 0 },
          ],
          reduced: true,
          splitAt: 2,
          splitDone: true,
          strobe: false,
        })
      }
      flashes.push({ x: originX, y: originY, radius: 52 * scale, color: palette.primary, age: 0, life: 0.4 })
      appendSparks(batch)
      return
    }

    flashes.push({ x: originX, y: originY, radius: 68 * scale, color: palette.primary, age: 0, life: 0.16 })

    if (pattern === 'willow') {
      const goldenRatio = Math.PI * (3 - Math.sqrt(5))
      for (let i = 0; i < count; i++) {
        const z = 1 - (i / Math.max(1, count - 1)) * 2
        const radial = Math.sqrt(Math.max(0, 1 - z * z))
        const theta = goldenRatio * i + random(-0.2, 0.2)
        const shellSpeed = random(150, 225) * scale
        const vx = Math.cos(theta) * radial * shellSpeed
        const vy = Math.sin(theta) * radial * shellSpeed - 28 * scale
        const depthScale = 0.72 + (z + 1) * 0.22
        batch.push({
          x: originX,
          y: originY,
          vx,
          vy,
          drag: random(0.954, 0.97),
          gravity: random(130, 180) * scale,
          color: Math.random() < 0.7 ? palette.primary : palette.secondary,
          core: palette.core,
          width: random(0.85, 1.35) * depthScale,
          age: 0,
          life: random(1.45, 2.05),
          trailDuration: random(0.28, 0.38),
          flickerSpeed: random(22, 34),
          flickerPhase: random(0, Math.PI * 2),
          trail: [{ x: originX, y: originY, t: 0 }],
          reduced: false,
          splitAt: Math.random() < 0.08 ? random(0.7, 0.85) : 2,
          splitDone: false,
          strobe: Math.random() < 0.55,
        })
      }
      appendSparks(batch)
      return
    }

    if (pattern === 'ring') {
      const outerCount = Math.max(26, Math.round(count * 0.65))
      const innerCount = Math.max(16, count - outerCount)
      const tiltX = random(-0.78, 0.78)
      const tiltY = random(-0.68, 0.68)
      const cosX = Math.cos(tiltX)
      const sinX = Math.sin(tiltX)
      const cosY = Math.cos(tiltY)
      const outerSpeed = random(240, 295) * scale
      const hasCrossette = Math.random() < 0.5

      for (let i = 0; i < outerCount; i++) {
        const theta = (Math.PI * 2 * i) / outerCount + random(-0.03, 0.03)
        const speed = outerSpeed * random(0.94, 1.06)
        const ux = Math.cos(theta)
        const uy = Math.sin(theta)
        const vx = ux * cosY * speed
        const vy = (uy * cosX - ux * sinX * 0.45) * speed
        batch.push({
          x: originX,
          y: originY,
          vx,
          vy,
          drag: random(0.934, 0.948),
          gravity: random(135, 180) * scale,
          color: palette.primary,
          core: palette.core,
          width: random(1.0, 1.45),
          age: 0,
          life: random(1.0, 1.4),
          trailDuration: random(0.18, 0.24),
          flickerSpeed: random(24, 36),
          flickerPhase: random(0, Math.PI * 2),
          trail: [{ x: originX, y: originY, t: 0 }],
          reduced: false,
          splitAt: hasCrossette && i % 5 === 0 ? random(0.58, 0.72) : 2,
          splitDone: false,
          strobe: Math.random() < 0.3,
        })
      }

      const innerSpeed = outerSpeed * 0.48
      for (let i = 0; i < innerCount; i++) {
        const theta = random(0, Math.PI * 2)
        const phi = Math.acos(random(-1, 1))
        const speed = innerSpeed * random(0.7, 1.15)
        batch.push({
          x: originX,
          y: originY,
          vx: Math.sin(phi) * Math.cos(theta) * speed,
          vy: Math.sin(phi) * Math.sin(theta) * speed,
          drag: random(0.928, 0.945),
          gravity: random(120, 160) * scale,
          color: palette.secondary,
          core: palette.core,
          width: random(0.85, 1.25),
          age: 0,
          life: random(0.85, 1.2),
          trailDuration: random(0.15, 0.2),
          flickerSpeed: random(24, 36),
          flickerPhase: random(0, Math.PI * 2),
          trail: [{ x: originX, y: originY, t: 0 }],
          reduced: false,
          splitAt: 2,
          splitDone: true,
          strobe: false,
        })
      }
      appendSparks(batch)
      return
    }

    const goldenRatio = Math.PI * (3 - Math.sqrt(5))
    const hasCrackle = Math.random() < 0.45
    const baseSpeed = random(240, 315) * scale
    for (let i = 0; i < count; i++) {
      const z = 1 - (i / Math.max(1, count - 1)) * 2
      const radial = Math.sqrt(Math.max(0, 1 - z * z))
      const theta = goldenRatio * i + random(-0.24, 0.24)
      const shell = Math.random() < 0.78 ? random(0.84, 1.08) : random(0.42, 0.72)
      const speed = baseSpeed * shell
      const vx = Math.cos(theta) * radial * speed
      const vy = Math.sin(theta) * radial * speed
      const depthScale = 0.72 + (z + 1) * 0.22
      batch.push({
        x: originX,
        y: originY,
        vx,
        vy,
        drag: random(0.932, 0.952),
        gravity: random(140, 195) * scale,
        color: Math.random() < 0.76 ? palette.primary : palette.secondary,
        core: palette.core,
        width: random(0.95, 1.45) * depthScale,
        age: 0,
        life: random(1.05, 1.55),
        trailDuration: random(0.2, 0.27),
        flickerSpeed: random(24, 36),
        flickerPhase: random(0, Math.PI * 2),
        trail: [{ x: originX, y: originY, t: 0 }],
        reduced: false,
        splitAt: hasCrackle && Math.random() < 0.12 ? random(0.62, 0.78) : 2,
        splitDone: false,
        strobe: Math.random() < 0.4,
      })
    }
    appendSparks(batch)
  }

  const tick = (now: number) => {
    if (document.hidden || !visible) {
      frame = 0
      last = 0
      return
    }
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60
    last = now
    const scale = Math.max(0.65, Math.min(Math.min(width, height) / 400, 1.45))

    context.clearRect(0, 0, width, height)
    context.save()
    context.globalCompositeOperation = dark ? 'lighter' : 'source-over'

    for (let i = flashes.length - 1; i >= 0; i--) {
      const flash = flashes[i]
      flash.age += dt
      if (flash.age >= flash.life) {
        flashes.splice(i, 1)
        continue
      }
      const progress = flash.age / flash.life
      const alpha = Math.pow(1 - progress, 1.6) * (dark ? 0.52 : 0.28)
      const radius = flash.radius * (0.25 + progress * 0.75)
      const gradient = context.createRadialGradient(flash.x, flash.y, 0, flash.x, flash.y, radius)
      gradient.addColorStop(0, '#ffffff')
      gradient.addColorStop(0.26, flash.color)
      gradient.addColorStop(1, 'transparent')
      context.globalAlpha = alpha
      context.fillStyle = gradient
      context.beginPath()
      context.arc(flash.x, flash.y, radius, 0, Math.PI * 2)
      context.fill()
    }

    for (let i = rockets.length - 1; i >= 0; i--) {
      const rocket = rockets[i]
      rocket.age += dt
      rocket.wobblePhase += rocket.wobbleSpeed * dt
      rocket.x += (rocket.vx + Math.sin(rocket.wobblePhase) * 18 * scale) * dt
      rocket.y += rocket.vy * dt
      rocket.vy += 310 * scale * dt
      rocket.emberCarry += dt

      rocket.trail.push({ x: rocket.x, y: rocket.y, t: rocket.age })
      while (rocket.trail.length > 2 && rocket.age - rocket.trail[0].t > 0.17) {
        rocket.trail.shift()
      }

      if (rocket.emberCarry >= 0.032) {
        rocket.emberCarry = 0
        appendSparks([
          {
            x: rocket.x,
            y: rocket.y,
            vx: random(-22, 22) * scale,
            vy: random(14, 50) * scale,
            drag: 0.91,
            gravity: 150 * scale,
            color: '#f5b942',
            core: '#fffdf5',
            width: 0.7,
            age: 0,
            life: random(0.14, 0.26),
            trailDuration: 0.08,
            flickerSpeed: 28,
            flickerPhase: random(0, Math.PI * 2),
            trail: [{ x: rocket.x, y: rocket.y, t: 0 }],
            reduced: false,
            splitAt: 2,
            splitDone: true,
            strobe: false,
          },
        ])
      }

      drawTaperedTrail(context, rocket.trail, '#f5b942', '#fffdf5', 1.35, 0.92, dark, true)

      if (rocket.y <= rocket.targetY || rocket.vy >= -35) {
        explode(rocket.x, rocket.y, rocket.pattern, rocket.count, rocket.palette, scale)
        rockets.splice(i, 1)
      }
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const spark = sparks[i]
      spark.age += dt
      if (spark.age >= spark.life || spark.y > height + 40) {
        sparks.splice(i, 1)
        continue
      }

      const progress = spark.age / spark.life
      if (!spark.reduced) {
        const damping = Math.pow(spark.drag, dt * 60)
        spark.vx *= damping
        spark.vy = spark.vy * damping + spark.gravity * dt
        spark.x += spark.vx * dt
        spark.y += spark.vy * dt

        spark.trail.push({ x: spark.x, y: spark.y, t: spark.age })
        const activeDuration = spark.trailDuration * (1 - progress * 0.45)
        while (spark.trail.length > 2 && spark.age - spark.trail[0].t > activeDuration) {
          spark.trail.shift()
        }

        if (!spark.splitDone && progress >= spark.splitAt) {
          spark.splitDone = true
          spawnCrackle(spark.x, spark.y, spark.color, spark.core, scale)
        }
      }

      let alpha = 1
      if (spark.reduced) {
        if (progress < 0.25) alpha = progress / 0.25
        else if (progress > 0.55) alpha = (1 - progress) / 0.45
      } else {
        alpha = progress > 0.12 ? Math.pow(1 - (progress - 0.12) / 0.88, 1.45) : 1
        if (spark.strobe && progress > 0.58) {
          alpha *= 0.4 + 0.6 * Math.sin(spark.age * spark.flickerSpeed + spark.flickerPhase)
        }
      }
      alpha = clamp(alpha, 0, 1)
      if (alpha <= 0.01) continue

      drawTaperedTrail(
        context,
        spark.trail,
        spark.color,
        spark.core,
        spark.width * (1 - progress * 0.35),
        alpha,
        dark,
        !spark.reduced && progress < 0.78,
      )
    }

    context.restore()

    if (rockets.length > 0 || sparks.length > 0 || flashes.length > 0) {
      frame = requestAnimationFrame(tick)
    } else {
      frame = 0
      last = 0
    }
  }

  const startLoop = () => {
    if (
      !frame &&
      visible &&
      !document.hidden &&
      (rockets.length > 0 || sparks.length > 0 || flashes.length > 0)
    ) {
      last = 0
      frame = requestAnimationFrame(tick)
    }
  }

  const fire = (overrides?: FireworkOptions) => {
    const resolved: FireworkOptions = {
      variant: overrides?.variant ?? options.variant ?? 'mixed',
      count: overrides?.count ?? options.count ?? 90,
      colors: overrides?.colors?.length
        ? overrides.colors
        : options.colors?.length
          ? options.colors
          : undefined,
      x: overrides?.x ?? options.x,
      y: overrides?.y ?? options.y,
    }
    if (!width || !height) {
      pendingFire = resolved
      return
    }

    const variant = resolved.variant ?? 'mixed'
    const pattern: BurstPattern = variant === 'mixed' ? pick(patterns) : variant
    const count = Math.max(16, resolved.count ?? 90)
    const palette = resolvePalette(resolved.colors, pattern)
    const scale = Math.max(0.65, Math.min(Math.min(width, height) / 400, 1.45))

    const targetX = clamp(resolved.x ?? random(0.16, 0.84), 0.08, 0.92) * width
    const targetY = clamp(resolved.y ?? random(0.16, 0.44), 0.12, 0.72) * height

    if (reduced.matches) {
      explode(targetX, targetY, pattern, count, palette, scale)
      startLoop()
      return
    }

    const startX = clamp(targetX + random(-width * 0.18, width * 0.18), width * 0.08, width * 0.92)
    const startY = height + 6
    const rise = Math.max(80, startY - targetY)
    const gravity = 310 * scale
    const duration = clamp(Math.sqrt((2 * rise) / (gravity * 3.1)), 0.36, 0.64)
    const vx = (targetX - startX) / duration
    const vy = -(rise + 0.5 * gravity * duration * duration) / duration

    rockets.push({
      x: startX,
      y: startY,
      vx,
      vy,
      targetY,
      wobblePhase: random(0, Math.PI * 2),
      wobbleSpeed: random(7, 12),
      age: 0,
      palette,
      pattern,
      count,
      trail: [{ x: startX, y: startY, t: 0 }],
      emberCarry: 0,
    })
    startLoop()
  }

  const scheduleSalvo = (extra: number) => {
    let elapsed = 0
    for (let i = 0; i < extra; i++) {
      elapsed += random(180, 420)
      const id = window.setTimeout(() => {
        salvoTimers.delete(id)
        if (!visible || document.hidden || options.manual || reduced.matches) return
        fire()
      }, elapsed)
      salvoTimers.add(id)
    }
  }

  const scheduleNext = (initial = false) => {
    if (autoTimer) {
      clearTimeout(autoTimer)
      autoTimer = 0
    }
    if (options.manual || !visible || document.hidden) return
    if (reduced.matches) {
      if (!reducedAutoFired && width && height) {
        reducedAutoFired = true
        fire()
      }
      return
    }
    const base = Math.max(400, options.interval ?? 1400)
    const delay = initial ? 100 : random(base * 0.65, base * 1.4)
    autoTimer = window.setTimeout(() => {
      autoTimer = 0
      if (!visible || document.hidden || options.manual) return
      fire()
      const roll = Math.random()
      if (roll < 0.08) scheduleSalvo(2)
      else if (roll < 0.36) scheduleSalvo(1)
      scheduleNext(false)
    }, delay)
  }

  const clear = () => {
    clearTimers()
    rockets.length = 0
    sparks.length = 0
    flashes.length = 0
    cancelAnimationFrame(frame)
    frame = 0
    last = 0
    pendingFire = null
    if (width && height) context.clearRect(0, 0, width, height)
  }

  const sync = () => {
    updateSurface()
    if (visible && !document.hidden) {
      if (pendingFire && width && height) {
        const queued = pendingFire
        pendingFire = null
        fire(queued)
      }
      if (!options.manual && width && height && !autoTimer) {
        scheduleNext(rockets.length === 0 && sparks.length === 0)
      }
      startLoop()
    } else {
      clearTimers()
      if (frame) {
        cancelAnimationFrame(frame)
        frame = 0
        last = 0
      }
    }
  }

  const resize = new ResizeObserver(() => {
    width = canvas.clientWidth
    height = canvas.clientHeight
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    context.setTransform(ratio, 0, 0, ratio, 0, 0)
    sync()
  })

  const theme = new MutationObserver(updateSurface)
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })

  resize.observe(canvas)
  for (let element: HTMLElement | null = canvas; element; element = element.parentElement) {
    theme.observe(element, { attributeFilter: ['class', 'style', 'data-theme'] })
  }
  intersection.observe(canvas)
  document.addEventListener('visibilitychange', sync)
  reduced.addEventListener('change', sync)
  scheme.addEventListener('change', updateSurface)

  return {
    fire,
    clear,
    destroy() {
      clear()
      resize.disconnect()
      theme.disconnect()
      intersection.disconnect()
      document.removeEventListener('visibilitychange', sync)
      reduced.removeEventListener('change', sync)
      scheme.removeEventListener('change', updateSurface)
    },
  }
}
