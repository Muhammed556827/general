import { useRef } from 'react'
import { useReveal, useCountUp } from '../hooks/fx'

const steps = [
  { n: '01', title: 'DISCOVERY', desc: 'We map your business, customers, and bottlenecks before touching a pixel.' },
  { n: '02', title: 'STRATEGY', desc: 'A precise blueprint: what to build, what to automate, what to expect.' },
  { n: '03', title: 'DESIGN', desc: 'Luxury identity and interfaces engineered to convert, not decorate.' },
  { n: '04', title: 'DEVELOPMENT', desc: 'Fast, resilient builds — websites, AI agents, integrations, automation.' },
  { n: '05', title: 'LAUNCH', desc: 'A controlled deployment with every system tested and connected.' },
  { n: '06', title: 'GROWTH', desc: 'Ongoing optimization. Your systems keep learning and compounding.' },
]

function CaseMetric() {
  const { ref, val, done } = useCountUp(210, 2000)
  return (
    <span ref={ref} className="gold-text mono text-6xl font-medium md:text-8xl" style={{ textShadow: done ? '0 0 40px rgba(227,179,65,.3)' : 'none' }}>
      +{val}%
    </span>
  )
}

export default function Process() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)
  return (
    <section id="process" ref={ref} className="section relative" style={{ background: 'linear-gradient(180deg, var(--bg), #0e0d0b 50%, var(--bg))' }}>
      <div className="mx-auto max-w-6xl">
        {/* Case study */}
        <div className="reveal glass-card relative mb-32 overflow-hidden p-8 md:p-14" data-hover>
          <div className="glow-orb -right-20 -top-20 h-72 w-72" style={{ background: 'radial-gradient(circle, rgba(227,179,65,.12), transparent 65%)' }} />
          <span className="mono text-[10px] tracking-[0.35em] text-[var(--gold)]">CASE STUDY — ALOBAIDI PAINTING</span>
          <div className="mt-8 grid items-center gap-10 md:grid-cols-2">
            <div>
              <h3 className="serif text-3xl font-medium leading-tight md:text-4xl">
                Complete rebrand. Luxury website. AI chatbot. Photography. Business cards.
              </h3>
              <p className="mt-5 text-sm leading-relaxed text-[var(--text-dim)] md:text-base">
                One engagement, every system connected. The result was not a new look —
                it was a new trajectory.
              </p>
              {/* growth viz */}
              <svg viewBox="0 0 220 70" className="mt-8 w-full max-w-xs">
                <polyline points="5,62 45,56 85,58 125,40 165,30 215,6" fill="none" stroke="rgba(227,179,65,.85)" strokeWidth="1.6" strokeLinecap="round" />
                <circle cx="215" cy="6" r="3" fill="var(--gold)">
                  <animate attributeName="r" values="2;4;2" dur="1.8s" repeatCount="indefinite" />
                </circle>
              </svg>
            </div>
            <div className="text-center md:text-right">
              <CaseMetric />
              <p className="mono mt-3 text-[11px] tracking-[0.3em] text-[var(--text-dim)]">ONLINE INQUIRIES</p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <span className="section-label reveal">Mission Sequence</span>
        <h2 className="section-title serif reveal" style={{ ['--rd' as string]: '0.1s' }}>
          Why Businesses Choose THE GENERAL.
        </h2>

        <div className="relative mx-auto mt-20 max-w-2xl">
          <div className="absolute left-[19px] top-0 h-full w-px bg-white/8 md:left-1/2" />
          <div
            className="absolute left-[19px] top-0 w-px bg-gradient-to-b from-[var(--gold)] to-transparent md:left-1/2"
            style={{ height: '100%', background: 'linear-gradient(180deg, var(--gold), transparent)', animation: 'timelineLight 8s linear infinite', transformOrigin: 'top' }}
          />
          <style>{`@keyframes timelineLight{0%{clip-path:inset(0 0 100% 0)}100%{clip-path:inset(0 0 0 0)}}`}</style>

          {steps.map((s, i) => (
            <div
              key={s.n}
              className={`reveal relative mb-14 flex gap-6 pl-14 md:w-1/2 md:pl-0 ${
                i % 2 === 0 ? 'md:pr-14 md:text-right' : 'md:ml-auto md:pl-14'
              }`}
              style={{ ['--rd' as string]: '0.05s' }}
            >
              <span
                className={`absolute top-1 flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(227,179,65,.35)] bg-[#0d0c0a] left-0 ${
                  i % 2 === 0 ? 'md:left-auto md:-right-5' : 'md:-left-5'
                }`}
                style={{ boxShadow: '0 0 18px rgba(227,179,65,.12)' }}
              >
                <span className="mono text-[10px] text-[var(--gold)]">{s.n}</span>
              </span>
              <div>
                <h3 className="mono text-sm tracking-[0.3em] text-[var(--gold)]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-dim)]">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
