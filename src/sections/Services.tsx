import { useRef } from 'react'
import { useReveal, useCardTilt } from '../hooks/fx'

/* ------- mini animated visuals (pure CSS/SVG) ------- */

const ChatVisual = () => (
  <div className="flex h-full flex-col justify-end gap-1.5 p-3">
    <div className="max-w-[75%] rounded-xl rounded-bl-sm bg-white/8 px-3 py-1.5 text-[10px] text-[var(--text-dim)] animate-[chatA_6s_ease-in-out_infinite]">
      Do you take same-day bookings?
    </div>
    <div className="ml-auto max-w-[75%] rounded-xl rounded-br-sm bg-[rgba(227,179,65,.18)] px-3 py-1.5 text-[10px] text-[var(--gold)] animate-[chatB_6s_ease-in-out_infinite]">
      Yes — I can book you for 4:30 PM today.
    </div>
    <style>{`@keyframes chatA{0%,8%{opacity:0;transform:translateY(6px)}16%,88%{opacity:1;transform:none}96%,100%{opacity:0}}
@keyframes chatB{0%,28%{opacity:0;transform:translateY(6px)}38%,92%{opacity:1;transform:none}100%{opacity:0}}`}</style>
  </div>
)

const WaveVisual = () => (
  <div className="flex h-full flex-col items-center justify-center gap-3">
    <div className="flex h-8 items-center gap-[3px]">
      {Array.from({ length: 22 }).map((_, i) => (
        <span
          key={i}
          className="w-[2px] rounded-full bg-[var(--gold)]"
          style={{ animation: `wave 1.1s ease-in-out ${i * 0.07}s infinite`, height: '30%' }}
        />
      ))}
    </div>
    <span className="mono text-[9px] tracking-[0.3em] text-[var(--text-faint)] animate-[status_9s_linear_infinite]">
      LISTENING…
    </span>
    <style>{`@keyframes wave{0%,100%{height:20%}50%{height:100%}}
@keyframes status{0%,30%{opacity:1;content:''}33%{opacity:0}36%,63%{opacity:.9}66%{opacity:0}69%,96%{opacity:.8}100%{opacity:0}}`}</style>
  </div>
)

const FlowVisual = () => (
  <svg viewBox="0 0 200 90" className="h-full w-full p-2">
    <path d="M20 45 C 70 10, 130 80, 180 45" fill="none" stroke="rgba(227,179,65,.35)" strokeWidth="1" strokeDasharray="4 6">
      <animate attributeName="stroke-dashoffset" from="40" to="0" dur="2.4s" repeatCount="indefinite" />
    </path>
    <path d="M20 45 C 70 80, 130 10, 180 45" fill="none" stroke="rgba(227,179,65,.2)" strokeWidth="1" strokeDasharray="4 6">
      <animate attributeName="stroke-dashoffset" from="0" to="40" dur="2.8s" repeatCount="indefinite" />
    </path>
    {[20, 100, 180].map((x, i) => (
      <circle key={i} cx={x} cy={45} r="3.5" fill="rgba(227,179,65,.7)">
        <animate attributeName="opacity" values="1;.3;1" dur="2s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
      </circle>
    ))}
  </svg>
)

const LayoutVisual = () => (
  <div className="grid h-full grid-cols-3 grid-rows-3 gap-1.5 p-3">
    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
      <div
        key={i}
        className="rounded-md border border-white/10 bg-white/5"
        style={{ animation: `morph 7s ease-in-out ${i * 0.35}s infinite` }}
      />
    ))}
    <style>{`@keyframes morph{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:1;transform:scale(.86);border-color:rgba(227,179,65,.35);background:rgba(227,179,65,.08)}}`}</style>
  </div>
)

const BrandVisual = () => (
  <div className="relative flex h-full items-center justify-center">
    {['M12 4 L22 40 H2 Z', 'M28 4 A18 18 0 1 0 28 40', 'M6 22 H34'].map((d, i) => (
      <svg key={i} viewBox="0 0 40 44" className="absolute h-12 w-12" style={{ animation: `frag 5s ease-in-out ${i * 0.6}s infinite` }}>
        <path d={d} fill="none" stroke="rgba(227,179,65,.7)" strokeWidth="1.4" />
      </svg>
    ))}
    <style>{`@keyframes frag{0%,100%{transform:rotate(0deg) scale(1);opacity:.9}50%{transform:rotate(12deg) scale(1.18);opacity:.4}}`}</style>
  </div>
)

