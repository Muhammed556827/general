import { useEffect, useRef, useState } from 'react'
import { useReveal } from '../hooks/fx'

const items = [
  { quote: 'They didn\'t build us a website. They built us a machine that books jobs while we sleep.', name: 'Ahmed Alobaidi', company: 'Alobaidi Painting' },
  { quote: 'The AI voice agent answers every call. We stopped losing customers to voicemail overnight.', name: 'Marcus Reid', company: 'Summit Electric' },
  { quote: 'Every detail feels considered. Clients mention the brand before they mention the service.', name: 'Sofia Nguyen', company: 'Golden Care' },
]

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null)
  const [idx, setIdx] = useState(0)
  const [visible, setVisible] = useState(true)
  useReveal(ref)

  useEffect(() => {
    const iv = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setIdx((v) => (v + 1) % items.length)
        setVisible(true)
      }, 600)
    }, 6500)
    return () => clearInterval(iv)
  }, [])

  const t = items[idx]

  return (
    <section ref={ref} className="section relative overflow-hidden">
      <div
        className="glow-orb left-1/2 top-1/2 h-[60vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 transition-all duration-1000"
        style={{ background: `radial-gradient(circle, rgba(227,179,65,${0.05 + idx * 0.02}), transparent 65%)` }}
      />
      <div className="reveal relative mx-auto max-w-4xl text-center">
        <span className="serif block text-8xl leading-none text-[rgba(227,179,65,.35)]">“</span>
        <div
          className="transition-all duration-600"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'none' : 'translateY(24px)',
            filter: visible ? 'blur(0)' : 'blur(6px)',
          }}
        >
          <blockquote className="serif text-3xl font-medium leading-snug md:text-5xl">{t.quote}</blockquote>
          <div className="mt-10 flex items-center justify-center gap-4">
            <span
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(227,179,65,.4)] serif text-lg text-[var(--gold)]"
              style={{ boxShadow: '0 0 20px rgba(227,179,65,.15)' }}
            >
              {t.name[0]}
            </span>
            <div className="text-left">
              <p className="text-sm font-medium">{t.name}</p>
              <p className="mono text-[10px] tracking-[0.25em] text-[var(--text-faint)]">{t.company.toUpperCase()}</p>
            </div>
          </div>
        </div>
        <div className="mt-12 flex justify-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => { setVisible(false); setTimeout(() => { setIdx(i); setVisible(true) }, 400) }}
              aria-label={`Testimonial ${i + 1}`}
              className="h-1 rounded-full transition-all duration-500"
              style={{ width: i === idx ? 32 : 10, background: i === idx ? 'var(--gold)' : 'rgba(255,255,255,.15)' }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
