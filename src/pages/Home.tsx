import Cursor from '../components/Cursor'
import Nav from '../components/Nav'
import Hero from '../sections/Hero'
import Stats from '../sections/Stats'
import Services from '../sections/Services'
import Explorer from '../sections/Explorer'
import Portfolio from '../sections/Portfolio'
import Process from '../sections/Process'
import Simulation from '../sections/Simulation'
import Testimonials from '../sections/Testimonials'
import { CTA, Footer } from '../sections/Closing'
import { useScrollProgress } from '../hooks/fx'

export default function Home() {
  const progress = useScrollProgress()
  return (
    <div className="relative">
      <Cursor />
      <Nav />
      {/* scroll progress line */}
      <div className="progress-line" aria-hidden="true">
        <div style={{ height: `${progress * 100}%` }} />
      </div>
      <main>
        <Hero />
        <Stats />
        <Services />
        <Explorer />
        <Portfolio />
        <Process />
        <Simulation />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
