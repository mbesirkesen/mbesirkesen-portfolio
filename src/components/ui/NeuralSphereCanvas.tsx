import { useEffect, useRef } from 'react'

interface Particle {
  homeX: number
  homeY: number
  driftVx: number
  driftVy: number
  x: number
  y: number
  r: number
  accent: boolean
}

export default function NeuralSphereCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let isDark = document.documentElement.classList.contains('dark')
    const observer = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark')
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    let width = 0
    let height = 0
    let prevWidth = 0
    let prevHeight = 0
    let particles: Particle[] = []
    const mouse = { x: -9999, y: -9999, active: false }
    let rafId = 0
    let lastTime = performance.now()

    const initParticles = () => {
      const margin = 18
      const count = Math.min(115, Math.max(36, Math.floor((width * height) / 14500)))
      particles = Array.from({ length: count }, (_, i) => {
        const x = margin + Math.random() * Math.max(10, width - margin * 2)
        const y = margin + Math.random() * Math.max(10, height - margin * 2)
        const angle = Math.random() * Math.PI * 2
        const speed = 3.5 + Math.random() * 5.5
        return {
          homeX: x,
          homeY: y,
          driftVx: Math.cos(angle) * speed,
          driftVy: Math.sin(angle) * speed,
          x,
          y,
          r: 1.8 + (i % 3) * 0.6,
          accent: i % 4 === 0,
        }
      })
    }

    const drawFrame = (dt: number) => {
      if (width <= 0 || height <= 0) return
      ctx.clearRect(0, 0, width, height)

      const margin = 18
      const attractRadius = 260
      const minComfortRadius = 52
      const linkDist = 135
      // Critically damped exponential smoothing: zero bounce, zero overshoot
      const followEase = 1 - Math.exp(-3.2 * dt)
      const releaseEase = 1 - Math.exp(-1.6 * dt)

      for (const p of particles) {
        p.homeX += p.driftVx * dt
        p.homeY += p.driftVy * dt

        if (p.homeX < margin) {
          p.homeX = margin
          p.driftVx = Math.abs(p.driftVx)
        } else if (p.homeX > width - margin) {
          p.homeX = width - margin
          p.driftVx = -Math.abs(p.driftVx)
        }

        if (p.homeY < margin) {
          p.homeY = margin
          p.driftVy = Math.abs(p.driftVy)
        } else if (p.homeY > height - margin) {
          p.homeY = height - margin
          p.driftVy = -Math.abs(p.driftVy)
        }

        let targetX = p.homeX
        let targetY = p.homeY
        let ease = releaseEase

        if (mouse.active) {
          const ox = p.homeX - mouse.x
          const oy = p.homeY - mouse.y
          const homeDist = Math.hypot(ox, oy)
          if (homeDist < attractRadius && homeDist > 0.001) {
            const t = 1 - homeDist / attractRadius
            // Smoothstep curve for continuous, jump-free magnetic transition
            const smooth = t * t * (3 - 2 * t)
            const desiredDist = Math.max(minComfortRadius, homeDist * (1 - 0.52 * smooth))
            const scale = desiredDist / homeDist
            targetX = mouse.x + ox * scale
            targetY = mouse.y + oy * scale
            ease = releaseEase + (followEase - releaseEase) * smooth
          }
        }

        p.x += (targetX - p.x) * ease
        p.y += (targetY - p.y) * ease
      }

      // Draw clean links (capped per node so clusters stay airy instead of tangled)
      const linkCounts = new Uint8Array(particles.length)
      const maxLinksPerNode = 3

      for (let i = 0; i < particles.length; i++) {
        if (linkCounts[i] >= maxLinksPerNode) continue
        const a = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          if (linkCounts[j] >= maxLinksPerNode) continue
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.hypot(dx, dy)
          if (dist < linkDist) {
            linkCounts[i]++
            linkCounts[j]++
            const baseAlpha = (1 - dist / linkDist) * (isDark ? 0.34 : 0.22)
            let boost = 1
            if (mouse.active) {
              const md = Math.hypot((a.x + b.x) * 0.5 - mouse.x, (a.y + b.y) * 0.5 - mouse.y)
              if (md < attractRadius) {
                boost = 1 + (1 - md / attractRadius) * 0.45
              }
            }
            const alpha = Math.min(isDark ? 0.44 : 0.3, baseAlpha * boost)
            ctx.strokeStyle = isDark
              ? `rgba(34, 211, 238, ${alpha.toFixed(3)})`
              : `rgba(15, 118, 110, ${alpha.toFixed(3)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
            if (linkCounts[i] >= maxLinksPerNode) break
          }
        }
      }

      for (const p of particles) {
        let nearCursor = 0
        if (mouse.active) {
          const md = Math.hypot(p.x - mouse.x, p.y - mouse.y)
          if (md < attractRadius) {
            nearCursor = 1 - md / attractRadius
          }
        }
        const radius = p.r + nearCursor * 0.85
        const alpha = (isDark ? 0.52 : 0.42) + nearCursor * 0.32

        ctx.beginPath()
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
        if (p.accent) {
          ctx.fillStyle = isDark
            ? `rgba(52, 211, 153, ${alpha.toFixed(3)})`
            : `rgba(4, 120, 87, ${alpha.toFixed(3)})`
        } else {
          ctx.fillStyle = isDark
            ? `rgba(34, 211, 238, ${alpha.toFixed(3)})`
            : `rgba(15, 118, 110, ${alpha.toFixed(3)})`
        }
        ctx.fill()
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (width > 0 && height > 0) {
        if (particles.length === 0 || Math.abs(width - prevWidth) > 140 || Math.abs(height - prevHeight) > 180) {
          initParticles()
          prevWidth = width
          prevHeight = height
        }
      }
      drawFrame(0.016)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        mouse.active = false
        return
      }
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        mouse.x = x
        mouse.y = y
        mouse.active = true
      } else {
        mouse.active = false
      }
    }

    const onMouseLeave = () => {
      mouse.active = false
    }

    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)

    const tick = (now: number) => {
      const dt = Math.min(0.04, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now
      drawFrame(dt)
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      observer.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  )
}
