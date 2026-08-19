import { useEffect, useState } from 'react'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [clock, setClock] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const tick = () =>
      setClock(
        new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      )
    tick()
    const iv = setInterval(tick, 1000)
    return () => {
      window.removeEventListener('scroll', onScroll)
      clearInterval(iv)
    }
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={`flex w-full items-center justify-between gap-4 rounded-full transition-all duration-500 ${
          scrolled
            ? 'max-w-3xl border border-white/10 bg-black/50 py-2 pl-5 pr-2 shadow-[0_10px_40px_rgba(0,0,0,.6),0_0_20px_rgba(227,179,65,.06)] backdrop-blur-xl'
            : 'max-w-6xl border border-transparent bg-transparent py-3 pl-2 pr-2'
        }`}
      >
        <a href="#top" className="flex items-center gap-2" aria-label="THE GENERAL home">
          <span className="serif text-lg font-semibold tracking-[0.18em] text-[var(--text)]">
            THE <span className="gold-text">GENERAL</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-sm text-[var(--text-dim)] transition-colors duration-300 hover:text-[var(--text)]"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--gold)] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="mono hidden text-[10px] text-[var(--text-faint)] xl:block">{clock}</span>
          <a href="#contact" className="btn-gold hidden !px-5 !py-2 text-sm md:inline-flex">
            Book Strategy Call
          </a>
          <button
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/5 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span className={`h-px w-4 bg-white transition-transform duration-300 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
            <span className={`h-px w-4 bg-white transition-transform duration-300 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      {/* mobile menu */}
      <div
        className={`absolute inset-x-4 top-[72px] origin-top rounded-3xl border border-white/10 bg-black/85 p-6 backdrop-blur-2xl transition-all duration-400 lg:hidden ${
          open ? 'pointer-events-auto scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="serif text-2xl text-[var(--text-dim)] transition-colors hover:text-[var(--gold)]"
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="btn-gold mt-2 justify-center">
            Book Strategy Call
          </a>
        </div>
      </div>
    </header>
  )
}
