import React, { useRef, useState } from 'react'
import { useScroll, useMotionValueEvent } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PhaseTracker from './components/PhaseTracker'
import Phase1 from './components/Phase1'
import Phase2 from './components/Phase2'
import Phase3 from './components/Phase3'
import OutputCTA from './components/OutputCTA'
import RadialHUD from './components/RadialHUD'
import Features from './components/Features'
import Footer from './components/Footer'

export default function App() {
  const [activePhase, setActivePhase] = useState(0)

  const phase1Ref = useRef(null)
  const phase2Ref = useRef(null)
  const phase3Ref = useRef(null)

  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const getTop = (ref) => ref.current?.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.5

    const p1 = getTop(phase1Ref)
    const p2 = getTop(phase2Ref)
    const p3 = getTop(phase3Ref)

    if (latest >= p3) {
      setActivePhase(3)
    } else if (latest >= p2) {
      setActivePhase(2)
    } else if (latest >= p1) {
      setActivePhase(1)
    } else {
      setActivePhase(0)
    }
  })

  return (
    <div className="bg-cream min-h-screen">
      <Navbar />

      {/* Phase tracker — only visible while in phases 1-3 */}
      {activePhase >= 1 && activePhase <= 3 && (
        <PhaseTracker activePhase={activePhase} />
      )}

      {/* Hero */}
      <Hero />

      {/* Phases */}
      <div id="platform" ref={phase1Ref}>
        <Phase1 />
      </div>

      <div ref={phase2Ref}>
        <Phase2 />
      </div>

      <div id="judges" ref={phase3Ref}>
        <Phase3 />
      </div>

      {/* Output + CTA */}
      <OutputCTA />

      {/* Radial HUD Scrollytelling Section */}
      <RadialHUD />

      {/* Features */}
      <div id="features">
        <Features />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}
