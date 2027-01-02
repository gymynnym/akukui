export type ConfettiVariant = 'burst' | 'cannons' | 'fireworks'

export interface ConfettiOptions {
  variant?: ConfettiVariant
  count?: number
  colors?: string[]
}

export interface ConfettiController {
  fire: (overrides?: ConfettiOptions) => void
  clear: () => void
  destroy: () => void
}

type Shape = 'ribbon' | 'square' | 'circle'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  drag: number
  gravity: number
  width: number
  height: number
  color: string
  shape: Shape
  rotation: number
  rotationSpeed: number
  tilt: number
  tiltSpeed: number
  swayPhase: number
  swaySpeed: number
  swayAmplitude: number
  age: number
  life: number
  reduced: boolean
}

const defaultColors = ['#f43f5e', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899']
const shapes: Shape[] = ['ribbon', 'ribbon', 'square', 'circle']
const maxParticles = 450

function random(min: number, max: number) {
  return min + Math.random() * (max - min)
}

function createParticle(
  x: number,
  y: number,
  angle: number,
  speed: number,
  colors: string[],
  scale: number,
  reduced: boolean,
): Particle {
  const shape = shapes[Math.floor(Math.random() * shapes.length)]
  const size = random(5.5, 10) * Math.max(0.85, Math.min(scale, 1.25))
  const width = shape === 'ribbon' ? size * 0.52 : size * 0.78
  const height = shape === 'ribbon' ? size * 1.45 : width

  return {
    x,
    y,
    vx: reduced ? 0 : Math.cos(angle) * speed,
    vy: reduced ? 0 : Math.sin(angle) * speed,
    drag: random(0.925, 0.96),
    gravity: random(380, 560) * Math.max(0.75, scale),
    width,
    height,
    color: colors[Math.floor(Math.random() * colors.length)],
    shape,
    rotation: random(0, Math.PI * 2),
    rotationSpeed: reduced ? 0 : random(-8, 8),
    tilt: random(0, Math.PI * 2),
    tiltSpeed: reduced ? 0 : random(5, 11),
    swayPhase: random(0, Math.PI * 2),
    swaySpeed: random(3.5, 6.5),
    swayAmplitude: reduced ? 0 : random(18, 46) * Math.max(0.7, scale),
    age: 0,
    life: reduced ? random(1.1, 1.6) : random(1.9, 3.1),
    reduced,
  }
}

function drawParticle(context: CanvasRenderingContext2D, particle: Particle) {
  const progress = particle.age / particle.life
  let alpha = 1
  if (particle.reduced) {
    if (progress < 0.2) alpha = progress / 0.2
    else if (progress > 0.55) alpha = (1 - progress) / 0.45
  } else if (progress > 0.7) {
    alpha = (1 - progress) / 0.3
  }
  alpha = Math.max(0, Math.min(1, alpha))
  if (alpha <= 0) return

  context.save()
  context.globalAlpha = alpha
  context.translate(particle.x, particle.y)
  context.rotate(particle.rotation)

  const flip = particle.reduced ? 1 : Math.cos(particle.tilt)
  const scaleY = Math.sign(flip || 1) * Math.max(0.18, Math.abs(flip))
  context.scale(1, scaleY)
  context.fillStyle = particle.color

  if (particle.shape === 'circle') {
    context.beginPath()
    context.arc(0, 0, particle.width * 0.5, 0, Math.PI * 2)
    context.fill()
  } else {
    context.fillRect(-particle.width / 2, -particle.height / 2, particle.width, particle.height)
  }

  if (!particle.reduced && flip < 0) {
    context.fillStyle = 'rgb(0 0 0 / 0.16)'
    if (particle.shape === 'circle') {
      context.beginPath()
      context.arc(0, 0, particle.width * 0.5, 0, Math.PI * 2)
      context.fill()
    } else {
      context.fillRect(-particle.width / 2, -particle.height / 2, particle.width, particle.height)
    }
  }
  context.restore()
}

export function createConfetti(
  canvas: HTMLCanvasElement,
  options: ConfettiOptions & { manual?: boolean } = {},
): ConfettiController {
  const context = canvas.getContext('2d')
  const noop: ConfettiController = { fire() {}, clear() {}, destroy() {} }
  if (!context) return noop

  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const particles: Particle[] = []
  const timers = new Set<number>()
  let width = 0
  let height = 0
  let visible = false
  let frame = 0
  let last = 0
  let autoFired = false
  let pendingFire: ConfettiOptions | null = null

  const schedule = (fn: () => void, delay: number) => {
    const id = window.setTimeout(() => {
      timers.delete(id)
      fn()
    }, delay)
    timers.add(id)
  }

  const clearTimers = () => {
    for (const id of timers) clearTimeout(id)
    timers.clear()
  }

  const appendParticles = (batch: Particle[]) => {
    particles.push(...batch)
    if (particles.length > maxParticles) {
      particles.splice(0, particles.length - maxParticles)
    }
  }

  const emit = (
    originX: number,
    originY: number,
    count: number,
    minAngle: number,
    maxAngle: number,
    minSpeed: number,
    maxSpeed: number,
    colors: string[],
    scale: number,
  ) => {
    const batch: Particle[] = []
    if (reduced.matches) {
      const reducedCount = Math.max(12, Math.min(Math.round(count * 0.4), 36))
      for (let i = 0; i < reducedCount; i++) {
        batch.push(
          createParticle(
            random(width * 0.14, width * 0.86),
            random(height * 0.18, height * 0.78),
            0,
            0,
            colors,
            scale,
            true,
          ),
        )
      }
      appendParticles(batch)
      return
    }
    for (let i = 0; i < count; i++) {
      const angle = random(minAngle, maxAngle)
      const speed = random(minSpeed, maxSpeed) * scale
      batch.push(createParticle(originX, originY, angle, speed, colors, scale, false))
    }
    appendParticles(batch)
  }

  const tick = (now: number) => {
    if (document.hidden || !visible) {
      frame = 0
      last = 0
      return
    }
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60
    last = now
    context.clearRect(0, 0, width, height)

    for (let i = particles.length - 1; i >= 0; i--) {
      const particle = particles[i]
      particle.age += dt
      if (particle.age >= particle.life || particle.y - particle.height > height + 24) {
        particles.splice(i, 1)
        continue
      }
      if (!particle.reduced) {
        const damping = Math.pow(particle.drag, dt * 60)
        particle.vx *= damping
        particle.vy = particle.vy * damping + particle.gravity * dt
        particle.swayPhase += particle.swaySpeed * dt
        particle.x += (particle.vx + Math.sin(particle.swayPhase) * particle.swayAmplitude) * dt
        particle.y += particle.vy * dt
        particle.rotation += particle.rotationSpeed * dt
        particle.tilt += particle.tiltSpeed * dt
      }
      drawParticle(context, particle)
    }

    if (particles.length > 0) {
      frame = requestAnimationFrame(tick)
    } else {
      frame = 0
      last = 0
    }
  }

  const startLoop = () => {
    if (!frame && visible && !document.hidden && particles.length > 0) {
      last = 0
      frame = requestAnimationFrame(tick)
    }
  }

  const fire = (overrides?: ConfettiOptions) => {
    const resolved: ConfettiOptions = {
      variant: overrides?.variant ?? options.variant ?? 'burst',
      count: overrides?.count ?? options.count ?? 80,
      colors: overrides?.colors?.length
        ? overrides.colors
        : options.colors?.length
          ? options.colors
          : defaultColors,
    }
    if (!width || !height) {
      pendingFire = resolved
      return
    }

    const variant = resolved.variant ?? 'burst'
    const count = Math.max(1, resolved.count ?? 80)
    const colors = resolved.colors ?? defaultColors
    const scale = Math.max(0.65, Math.min(Math.min(width, height) / 400, 1.5))

    if (reduced.matches) {
      emit(width * 0.5, height * 0.5, count, 0, Math.PI * 2, 0, 0, colors, scale)
      startLoop()
      return
    }

    if (variant === 'cannons') {
      const half = Math.max(1, Math.round(count / 2))
      emit(width * 0.03, height * 0.92, half, -Math.PI * 0.42, -Math.PI * 0.16, 480, 920, colors, scale)
      emit(width * 0.97, height * 0.92, half, -Math.PI * 0.84, -Math.PI * 0.58, 480, 920, colors, scale)
      startLoop()
      return
    }

    if (variant === 'fireworks') {
      const origins = [
        [0.28, 0.38, 0],
        [0.72, 0.34, 220],
        [0.5, 0.42, 460],
      ] as const
      const perBurst = Math.max(10, Math.round(count / origins.length))
      for (const [ox, oy, delay] of origins) {
        const launch = () => {
          emit(
            width * (ox + random(-0.05, 0.05)),
            height * (oy + random(-0.05, 0.05)),
            perBurst,
            0,
            Math.PI * 2,
            240,
            620,
            colors,
            scale,
          )
          startLoop()
        }
        if (delay === 0) launch()
        else schedule(launch, delay)
      }
      return
    }

    emit(width * 0.5, height * 0.62, count, -Math.PI * 0.92, -Math.PI * 0.08, 340, 820, colors, scale)
    startLoop()
  }

  const clear = () => {
    clearTimers()
    particles.length = 0
    cancelAnimationFrame(frame)
    frame = 0
    last = 0
    pendingFire = null
    if (width && height) context.clearRect(0, 0, width, height)
  }

  const sync = () => {
    if (visible && !document.hidden) {
      if (pendingFire && width && height) {
        const queued = pendingFire
        pendingFire = null
        fire(queued)
      } else if (!options.manual && !autoFired && width && height) {
        autoFired = true
        fire()
      }
      startLoop()
    } else if (frame) {
      cancelAnimationFrame(frame)
      frame = 0
      last = 0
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

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })

  resize.observe(canvas)
  intersection.observe(canvas)
  document.addEventListener('visibilitychange', sync)

  return {
    fire,
    clear,
    destroy() {
      clear()
      resize.disconnect()
      intersection.disconnect()
      document.removeEventListener('visibilitychange', sync)
    },
  }
}
