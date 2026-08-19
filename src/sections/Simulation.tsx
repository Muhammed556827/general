import { useEffect, useRef, useState } from 'react'
import { useReveal } from '../hooks/fx'

const systems = [
  { name: 'Website', msg: 'Website activates' },
  { name: 'AI Assistant', msg: 'AI activates' },
  { name: 'Customers', msg: 'Leads appear' },
  { name: 'CRM', msg: 'CRM updates' },
  { name: 'WhatsApp', msg: 'Follow-up happens' },
  { name: 'Phone', msg: 'Customer books' },
  { name: 'Analytics', msg: 'Analytics update' },
  { name: 'Invoices', msg: 'Invoice sent' },
  { name: 'Marketing', msg: 'Everything connected' },
]

export default function Simulation() {
  const ref = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [lit, setLit] = useState(0)
  useReveal(ref)

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return
        io.disconnect()
        let i = 0
        const iv = setInterval(() => {
          i += 1
          setLit(i)
          if (i >= systems.length) clearInterval(iv)
        }, 700)
      },
      { threshold: 0.45 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const complete = lit >= systems.length

  return (
    <section id="about" ref={ref} className="section relative overflow-hidden">
      <div className="mx-auto max-w-5xl text-center">
        <span className="section-label reveal">Live Simulation</span>
        <h2 className="section-title serif reveal" style={{ ['--rd' as string]: '0.1s' }}>
          Imagine Your Business, Fully Automated.
        </h2>

        <div ref={stageRef} className="reveal relative mx-auto mt-16 aspect-square max-w-[520px]" style={{ ['--rd' as string]: '0.2s' }}>
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
            {systems.map((s, i) => {
              const a = (i / systems.length) * Math.PI * 2 - Math.PI / 2
              const x = 50 + 41 * Math.cos(a)
              const y = 50 + 41 * Math.sin(a)
              const on = i < lit
              return (
                <line
                  key={s.name} x1="50" y1="50" x2={x} y2={y}
                  stroke={on ? 'rgba(227,179,65,.55)' : 'rgba(255,255,255,.06)'}
                  strokeWidth={on ? 0.45 : 0.25}
                  style={{ transition: 'stroke .8s ease' }}
                >
                  {on && <animate attributeName="stroke-dasharray" values="0 100;100 0" dur="1.2s" fill="freeze" />}
                </line>
              )
            })}
          </svg>

          <div
            className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border transition-all duration-700 md:h-32 md:w-32"
            style={{
              borderColor: complete ? 'rgba(227,179,65,.7)' : 'rgba(255,255,255,.15)',
              background: 'radial-gradient(circle, rgba(227,179,65,.14), rgba(0,0,0,.4) 75%)',
              boxShadow: complete ? '0 0 70px rgba(227,179,65,.3)' : '0 0 30px rgba(227,179,65,.08)',
            }}
          >
            <span className="serif text-sm tracking-[0.15em] text-[var(--gold)]">YOUR</span>
            <span className="serif text-sm tracking-[0.15em] text-[var(--gold)]">BUSINESS</span>
          </div>

          {systems.map((s, i) => {
            const a = (i / systems.length) * Math.PI * 2 - Math.PI / 2
            const x = 50 + 41 * Math.cos(a)
            const y = 50 + 41 * Math.sin(a)
            const on = i < lit
            return (
              <div
                key={s.name}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-2.5 py-1 text-[9px] tracking-wide transition-all duration-700 md:px-3 md:py-1.5 md:text-[10px]"
                style={{
                  left: `${x}%`, top: `${y}%`,
                  borderColor: on ? 'rgba(227,179,65,.55)' : 'rgba(255,255,255,.1)',
                  color: on ? 'var(--gold)' : 'var(--text-faint)',
                  background: on ? 'rgba(227,179,65,.08)' : 'rgba(0,0,0,.4)',
                  boxShadow: on ? '0 0 16px rgba(227,179,65,.18)' : 'none',
                  backdropFilter: 'blur(6px)',
                }}
              >
                {s.name}
              </div>
            )
          })}
        </div>

        <p
          className="serif mx-auto mt-14 max-w-2xl text-2xl italic text-[var(--text-dim)] transition-all duration-1000 md:text-3xl"
          style={{ opacity: complete ? 1 : 0.25, filter: complete ? 'blur(0)' : 'blur(2px)' }}
        >
          “Your business keeps moving. <span className="gold-text not-italic">Even when you don't.</span>”
        </p>
      </div>
    </section>
  )
}
