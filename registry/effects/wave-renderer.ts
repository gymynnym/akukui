function drawSurface(context: CanvasRenderingContext2D, width: number, height: number, phase: number) {
  const step = Math.max(5, width / 270)
  const rows = 96
  const narrow = width < 800
  const crest = narrow ? 0.14 : 0.31
  const base = narrow ? 0.86 : 0.81
  context.clearRect(0, 0, width, height)
  for (let row = 0; row < rows; row++) {
    const z = row / rows
    const spacing = step * (0.78 + z * 0.6)
    const radius = 0.55 + z * 0.8
    const skew = Math.sin(z * 4 + phase) * 0.052
    const roll = Math.sin(phase * 0.78 + z * 5.3)
    const depth = (z - 0.5) * 0.34
    context.globalAlpha = 0.1 + 0.53 * Math.sin(z * Math.PI)
    context.beginPath()
    for (let col = -Math.ceil(width / spacing / 2); col <= width / spacing / 2 + 1; col++) {
      const x = 0.5 + (col * spacing) / width
      const edge = Math.abs(x - 0.5) * 2
      const rise = Math.exp(-(((edge - 0.99 + skew) * 3.4) ** 2))
      const swell = Math.sin(x * 8.3 - z * 4 + phase * 0.84)
      const fold = Math.cos(x * 12 + 6 * z + phase) * (0.055 + edge * 0.065)
      const y = base + depth - rise * crest * (1 + roll * 0.32) + (swell * 0.061 + fold) * (narrow ? 0.55 : 1)
      const px = x * width
      const py = y * height
      context.moveTo(px + radius, py)
      context.arc(px, py, radius, 0, 2 * Math.PI)
    }
    context.fill()
  }
}

export function startWave(canvas: HTMLCanvasElement, still = false) {
  const context = canvas.getContext('2d')
  if (!context) return
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const scheme = matchMedia('(prefers-color-scheme: dark)')
  let width = 0
  let height = 0
  let visible = false
  let phase = 0
  let frame = 0
  let last = 0

  const draw = () => {
    if (width && height) drawSurface(context, width, height, phase)
  }
  const updateColor = () => {
    context.fillStyle = getComputedStyle(canvas).color
    draw()
  }
  function animate(now: number) {
    if (now - last >= 32) {
      phase += Math.min(now - last, 64) * 0.00032
      last = now
      draw()
    }
    frame = requestAnimationFrame(animate)
  }
  function sync() {
    cancelAnimationFrame(frame)
    if (visible && !still && !reduced.matches && !document.hidden) frame = requestAnimationFrame(animate)
  }
  const resize = new ResizeObserver(() => {
    width = canvas.clientWidth
    height = canvas.clientHeight
    const ratio = Math.min(window.devicePixelRatio, 2)
    canvas.width = width * ratio
    canvas.height = height * ratio
    context.scale(ratio, ratio)
    updateColor()
  })
  const theme = new MutationObserver(updateColor)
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
  scheme.addEventListener('change', updateColor)

  return () => {
    cancelAnimationFrame(frame)
    resize.disconnect()
    theme.disconnect()
    intersection.disconnect()
    document.removeEventListener('visibilitychange', sync)
    reduced.removeEventListener('change', sync)
    scheme.removeEventListener('change', updateColor)
  }
}
