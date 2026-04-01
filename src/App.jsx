import Navbar   from './components/Navbar'
import Hero     from './components/Hero'
import About    from './components/About'
import Benefits from './components/Benefits'
import ForWho   from './components/ForWho'
import VisualLearningSection from './components/VisualLearningSection'
import Footer   from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen font-body bg-white">

      {/* Atmospheric top glow — subtle teal hint at the very top */}
      <div
        className="fixed pointer-events-none inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 40% at 50% -5%, rgba(0,198,189,0.04) 0%, transparent 60%)',
          zIndex: 0,
        }}
        aria-hidden="true"
      />

      <div className="relative" style={{ zIndex: 1 }}>
        <Navbar />
        <Hero />
        <About />
        <Benefits />
        <VisualLearningSection />
        <ForWho />
        <Footer />
      </div>

    </div>
  )
}
