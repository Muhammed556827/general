import { useEffect, useState } from 'react'
import ParticleField from '../components/ParticleField'
import { prefersReducedMotion } from '../hooks/fx'

export default function Hero() {
  const [stage, setStage] = useState(0)
  const [scrolled, setScrolled] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion()) {
      setStage(9)
      return
    }
    const timers = [300, 700, 1200, 1700, 2300, 2900, 3300, 3700].map((t, i) =>
      setTimeout(() => setStage(i + 1), t)
    )
    const onScroll = () => {
      const p = Math.min(1, window.scrollY / window.innerHeight)
      setScrolled(p)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      timers.forEach(clearTimeout)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const step = (n: number, delay = 0) =>
    ({
      opacity: stage >= n ? 1 : 0,
      transform: stage >= n ? 'none' : 'translateY(46px)',
      filter: stage >= n ? 'blur(0)' : 'blur(10px)',
      transition: `opacity 1.1s cubic-bezier(.16,1,.3,1) ${delay}s, transform 1.1s cubic-bezier(.16,1,.3,1) ${delay}s, filter 1.1s cubic-bezier(.16,1,.3,1) ${delay}s`,
    }) as const

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden">
      {/* cinematic glow */}
      <div
        className="glow-orb h-[70vmin] w-[90vmin]"
        style={{
          background: 'radial-gradient(circle, rgba(227,179,65,.14), rgba(60,45,15,.06) 55%, transparent 75%)',
          top: '18%',
          left: '50%',
          transform: `translateX(-50%) scale(${1 + scrolled * 0.6})`,
          opacity: stage >= 1 ? 1 - scrolled * 0.5 : 0,
          transition: 'opacity 2s ease',
          animation: 'heroGlow 12s ease-in-out infinite alternate',
        }}
      />
      <style>{`@keyframes heroGlow { from { margin-left: -6%; } to { margin-left: 6%; } }`}</style>

      {stage >= 2 && <ParticleField density={1} />}

      <div
        className="relative z-10 flex flex-col items-center px-6 text-center"
        style={{
          transform: `scale(${1 - scrolled * 0.12}) translateY(${scrolled * -40}px)`,
          opacity: 1 - scrolled * 0.9,
        }}
      >
        {/* logo mark */}
        <div style={step(3)} className="gold-sweep mb-10 inline-block rounded-sm">
          <span className="serif text-sm font-semibold tracking-[0.5em] text-[var(--gold)] md:text-base">
            THE GENERAL
          </span>
        </div>

        <h1 className="serif max-w-5xl text-[clamp(2.6rem,8.5vw,6.5rem)] font-medium leading-[1.04]">
          <span className="block" style={step(5)}>
            AI systems that
          </span>
          <span className="gold-text gold-sweep mt-1 block pb-2" style={step(6)}>
            run your business.
          </span>
        </h1>

        <p className="mt-7 max-w-xl text-base leading-relaxed text-[var(--text-dim)] md:text-lg" style={step(7)}>
          Websites, brands, and intelligent automation — engineered like a command
          center for companies that refuse to stand still.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row" style={step(8)}>
          <a href="#contact" className="btn-gold" data-hover>
            Book Strategy Call
          </a>
          <a href="#portfolio" className="btn-glass" data-hover>
            View Our Work
          </a>
        </div>
      </div>

      {/* scroll hint + system status */}
      <div
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3"
        style={{ opacity: stage >= 8 ? 1 - scrolled * 2 : 0, transition: 'opacity 1s ease .4s' }}
      >
        <span className="mono text-[9px] tracking-[0.3em] text-[var(--text-faint)]">SCROLL TO ENTER</span>
        <div className="h-10 w-px overflow-hidden bg-white/10">
          <div className="h-full w-full animate-[scrollHint_1.8s_ease-in-out_infinite] bg-[var(--gold)]" />
        </div>
        <style>{`@keyframes scrollHint { 0% { transform: translateY(-100%);} 60%,100% { transform: translateY(100%);} }`}</style>
      </div>

      <div
        className="mono absolute bottom-8 right-6 hidden text-[9px] tracking-[0.25em] text-[var(--text-faint)] md:block"
        style={{ opacity: stage >= 8 ? 0.9 : 0, transition: 'opacity 1s ease 1s' }}
      >
        SYSTEM STATUS: <span className="text-[var(--gold)]">ONLINE</span>
      </div>
    </section>
  )
}
