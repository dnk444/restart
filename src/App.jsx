import Navbar   from './components/Navbar'
import Hero     from './components/Hero'
import About    from './components/About'
import Benefits from './components/Benefits'
import ForWho   from './components/ForWho'
import VisualLearningSection from './components/VisualLearningSection'
import Footer   from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen font-body">

      {/* Atmospheric top glow — gives page depth without decoration */}
      <div
        className="fixed pointer-events-none inset-0"
        style={{
          background: 'radial-gradient(ellipse 100% 50% at 50% -10%, rgba(0,198,189,0.055) 0%, transparent 65%)',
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
