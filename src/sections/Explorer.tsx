import { useRef, useState } from 'react'
import { useReveal } from '../hooks/fx'

const nodes = ['AI', 'Website', 'CRM', 'Marketing', 'Sales', 'Automation', 'Data', 'Customers']
const related: Record<string, string[]> = {
  AI: ['Automation', 'Customers', 'Data', 'Sales'],
  Website: ['Marketing', 'Sales', 'Customers', 'Data'],
  CRM: ['Sales', 'Data', 'Automation', 'Customers'],
  Marketing: ['Website', 'Customers', 'Data', 'Sales'],
  Sales: ['CRM', 'Customers', 'AI', 'Data'],
  Automation: ['AI', 'CRM', 'Data', 'Sales'],
  Data: ['CRM', 'Marketing', 'Sales', 'AI'],
  Customers: ['Website', 'Marketing', 'CRM', 'AI'],
}

export default function Explorer() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)
  const [active, setActive] = useState('AI')
  const lit = new Set([active, ...(related[active] || [])])

  return (
    <section ref={ref} className="section relative overflow-hidden">
      <div className="glow-orb left-1/2 top-1/2 h-[50vmin] w-[50vmin] -translate-x-1/2 -translate-y-1/2" style={{ background: 'radial-gradient(circle, rgba(227,179,65,.1), transparent 65%)' }} />
      <div className="relative mx-auto max-w-5xl text-center">
        <span className="section-label reveal">Operating System</span>
        <h2 className="section-title serif reveal" style={{ ['--rd' as string]: '0.1s' }}>
          Your Business. Connected.
        </h2>
        <p className="section-sub reveal mx-auto" style={{ ['--rd' as string]: '0.2s' }}>
          Select a system — watch the network reorganize around it.
        </p>

        <div className="reveal relative mx-auto mt-16 aspect-square max-w-[560px]" style={{ ['--rd' as string]: '0.25s' }}>
          {/* connections */}
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
            {nodes.map((n, i) => {
              const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2
              const x = 50 + 40 * Math.cos(a)
              const y = 50 + 40 * Math.sin(a)
              return (
                <line
                  key={n}
                  x1="50" y1="50" x2={x} y2={y}
                  stroke={lit.has(n) ? 'rgba(227,179,65,.6)' : 'rgba(255,255,255,.07)'}
                  strokeWidth={lit.has(n) ? 0.5 : 0.25}
                  strokeDasharray="2 2"
                  style={{ transition: 'stroke .6s ease, stroke-width .6s ease' }}
                >
                  {lit.has(n) && (
                    <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.8s" repeatCount="indefinite" />
                  )}
                </line>
              )
            })}
          </svg>

          {/* core */}
          <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full md:h-28 md:w-28"
            style={{
              background: 'radial-gradient(circle, rgba(227,179,65,.28), rgba(227,179,65,.05) 70%)',
              boxShadow: '0 0 60px rgba(227,179,65,.25), inset 0 0 30px rgba(227,179,65,.15)',
              animation: 'corePulse 4s ease-in-out infinite',
            }}>
            <span className="mono text-[9px] tracking-[0.25em] text-[var(--gold)]">CORE</span>
          </div>
          <style>{`@keyframes corePulse{0%,100%{transform:translate(-50%,-50%) scale(1)}50%{transform:translate(-50%,-50%) scale(1.06)}}`}</style>

          {nodes.map((n, i) => {
            const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2
            const x = 50 + 40 * Math.cos(a)
            const y = 50 + 40 * Math.sin(a)
            const on = lit.has(n)
            return (
              <button
                key={n}
                onClick={() => setActive(n)}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-3 py-1.5 text-[11px] tracking-wide transition-all duration-500 md:px-4 md:py-2 md:text-xs"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  borderColor: on ? 'rgba(227,179,65,.6)' : 'rgba(255,255,255,.12)',
                  color: on ? 'var(--gold)' : 'var(--text-dim)',
                  background: on ? 'rgba(227,179,65,.1)' : 'rgba(255,255,255,.03)',
                  boxShadow: n === active ? '0 0 24px rgba(227,179,65,.3)' : 'none',
                  transform: `translate(-50%,-50%) scale(${n === active ? 1.15 : 1})`,
                  backdropFilter: 'blur(8px)',
                }}
              >
                {n}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
