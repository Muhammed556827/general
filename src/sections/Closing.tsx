import { useEffect, useRef, useState } from 'react'
import { useReveal } from '../hooks/fx'
import ParticleField from '../components/ParticleField'

export function CTA() {
  const ref = useRef<HTMLElement>(null)
  const [near, setNear] = useState(false)
  useReveal(ref)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (e) => e[0].isIntersecting && setNear(true),
      { threshold: 0.3 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id="contact" ref={ref} className="section relative overflow-hidden !py-40 text-center">
      <ParticleField density={0.7} connectionDistance={90} />
      <div
        className="glow-orb left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2"
        style={{
          background: 'radial-gradient(circle, rgba(227,179,65,.16), rgba(80,60,20,.05) 55%, transparent 75%)',
          opacity: near ? 1 : 0,
          transition: 'opacity 2s ease',
        }}
      />
      <div className="relative">
        <h2 className="serif reveal text-[clamp(2.6rem,7.5vw,6rem)] font-medium leading-[1.05]">
          Ready to scale<br />
          <span className="gold-text gold-sweep inline-block">your business?</span>
        </h2>
        <p className="section-sub reveal mx-auto text-center" style={{ ['--rd' as string]: '0.15s' }}>
          We build AI systems, websites, brands, and digital experiences that help
          companies grow faster while saving hundreds of hours every year.
        </p>
        <div className="reveal mt-12" style={{ ['--rd' as string]: '0.3s' }}>
          <a href="mailto:hello@thegeneral.agency" className="btn-gold !px-10 !py-4 text-base" data-hover>
            Let's Build Something Great
          </a>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)
  const [status, setStatus] = useState(0)
  const statuses = ['AI SYSTEMS: ACTIVE', 'NETWORK: CONNECTED', 'AUTOMATION: RUNNING']
  useEffect(() => {
    const iv = setInterval(() => setStatus((s) => (s + 1) % 3), 4000)
    return () => clearInterval(iv)
  }, [])

  const cols: [string, string[]][] = [
    ['SERVICES', ['AI', 'Websites', 'Photography', 'Branding', 'Automation']],
    ['COMPANY', ['About', 'Portfolio', 'Contact']],
    ['RESOURCES', ['Resources', 'Case Studies', 'Insights']],
    ['SOCIAL', ['Instagram', 'LinkedIn', 'Facebook', 'TikTok']],
  ]

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-white/6 px-6 pb-10 pt-20 md:px-16">
      <div className="hairline absolute left-0 top-0 w-full" style={{ animation: 'footerLine 6s linear infinite', backgroundSize: '200% 100%' }} />
      <style>{`@keyframes footerLine{0%{background-position:200% 0}100%{background-position:-200% 0}}`}</style>

      <div className="mx-auto max-w-6xl">
        <div className="reveal">
          <span className="serif text-[clamp(2.4rem,8vw,5.5rem)] font-semibold tracking-[0.12em] leading-none">
            THE <span className="gold-text">GENERAL</span>
          </span>
          <p className="mono mt-4 text-[11px] tracking-[0.4em] text-[var(--text-faint)]">
            BUILD. AUTOMATE. GROW.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-10 md:grid-cols-4">
          {cols.map(([title, links], ci) => (
            <div key={title} className="reveal" style={{ ['--rd' as string]: `${ci * 0.1}s` }}>
              <h4 className="mono mb-4 text-[10px] tracking-[0.3em] text-[var(--gold)]">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l}>
                    <a href="#top" className="text-sm text-[var(--text-dim)] transition-colors duration-300 hover:text-[var(--text)]">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="reveal mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/6 pt-8 md:flex-row" style={{ ['--rd' as string]: '0.2s' }}>
          <span className="text-xs text-[var(--text-faint)]">© {new Date().getFullYear()} THE GENERAL. All rights reserved.</span>
          <span className="mono text-[10px] tracking-[0.25em] text-[var(--text-faint)] transition-opacity duration-500">
            {statuses[status].split(':')[0]}: <span className="text-[var(--gold)]">{statuses[status].split(': ')[1]}</span>
          </span>
          <a href="mailto:hello@thegeneral.agency" className="text-xs text-[var(--text-dim)] transition-colors hover:text-[var(--gold)]">
            hello@thegeneral.agency
          </a>
        </div>
      </div>
    </footer>
  )
}
