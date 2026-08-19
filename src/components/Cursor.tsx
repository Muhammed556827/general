import { useEffect, useRef } from 'react'
import { isTouchDevice, prefersReducedMotion } from '../hooks/fx'

/** Futuristic cursor: gold ring + central dot with trailing. Desktop only. */
export default function Cursor() {
  const ringRef = useRef<HTMLDivElement | null>(null)
  const dotRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (isTouchDevice() || prefersReducedMotion()) return
    document.body.classList.add('custom-cursor')
    const ring = ringRef.current!
    const dot = dotRef.current!
    let mx = -100
    let my = -100
    let rx = -100
    let ry = -100
    let raf = 0
    let hover = false

    const onMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      const t = e.target as HTMLElement
      hover = !!t.closest('a, button, .glass-card, .marquee-item, [data-hover]')
    }
    const loop = () => {
      rx += (mx - rx) * 0.16
      ry += (my - ry) * 0.16
      dot.style.transform = `translate(${mx - 3}px, ${my - 3}px)`
      ring.style.transform = `translate(${rx - (hover ? 22 : 14)}px, ${ry - (hover ? 22 : 14)}px) scale(${hover ? 1.6 : 1})`
      ring.style.borderColor = hover ? 'rgba(227,179,65,.9)' : 'rgba(227,179,65,.45)'
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => {
      document.body.classList.remove('custom-cursor')
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-7 w-7 rounded-full border md:block"
        style={{ transition: 'border-color .3s ease', boxShadow: '0 0 14px rgba(227,179,65,.18)' }}
        aria-hidden="true"
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-1.5 w-1.5 rounded-full md:block"
        style={{ background: '#e3b341' }}
        aria-hidden="true"
      />
    </>
  )
}
