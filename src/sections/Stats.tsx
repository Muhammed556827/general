import { useRef } from 'react'
import { useReveal, useCountUp } from '../hooks/fx'

function Stat({ value, suffix, label, delay }: { value: number; suffix: string; label: string; delay: number }) {
  const { ref, val, done } = useCountUp(value)
  return (
    <div className="reveal flex flex-col items-center gap-2 text-center" style={{ ['--rd' as string]: `${delay}s` }}>
      <span
        ref={ref}
        className={`mono text-4xl font-light tracking-tight md:text-5xl ${done ? 'text-[var(--gold)]' : 'text-[var(--text)]'}`}
        style={{
          filter: done ? 'blur(0)' : 'blur(0.5px)',
          textShadow: done ? '0 0 24px rgba(227,179,65,.35)' : 'none',
          transition: 'color .6s ease, text-shadow .6s ease',
        }}
      >
        {val}
        {suffix}
      </span>
      <span className="text-xs uppercase tracking-[0.2em] text-[var(--text-faint)]">{label}</span>
      <span
        className="hairline w-16"
        style={{ opacity: done ? 1 : 0, transition: 'opacity .8s ease .1s' }}
      />
    </div>
  )
}

const clients = [
  'JStarz', 'Alobaidi Painting', 'ZM Photography', 'Nova Construction', 'Elite Homes',
  'Prime Auto', 'Vision Group', 'Golden Care', 'Royal Detailing', 'Urban Builders',
  'NextGen Media', 'Summit Electric',
]

export default function Stats() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)
  return (
    <section ref={ref} className="section relative !py-24">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-5">
        <Stat value={500} suffix="+" label="Projects Delivered" delay={0} />
        <Stat value={95} suffix="%" label="Client Retention" delay={0.1} />
        <Stat value={24} suffix="/7" label="AI Availability" delay={0.2} />
        <Stat value={10} suffix="×" label="Faster Response" delay={0.3} />
        <Stat value={100} suffix="+" label="Businesses Automated" delay={0.4} />
      </div>

      <div className="reveal marquee mt-24 overflow-hidden" style={{ ['--rd' as string]: '0.2s' }}>
        <p className="mono mb-8 text-center text-[10px] tracking-[0.35em] text-[var(--text-faint)]">
          TRUSTED BY GROWING BUSINESSES
        </p>
        <div className="marquee-track">
          {[...clients, ...clients].map((c, i) => (
            <span key={i} className="marquee-item serif" data-hover>
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
