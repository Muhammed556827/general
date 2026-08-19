import { useEffect, useRef, useState } from 'react'
import { useReveal, prefersReducedMotion, isTouchDevice } from '../hooks/fx'

const projects = [
  { name: 'Alobaidi Painting', industry: 'Home Services', tags: ['Website', 'Branding', 'AI Chatbot', 'Photography'], metric: '+210%', metricLabel: 'online inquiries', hue: 'from-[#1d1a12] to-[#0c0b09]' },
  { name: 'Nova Construction', industry: 'Construction', tags: ['Website', 'SEO', 'Automation'], metric: '+160%', metricLabel: 'qualified leads', hue: 'from-[#15181d] to-[#0a0b0d]' },
  { name: 'Golden Care', industry: 'Healthcare', tags: ['Branding', 'Website', 'WhatsApp AI'], metric: '3.2×', metricLabel: 'booking rate', hue: 'from-[#191512] to-[#0b0a09]' },
  { name: 'Summit Electric', industry: 'Trades', tags: ['Website', 'AI Voice Agent', 'CRM'], metric: '−85%', metricLabel: 'missed calls', hue: 'from-[#141a17] to-[#090b0a]' },
]

function ProjectCard({ p, i }: { p: (typeof projects)[0]; i: number }) {
  const [hover, setHover] = useState(false)
  return (
    <article
      className="group relative h-[62vh] w-[86vw] shrink-0 overflow-hidden rounded-3xl border border-white/8 md:h-[68vh] md:w-[62vw]"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      data-hover
    >
      {/* fake screenshot surface */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${p.hue}`}
        style={{ transform: hover ? 'scale(1.06)' : 'scale(1)', transition: 'transform 1.2s ease-out' }}
      >
        <div className="absolute inset-x-8 top-8 h-8 rounded-t-xl border border-white/10 bg-black/40 backdrop-blur-sm md:inset-x-14 md:top-12">
          <div className="flex h-full items-center gap-1.5 px-4">
            {[0, 1, 2].map((d) => (
              <span key={d} className="h-2 w-2 rounded-full bg-white/15" />
            ))}
            <span className="mono ml-3 text-[8px] tracking-[0.2em] text-[var(--text-faint)]">{p.name.toLowerCase().replace(/ /g, '')}.com</span>
          </div>
        </div>
        <div className="absolute inset-x-8 top-16 bottom-0 rounded-b-xl border-x border-b border-white/10 bg-gradient-to-b from-white/4 to-transparent md:inset-x-14 md:top-20">
          <div className="p-6 md:p-10">
            <span className="serif block text-2xl text-white/25 md:text-4xl">{p.name}</span>
            <span className="mt-3 block h-1.5 w-2/5 rounded bg-white/10" />
            <span className="mt-2 block h-1.5 w-1/4 rounded bg-white/6" />
          </div>
        </div>
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-700"
          style={{
            opacity: hover ? 1 : 0,
            background: 'radial-gradient(600px circle at 50% 40%, rgba(227,179,65,.14), transparent 60%)',
          }}
        />
      </div>

      {/* details */}
      <div
        className="absolute inset-x-0 bottom-0 flex flex-col gap-3 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-6 transition-all duration-700 md:p-10"
        style={{ transform: hover ? 'translateY(0)' : 'translateY(10px)', opacity: hover ? 1 : 0.92 }}
      >
        <span className="mono text-[10px] tracking-[0.3em] text-[var(--gold)]">{String(i + 1).padStart(2, '0')} — {p.industry.toUpperCase()}</span>
        <h3 className="serif text-3xl font-medium md:text-5xl">{p.name}</h3>
        <div className="flex flex-wrap items-center gap-2">
          {p.tags.map((t) => (
            <span key={t} className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-[11px] text-[var(--text-dim)] backdrop-blur-sm">{t}</span>
          ))}
        </div>
        <div className="mt-1 flex items-baseline gap-3">
          <span className="gold-text mono text-3xl font-medium md:text-4xl">{p.metric}</span>
          <span className="text-sm text-[var(--text-dim)]">{p.metricLabel}</span>
        </div>
      </div>
    </article>
  )
}

export default function Portfolio() {
  const ref = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const [x, setX] = useState(0)
  useReveal(ref)

  useEffect(() => {
    if (prefersReducedMotion() || isTouchDevice()) return
    const onScroll = () => {
      const wrap = wrapRef.current
      const track = trackRef.current
      if (!wrap || !track) return
      const r = wrap.getBoundingClientRect()
      const total = r.height - window.innerHeight
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, total)))
      setX(-p * (track.scrollWidth - window.innerWidth))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const mobile = typeof window !== 'undefined' && isTouchDevice()

  return (
    <section id="portfolio" ref={ref} className="relative">
      <div className="section !pb-8">
        <span className="section-label reveal">Selected Work</span>
        <h2 className="section-title serif reveal" style={{ ['--rd' as string]: '0.1s' }}>
          Built for the Real World.
        </h2>
      </div>

      {mobile ? (
        <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-16 [-webkit-overflow-scrolling:touch]">
          {projects.map((p, i) => (
            <div key={p.name} className="snap-center">
              <ProjectCard p={p} i={i} />
            </div>
          ))}
        </div>
      ) : (
        <div ref={wrapRef} className="relative" style={{ height: `${projects.length * 90}vh` }}>
          <div className="sticky top-0 flex h-screen items-center overflow-hidden">
            <div
              ref={trackRef}
              className="flex gap-8 pl-[6vw] pr-[10vw]"
              style={{ transform: `translateX(${x}px)`, transition: 'transform .12s linear' }}
            >
              {projects.map((p, i) => (
                <ProjectCard key={p.name} p={p} i={i} />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
