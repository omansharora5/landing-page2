import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * ZoomReveal — Scroll-driven image zoom-out section
 *
 * HOW IT WORKS:
 *   - On load, the hero image is shown at a zoomed-in scale (only a portion visible)
 *   - As the user scrolls, the image scales back to 1 (full image revealed)
 *   - The section is pinned during the animation, then releases into normal scroll
 *
 * TO DISABLE: In App.jsx, comment out the <ZoomReveal /> import and usage.
 * TO ENABLE:  Uncomment it. No other changes needed.
 *
 * IMAGE: Place your hero image at /public/hero-bg.jpg
 *        (already done — juwi_hero_illustration.jpg is there)
 */
export default function ZoomReveal() {
  const containerRef = useRef(null)

  // Track scroll progress through the section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  // Zoom: matches user's 106% down to 66% (1.6 down to 1.0)
  // Finishes scaling at 0.75 scroll progress so it pauses before the next section appears
  const scale = useTransform(scrollYProgress, [0, 1.0], [2.0, 1.0])

  // Very slight pan as it reveals
  const y = useTransform(scrollYProgress, [0, 0.1], ['0%', '-2%'])

  // Very subtle brightness lift at start (slightly dimmed when zoomed in)
  const filter = useTransform(scrollYProgress, [0, 0.5], ['brightness(0.92)', 'brightness(1)'])

  return (
    /**
     * The section is taller than the viewport so the scroll animation
     * has room to play out before the Hero section appears below.
     * height = 200vh means 1× viewport for the pin + 1× for the animation travel.
     */
    <div ref={containerRef} style={{ height: '300vh' }} className="relative">
      {/* Sticky container — sticks to the top while user scrolls through the 200vh */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.div
          style={{ scale, y, filter }}
          className="w-full h-full origin-center will-change-transform"
        >
          <img
            src="/hero-bg.webp"
            alt="Juwi AI Platform — isometric overview"
            className="w-full h-full object-cover object-center"
            draggable={false}
          />
        </motion.div>

        {/* Scroll hint — fades out quickly as user scrolls */}
        <motion.div
          style={{ opacity: useTransform(scrollYProgress, [0, 0.15], [1, 0]) }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
        >
          <span className="text-xs font-medium tracking-[0.2em] uppercase text-charcoal/50">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-8 bg-gradient-to-b from-charcoal/30 to-transparent"
          />
        </motion.div>
      </div>

      {/* Seamless fade bridge — ensures no gap/jump into the next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent 0%, #FDFBF7 100%)',
        }}
      />
    </div>
  )
}
