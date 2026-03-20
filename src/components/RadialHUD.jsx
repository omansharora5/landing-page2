import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'

// Array of 6 exact cards specified by user
const HUD_DATA = [
  {
    id: '01',
    title: 'LLM Optimization',
    content: (
      <div className="space-y-4">
        <ul className="space-y-3">
          {[
            'Idea-Catalyst (Domain-Agnostic Ideation)',
            'BitNet b1.58 (Quantized LLM)',
            'Vectorization',
            'KV Cache Refresh'
          ].map((item, idx) => (
            <li key={idx} className="flex items-center gap-3 text-charcoal">
              <div className="w-1.5 h-1.5 rounded-full bg-terracotta/80" />
              <span className="text-sm font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  },
  {
    id: '02',
    title: 'LLM Grading',
    content: (
      <div className="space-y-4">
        <ul className="space-y-3">
          {[
            'Abstract',
            'Architecture',
            'Code Quality',
            'Innovation',
            'Market Fit',
            'Presentation',
            'Technical Depth',
            'Uniqueness',
            'Viability',
            'Presentation'
          ].map((item, idx) => (
            <li key={idx} className="flex items-center gap-3 text-charcoal">
              <div className="w-1.5 h-1.5 rounded-full bg-terracotta/80" />
              <span className="text-sm font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>

    )
  },
  {
    id: '03',
    title: 'Core Features',
    content: (
      <div className="space-y-4">
        <ul className="space-y-3">
          {[
            'Feedback Loops',
            'Real Time Concurrent Processing',
            'AI Agentic Claim Verifier',
            'Semantic Mapping & Vector Search'
          ].map((item, idx) => (
            <li key={idx} className="flex items-center gap-3 text-charcoal">
              <div className="w-1.5 h-1.5 rounded-full bg-terracotta/80" />
              <span className="text-sm font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  },
  {
    id: '04',
    title: 'Performance Optimization',
    content: (
      <div className="space-y-4">
        <ul className="space-y-3">
          {[
            'Lazy Loading',
            'Hardware Load Balancer',
            'Multi-Module Architecture',
            'Selective Analysis'
          ].map((item, idx) => (
            <li key={idx} className="flex items-center gap-3 text-charcoal">
              <div className="w-1.5 h-1.5 rounded-full bg-terracotta/80" />
              <span className="text-sm font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  },
  {
    id: '05',
    title: 'Vectorization',
    content: (
      <div className="space-y-4">
        <ul className="space-y-3">
          {[
            'A.B/|A||B|',
            'Hard Discrete Routing',
            'Binary Fingerprint',
            'Cluster Manifold Positioning',
            'Distance-based originality'
          ].map((item, idx) => (
            <li key={idx} className="flex items-center gap-3 text-charcoal">
              <div className="w-1.5 h-1.5 rounded-full bg-terracotta/80" />
              <span className="text-sm font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  },
  {
    id: '06',
    title: 'Rubric',
    content: (
      <div className="space-y-4">
        <ul className="space-y-3">
          {[
            'Technical',
            'Business',
            'Presentation',
            'Innovation',
            'Viability',
            'Uniqueness',
            'UX/Design',
            'Impact'
          ].map((item, idx) => (
            <li key={idx} className="flex items-center gap-3 text-charcoal">
              <div className="w-1.5 h-1.5 rounded-full bg-terracotta/80" />
              <span className="text-sm font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  },
  {
    id: '07',
    title: 'B.S. Meter',
    content: (
      <div className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-bold text-terracotta uppercase tracking-wider flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              B.S. Meter
            </h4>
          </div>
          <div className="p-3 bg-white/50 rounded-xl border border-terracotta/20 font-mono text-xs text-charcoal break-words mb-2">
            TruthScore (%) = (True Claims / Total Claims) * 100
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FFF5F2] border border-[#FFD8CD] text-[#C44A4A] text-[11px] font-semibold">
            UI Warning: Triggers high-alert red if &lt; 50%
          </div>
        </div>
      </div>
    )
  },
  {
    id: '08',
    title: 'Time Overdue Penalty',
    content: (
      <div className="space-y-4">
        <ul className="space-y-3">
          {[
            '5-minute presentation cap',
            'Logic -> extraMin = Min(Ceil(Time - 5), 5)',
            'Formula -> Penalty = BaseScore * (extraMin * 0.10)',
            'A 10% deduction per extra minute (Max 50% penalty)'
          ].map((item, idx) => (
            <li key={idx} className="flex items-center gap-3 text-charcoal">
              <div className="w-1.5 h-1.5 rounded-full bg-terracotta/80" />
              <span className="text-sm font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  },
  {
    id: '09',
    title: 'Security & Intelligence',
    content: (
      <div className="space-y-4">
        <ul className="space-y-3">
          {[
            'Prompt Injection Firewall',
            'XML Sandboxing',
            'Anti-DDoS Middleware',
            'Strict Internal Auth',
            'Multi-Branch Scraping'
          ].map((item, idx) => (
            <li key={idx} className="flex items-center gap-3 text-charcoal">
              <div className="w-1.5 h-1.5 rounded-full bg-terracotta/80" />
              <span className="text-sm font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  },
  {
    id: '10',
    title: 'Student Portal UX',
    content: (
      <div className="space-y-6">
        <div>
          <h4 className="text-xs font-bold text-sage uppercase tracking-wider mb-3">Visuals</h4>
          <div className="flex items-end justify-center h-24 gap-3 bg-white/30 rounded-2xl border border-white/50 p-4 mb-4 relative overflow-hidden">
            {/* Confetti hint */}
            <div className="absolute top-2 right-2 flex gap-1">
              <div className="w-1.5 h-1.5 rounded-sm bg-terracotta rotate-12" />
              <div className="w-1.5 h-1.5 rounded-full bg-sage -rotate-12" />
            </div>

            <div className="w-10 h-12 bg-gradient-to-t from-charcoal/10 to-charcoal/5 rounded-t-lg flex items-end justify-center pb-2 text-[10px] font-bold text-charcoal/40">2nd</div>
            <div className="w-12 h-16 bg-gradient-to-t from-terracotta/20 to-terracotta/5 rounded-t-lg flex items-end justify-center pb-2 text-[10px] font-bold text-terracotta shadow-[0_-4px_12px_rgba(196,116,74,0.1)] relative z-10">1st</div>
            <div className="w-10 h-8 bg-gradient-to-t from-sage/20 to-sage/5 rounded-t-lg flex items-end justify-center pb-2 text-[10px] font-bold text-sage">3rd</div>
          </div>
        </div>
        <div>
          <h4 className="text-xs font-bold text-sage uppercase tracking-wider mb-3">Features</h4>
          <ul className="space-y-2">
            <li className="p-3 bg-white/50 rounded-xl border border-charcoal/5 text-sm text-charcoal flex justify-between items-center">
              <span className="font-semibold">On-Demand Deep Scan</span>
              <span className="text-[10px] text-warm-gray uppercase tracking-widest">Post-Results</span>
            </li>
            <li className="p-3 bg-[#FFF5F2]/50 rounded-xl border border-[#FFD8CD]/50 text-terracotta text-sm flex justify-between items-center group">
              <span className="font-semibold flex items-center gap-2">
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor"><path d="M12 2C9.243 2 7 4.243 7 7v3H6a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2v-8a2 2 0 00-2-2h-1V7c0-2.757-2.243-5-5-5zm-3 5c0-1.654 1.346-3 3-3s3 1.346 3 3v3H9V7zm3 11a2 2 0 110-4 2 2 0 010 4z" /></svg>
                Lockdown Mode
              </span>
              <span className="text-[10px] opacity-70 border border-terracotta/20 px-2 py-0.5 rounded-full">Judging in Progress</span>
            </li>
          </ul>
        </div>
      </div>
    )
  }
]

export default function RadialHUD() {
  const containerRef = useRef(null)
  const numCards = HUD_DATA.length

  // The container will be numCards * 100vh tall to allow scrolling through each card
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  })

  // Smooth out scroll progress for the dial rotation
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  // Rotate the massive dial. It turns as we scroll.
  // E.g., from 0 degrees down to -90 degrees
  const dialRotation = useTransform(smoothProgress, [0, 1], [0, -80])

  return (
    <section
      ref={containerRef}
      className="relative bg-cream"
      style={{ height: `${numCards * 100}vh` }}
    >
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">

        {/* ======================= */}
        {/* LEFT COLUMN (70%) - HUD */}
        {/* ======================= */}
        <div className="w-[70%] h-full relative flex flex-col justify-center">

          {/* Subtle clinical/scientific grid background pattern in the left column */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

          {/* MASSIVE ROTATING CIRCULAR DIAL (EXPANDED PER USER SKETCH) */}
          <motion.div
            style={{
              rotate: dialRotation,
              width: '50vw',
              height: '50vw',
              left: '-25vw', // center anchors exactly on the left edge of screen
            }}
            className="absolute top-1/2 -translate-y-1/2 rounded-full border-[3px] border-charcoal/40 flex items-center justify-center will-change-transform shadow-[0_0_120px_rgba(26,26,26,0.1)]"
          >
            {/* Concentric rings to give it depth */}
            <div className="absolute inset-[2vw] rounded-full border-[2px] border-charcoal/30" />
            <div className="absolute inset-[6vw] rounded-full border-[1px] border-charcoal/40 bg-charcoal/[0.03]" />
            <div className="absolute inset-[12vw] rounded-full border-[1px] border-charcoal/40 bg-gradient-to-r from-transparent to-sage/[0.1]" />
            <div className="absolute inset-[18vw] rounded-full border-[0.5px] border-charcoal/20" />

            {/* Tick Marks along the edge */}
            {Array.from({ length: 72 }).map((_, i) => {
              const isMajor = i % 6 === 0;
              return (
                <div
                  key={i}
                  className="absolute top-0"
                  style={{
                    left: '50%',
                    marginLeft: isMajor ? '-1.5px' : '-0.5px',
                    transformOrigin: '50% 25vw', // Matches the 25vw radius
                    width: isMajor ? '3px' : '1px',
                    transform: `rotate(${i * 5}deg)`,
                    backgroundColor: isMajor ? 'rgba(26,26,26,0.9)' : 'rgba(26,26,26,0.4)',
                    height: isMajor ? '4vh' : '2vh',
                  }}
                />
              )
            })}
          </motion.div>

          {/* ACTIVE BRACKET / SCROLL-SPY CENTERED ON RIGHT EDGE OF DIAL */}
          <div className="absolute top-1/2 -translate-y-1/2 flex items-center gap-6" style={{ left: '31.5vw' }}>

            {/* Glowing active text that changes based on sequence */}
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold text-warm-gray tracking-[0.2em] uppercase mb-1">
                System Interface
              </span>
              <div className="h-[90px] relative w-[280px] overflow-hidden flex justify-end items-center">
                {HUD_DATA.map((card, idx) => {
                  const center = idx / (numCards - 1);
                  const step = 1 / (numCards - 1);

                  // y smoothly maps it out of frame so titles don't stack
                  const y = useTransform(scrollYProgress,
                    [center - step / 1.5, center, center + step / 1.5],
                    ['50%', '0%', '-50%']
                  );
                  // opacity fades to 0 before another title can appear
                  const opacity = useTransform(scrollYProgress,
                    [center - step / 2, center, center + step / 2],
                    [0, 1, 0]
                  );
                  return (
                    <motion.h3
                      key={card.id}
                      style={{ y, opacity }}
                      className="absolute right-0 text-[20px] font-bold tracking-tight text-charcoal tabular-nums will-change-transform whitespace-nowrap"
                    >
                      <span className="font-mono text-terracotta mr-3">{card.id}</span>
                      {card.title}
                    </motion.h3>
                  )
                })}
              </div>
            </div>

            {/* The physical bracket */}
            <div className="relative flex items-center h-[80px]">
              <div className="absolute right-0 w-[40px] h-full border-r-[2px] border-y-[2px] border-terracotta/40 rounded-r-xl bg-gradient-to-l from-terracotta/5 to-transparent shadow-[0_4px_12px_rgba(196,116,74,0.1)]" />
              <div className="absolute -right-[1px] w-[3px] h-[30px] bg-terracotta rounded-full shadow-[0_0_12px_rgba(196,116,74,0.6)]" />
              <div className="absolute right-[12px] h-[1px] w-[60px] bg-terracotta/20" />
            </div>

          </div>

        </div>

        {/* ======================= */}
        {/* RIGHT COLUMN (30%)      */}
        {/* ======================= */}
        <div className="w-[30%] h-full relative border-l border-charcoal/5 bg-gradient-to-b from-transparent via-white/30 to-transparent">

          <div className="absolute inset-0 flex items-center justify-center p-8">
            <div className="relative w-full aspect-[4/5] max-h-[700px]">

              {HUD_DATA.map((card, idx) => {
                // Calculate thresholds for this specific card
                // total cards = 6. steps = 5.
                // card 0 is center at 0. card 1 is center at 0.2.
                const center = idx / (numCards - 1);
                const step = 1 / (numCards - 1);

                // y parallax: Incoming slides UP from 120%. Exiting slides UP into -15% (half speed).
                const y = useTransform(
                  smoothProgress,
                  [center - step, center, center + step],
                  ['120%', '0%', '-15%']
                );

                // Scale: Incoming is full scale. Exiting shrinks.
                const scale = useTransform(
                  smoothProgress,
                  [center, center + step],
                  [1, 0.94]
                );

                // Opacity: purely 1. The incoming solid card completely blocks what's underneath it.
                const opacity = useTransform(
                  smoothProgress,
                  [center - step, center, center + step],
                  [1, 1, 1]
                );

                // Z-index calculation: later cards overlap earlier ones cleanly
                const zIndex = idx;

                return (
                  <motion.div
                    key={card.id}
                    style={{ y, scale, opacity, zIndex, transformOrigin: 'top center' }}
                    className="absolute inset-x-0 mx-auto w-full h-full glass-card border-[1.5px] border-[rgba(0,0,0,0.06)] rounded-[2rem] shadow-[0_12px_44px_-12px_rgba(0,0,0,0.12)] overflow-hidden flex flex-col will-change-transform bg-white/98 backdrop-blur-3xl"
                  >
                    {/* Card Header */}
                    <div className="p-6 border-b border-charcoal-[0.03] bg-gradient-to-b from-white to-transparent shrink-0">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-terracotta text-sm font-semibold">{card.id}</span>
                        <div className="flex gap-1.5">
                          <div className="w-1 h-3 rounded-full bg-charcoal/10" />
                          <div className="w-1 h-3 rounded-full bg-charcoal/10" />
                          <div className="w-1 h-3 rounded-full bg-terracotta/40" />
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-charcoal leading-tight tracking-tight">{card.title}</h3>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex-1 overflow-y-auto hidden-scrollbar">
                      {card.content}
                    </div>

                    {/* Decorative bottom edge */}
                    <div className="h-1.5 w-full bg-gradient-to-r from-transparent via-sage/30 to-transparent absolute bottom-0" />
                  </motion.div>
                )
              })}

            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
