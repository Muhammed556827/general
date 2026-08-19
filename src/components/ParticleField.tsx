import { useEffect, useRef } from 'react'
import { prefersReducedMotion, isTouchDevice } from '../hooks/fx'

interface P {
  x: number
  y: number
  z: number // depth 0..1
  vx: number
  vy: number
}

/**
 * Subtle gold particle network: floating points, thin connecting lines,
 * depth parallax, mouse response. Used as an absolute background layer.
 */
export default function ParticleField({
  density = 1,
  className = '',
  connectionDistance = 110,
}: {
  density?: number
  className?: string
  connectionDistance?: number
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    if (prefersReducedMotion()) return

    let w = 0
    let h = 0
    let raf = 0
    let particles: P[] = []
    const mouse = { x: -9999, y: -9999 }
    const touch = isTouchDevice()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect()
      w = rect?.width || window.innerWidth
      h = rect?.height || window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(((w * h) / (touch ? 26000 : 16000)) * density)
      particles = Array.from({ length: Math.max(18, Math.min(count, 130)) }, () => {
        const z = 0.25 + Math.random() * 0.75
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          z,
          vx: (Math.random() - 0.5) * 0.22 * z,
          vy: (Math.random() - 0.5) * 0.18 * z,
        }
      })
    }

    const onMouse = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    let t = 0
    const draw = () => {
      t += 0.004
      ctx.clearRect(0, 0, w, h)
      const cd = connectionDistance
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        // gentle mouse attraction
        const dx = mouse.x - p.x
        const dy = mouse.y - p.y
        const d2 = dx * dx + dy * dy
        if (d2 < 32400 && d2 > 1) {
          const d = Math.sqrt(d2)
          p.x += (dx / d) * 0.14 * p.z
          p.y += (dy / d) * 0.14 * p.z
        }
        if (p.x < -20) p.x = w + 20
        if (p.x > w + 20) p.x = -20
        if (p.y < -20) p.y = h + 20
        if (p.y > h + 20) p.y = -20
      }
      // connections
      ctx.lineWidth = 0.5
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < cd * cd) {
            const alpha = (1 - Math.sqrt(d2) / cd) * 0.14 * Math.min(a.z, b.z)
            ctx.strokeStyle = `rgba(227,179,65,${alpha})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
      // points
      for (const p of particles) {
        const tw = 0.55 + 0.45 * Math.sin(t * 3 + p.x * 0.02)
        ctx.fillStyle = `rgba(227,179,65,${(0.12 + 0.4 * p.z) * tw})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.1 * p.z, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    if (!touch) {
      window.addEventListener('mousemove', onMouse)
      window.addEventListener('mouseout', onLeave)
    }
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('mouseout', onLeave)
    }
  }, [density, connectionDistance])

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 ${className}`}
      aria-hidden="true"
    />
  )
}