const SurfacesVisual = () => (
  <div className="relative h-full" style={{ perspective: '400px' }}>
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        className="absolute rounded-lg border border-white/12 bg-gradient-to-br from-white/10 to-transparent"
        style={{
          width: '46%',
          height: '52%',
          left: `${12 + i * 18}%`,
          top: `${14 + i * 12}%`,
          animation: `float3d 6s ease-in-out ${i * 0.9}s infinite`,
          boxShadow: '0 12px 30px rgba(0,0,0,.4)',
        }}
      />
    ))}
    <style>{`@keyframes float3d{0%,100%{transform:translateY(0) rotateY(-14deg)}50%{transform:translateY(-8px) rotateY(8deg)}}`}</style>
  </div>
)

const CardVisual = () => (
  <div className="flex h-full items-center justify-center" style={{ perspective: '500px' }}>
    <div
      className="flex h-16 w-28 flex-col justify-between rounded-md border border-[rgba(227,179,65,.4)] bg-gradient-to-br from-[#1a1712] to-[#0d0c09] p-2"
      style={{ animation: 'cardSpin 8s ease-in-out infinite', transformStyle: 'preserve-3d' }}
    >
      <span className="serif text-[8px] tracking-[0.3em] text-[var(--gold)]">THE GENERAL</span>
      <span className="h-px w-10 bg-[rgba(227,179,65,.5)]" />
      <span className="mono text-[6px] text-[var(--text-faint)]">BUILD · AUTOMATE · GROW</span>
    </div>
    <style>{`@keyframes cardSpin{0%,100%{transform:rotateY(-24deg) rotateX(8deg)}50%{transform:rotateY(24deg) rotateX(-6deg)}}`}</style>
  </div>
)

const PhotoVisual = () => (
  <div className="h-full overflow-hidden">
    <div
      className="h-full w-full"
      style={{
        background: 'radial-gradient(circle at 30% 30%, rgba(227,179,65,.25), transparent 45%), radial-gradient(circle at 70% 70%, rgba(255,255,255,.12), transparent 50%), linear-gradient(150deg,#1c1a15,#0b0a08)',
        animation: 'zoomSlow 9s ease-in-out infinite alternate',
      }}
    />
    <style>{`@keyframes zoomSlow{from{transform:scale(1)}to{transform:scale(1.18)}}`}</style>
  </div>
)

const TimelineVisual = () => (
  <div className="flex h-full flex-col justify-center gap-1.5 p-3">
    {[0, 1, 2].map((i) => (
      <div key={i} className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" style={{ animation: `blink 2s ${i * 0.4}s infinite` }} />
        <span className="h-1 rounded-full bg-white/12" style={{ width: `${70 - i * 18}%`, animation: `slideBar 4s ease-in-out ${i * 0.8}s infinite` }} />
      </div>
    ))}
    <style>{`@keyframes blink{0%,100%{opacity:.3}50%{opacity:1}} @keyframes slideBar{0%,100%{transform:scaleX(.6);transform-origin:left}50%{transform:scaleX(1);transform-origin:left}}`}</style>
  </div>
)

const SocialVisual = () => (
  <div className="grid h-full grid-cols-2 gap-1.5 p-3">
    {['♥ 2.4k', '↗ 98%', '◉ 1.1k', '✦ 312'].map((s, i) => (
      <div key={i} className="flex items-center justify-center rounded-lg border border-white/10 bg-white/4">
        <span className="mono text-[10px] text-[var(--gold)]" style={{ animation: `pulse 2.6s ease-in-out ${i * 0.5}s infinite` }}>{s}</span>
      </div>
    ))}
    <style>{`@keyframes pulse{0%,100%{opacity:.4}50%{opacity:1}}`}</style>
  </div>
)

const SeoVisual = () => (
  <svg viewBox="0 0 200 90" className="h-full w-full p-2">
    <polyline points="10,75 50,60 90,64 130,38 190,14" fill="none" stroke="rgba(227,179,65,.8)" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="300" strokeDashoffset="300">
      <animate attributeName="stroke-dashoffset" from="300" to="0" dur="3.5s" repeatCount="indefinite" />
    </polyline>
    <circle cx="190" cy="14" r="3" fill="var(--gold)">
      <animate attributeName="r" values="2;4;2" dur="1.6s" repeatCount="indefinite" />
    </circle>
    {[75, 55, 35, 15].map((y) => (
      <line key={y} x1="10" y1={y} x2="190" y2={y} stroke="rgba(255,255,255,.05)" strokeWidth="1" />
    ))}
  </svg>
)

const NetworkVisual = () => (
  <svg viewBox="0 0 200 90" className="h-full w-full p-2">
    {[[30, 45], [80, 20], [80, 70], [140, 45], [175, 25]].map(([x, y], i) => (
      <g key={i}>
        <line x1="100" y1="45" x2={x} y2={y} stroke="rgba(227,179,65,.25)" strokeWidth="1" strokeDasharray="3 5">
          <animate attributeName="stroke-dashoffset" from="32" to="0" dur={`${1.6 + i * 0.3}s`} repeatCount="indefinite" />
        </line>
        <circle cx={x} cy={y} r="3" fill="rgba(227,179,65,.6)">
          <animate attributeName="opacity" values="1;.35;1" dur="2.2s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
        </circle>
      </g>
    ))}
    <circle cx="100" cy="45" r="5" fill="var(--gold)">
      <animate attributeName="r" values="4;6;4" dur="2s" repeatCount="indefinite" />
    </circle>
  </svg>
)

const WorkflowVisual = () => (
  <div className="flex h-full flex-col items-center justify-center gap-2 p-3">
    <div className="flex items-center gap-2">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="rounded-md border border-white/15 bg-white/6 px-2 py-1 text-[8px] text-[var(--text-dim)]" style={{ animation: `nodeOn 4.5s ease-in-out ${i * 0.9}s infinite` }}>
            {['Invoice', 'Email', 'CRM'][i]}
          </span>
          {i < 2 && <span className="text-[9px] text-[var(--gold)]">→</span>}
        </div>
      ))}
    </div>
    <span className="mono mt-1 text-[9px] tracking-[0.3em] text-[var(--gold)]" style={{ animation: 'donePulse 4.5s ease-in-out infinite' }}>
      AUTOMATED
    </span>
    <style>{`@keyframes nodeOn{0%,100%{border-color:rgba(255,255,255,.15)}25%,80%{border-color:rgba(227,179,65,.6);box-shadow:0 0 10px rgba(227,179,65,.15)}}
@keyframes donePulse{0%,70%,100%{opacity:.25}80%,95%{opacity:1;text-shadow:0 0 12px rgba(227,179,65,.5)}}`}</style>
  </div>
)

/* ------- card data ------- */

const services = [
  { title: 'AI Chatbots', desc: '24/7 intelligent assistants trained specifically on your business — support, sales, lead generation, FAQ, booking.', visual: <ChatVisual /> },
  { title: 'AI Voice Agents', desc: 'Human-like phone agents that answer calls, qualify leads, and schedule appointments. Never miss an opportunity.', visual: <WaveVisual /> },
  { title: 'WhatsApp Automation', desc: 'Automate replies, bookings, reminders, and customer communication directly inside WhatsApp.', visual: <FlowVisual /> },
  { title: 'Custom Websites', desc: 'Luxury websites designed to convert. Fast, SEO-optimized, mobile responsive, built for growth.', visual: <LayoutVisual /> },
  { title: 'Branding & Identity', desc: 'Brands people remember — logos, guidelines, color systems, typography, complete visual identity.', visual: <BrandVisual /> },
  { title: 'Graphic Design', desc: 'Premium business graphics for every platform — flyers, posters, brochures, menus, social media.', visual: <SurfacesVisual /> },
  { title: 'Business Cards', desc: 'Luxury business card design ready for premium printing. Double sided, foil options, minimal or premium.', visual: <CardVisual /> },
  { title: 'Photography', desc: 'Professional commercial photography — portraits, teams, products, real estate, events.', visual: <PhotoVisual /> },
  { title: 'Videography', desc: 'Promotional videos, reels, drone footage, commercials, and corporate films.', visual: <TimelineVisual /> },
  { title: 'Social Media', desc: 'Content creation, scheduling, brand consistency, growth strategy, monthly management.', visual: <SocialVisual /> },
  { title: 'SEO Optimization', desc: 'Rank higher on Google with technical SEO, local SEO, performance, and content strategy.', visual: <SeoVisual /> },
  { title: 'API & Integrations', desc: 'Connect every platform — CRM, Stripe, Shopify, OpenAI, Google, calendars, databases, custom APIs.', visual: <NetworkVisual /> },
  { title: 'Process Automation', desc: 'Automate invoices, emails, follow-ups, reporting, CRM updates, and employee workflows.', visual: <WorkflowVisual /> },
]

export default function Services() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)
  useCardTilt(ref)
  return (
    <section id="services" ref={ref} className="section relative" style={{ background: 'linear-gradient(180deg, var(--bg), var(--graphite) 40%, var(--bg))' }}>
      <div className="mx-auto max-w-6xl">
        <span className="section-label reveal">Capabilities</span>
        <h2 className="section-title serif reveal" style={{ ['--rd' as string]: '0.1s' }}>
          Everything Your Business Needs.
        </h2>
        <p className="section-sub reveal" style={{ ['--rd' as string]: '0.2s' }}>
          One team. Every solution.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="glass-card reveal overflow-hidden"
              style={{ ['--rd' as string]: `${(i % 3) * 0.12}s` }}
              data-hover
            >
              <div className="h-28 border-b border-white/6">{s.visual}</div>
              <div className="p-6">
                <h3 className="serif text-xl font-medium tracking-wide">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-dim)]">{s.desc}</p>
              </div>
              <span className="hairline absolute bottom-0 left-0 w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
