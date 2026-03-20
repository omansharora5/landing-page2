import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 },
  }),
}

function InteractiveWord({ children }) {
  return (
    <motion.span
      className="relative inline-block cursor-pointer"
      whileHover="hovered"
      initial="idle"
    >
      <motion.span
        variants={{
          idle: { color: '#1A1A1A', backgroundColor: 'transparent', paddingLeft: '0px', paddingRight: '0px' },
          hovered: { color: '#FDFBF7', backgroundColor: '#1A1A1A', paddingLeft: '8px', paddingRight: '8px' },
        }}
        transition={{ duration: 0.2 }}
        className="relative z-10 underline decoration-terracotta underline-offset-4"
        style={{ display: 'inline', borderRadius: '6px' }}
      >
        {children}
      </motion.span>
    </motion.span>
  )
}

// SVG icon set — no emojis
const HeroIcons = {
  Code: () => (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
      <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  File: () => (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
    </svg>
  ),
  Mic: () => (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
      <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
      <line x1="12" y1="19" x2="12" y2="23" /><line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  ),
  Search: () => (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  Check: () => (
    <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="3.5">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  Activity: () => (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  ),
}

// The central premium dashboard visualization
function LiveDashboard() {
  const metrics = [
    { label: 'Repo Audit', value: '94', unit: '%', color: '#C4744A', width: '94%' },
    { label: 'Pitch Analysis', value: '88', unit: '%', color: '#7A9E7E', width: '88%' },
    { label: 'Audio Match', value: '97', unit: '%', color: '#C4744A', width: '97%' },
    { label: 'Fact Verified', value: '12', unit: '/14', color: '#7A9E7E', width: '85%' },
  ]

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Outer ambient glow rings */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.06, 0.18, 0.06] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(196,116,74,0.3) 0%, transparent 70%)' }}
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.04, 0.12, 0.04] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute w-[380px] h-[380px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(122,158,126,0.25) 0%, transparent 70%)' }}
      />

      {/* Rotating orbit rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{ border: '1px solid rgba(196,116,74,0.12)' }}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{ border: '1px dashed rgba(122,158,126,0.15)' }}
      />

      {/* Central analysis card */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 w-52"
      >
        <div className="frosted-panel rounded-3xl p-5 shadow-2xl border border-white/50 overflow-hidden">
          {/* Card header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-charcoal flex items-center justify-center">
                <span className="text-cream text-[10px] font-black">J</span>
              </div>
              <span className="text-[10px] font-bold text-charcoal uppercase tracking-widest">Analyzing</span>
            </div>
            <div className="flex items-center gap-1.5">
              <motion.div
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-terracotta"
              />
              <span className="text-[8px] font-bold text-terracotta uppercase tracking-wider">Live</span>
            </div>
          </div>

          {/* Submission info */}
          <div className="mb-4 px-3 py-2.5 rounded-2xl bg-charcoal/5 border border-charcoal/8">
            <div className="text-[9px] text-warm-gray uppercase tracking-widest mb-1">Current Submission</div>
            <div className="text-xs font-bold text-charcoal">Team NeuralStack — Slot 47</div>
            <div className="text-[9px] text-warm-gray mt-0.5">GitHub · Deck · Q&amp;A Recording</div>
          </div>

          {/* Metric bars */}
          <div className="space-y-3">
            {metrics.map((m, i) => (
              <div key={i}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[9px] text-charcoal-muted font-medium">{m.label}</span>
                  <span className="text-[9px] font-bold" style={{ color: m.color }}>
                    {m.value}{m.unit}
                  </span>
                </div>
                <div className="h-1 bg-warm-gray-pale rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: m.color }}
                    initial={{ width: 0 }}
                    animate={{ width: m.width }}
                    transition={{ delay: 0.5 + i * 0.15, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Verdict row */}
          <div className="mt-4 flex gap-2">
            <motion.div
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex-1 py-2 rounded-xl bg-terracotta text-white text-[10px] font-bold text-center tracking-wide"
            >
              Advance
            </motion.div>
            <div className="flex-1 py-2 rounded-xl border border-warm-gray-pale text-charcoal-muted text-[10px] font-medium text-center">
              Review
            </div>
          </div>

          {/* Subtle scan line */}
          <motion.div
            animate={{ top: ['0%', '100%', '0%'] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            className="absolute left-0 right-0 h-12 bg-gradient-to-b from-transparent via-terracotta/6 to-transparent pointer-events-none"
            style={{ position: 'absolute' }}
          />
        </div>
      </motion.div>

      {/* Orbiting feature nodes — SVG icons, no emojis */}
      {[
        { angle: 0, Icon: HeroIcons.Code, label: 'Code Repo', color: '#C4744A' },
        { angle: 80, Icon: HeroIcons.File, label: 'Pitch Deck', color: '#7A9E7E' },
        { angle: 180, Icon: HeroIcons.Mic, label: 'Live Audio', color: '#C4744A' },
        { angle: 265, Icon: HeroIcons.Search, label: 'Fact Check', color: '#7A9E7E' },
      ].map(({ angle, Icon, label, color }, i) => {
        const rad = (angle * Math.PI) / 180
        const r = 185
        const x = Math.cos(rad) * r
        const yPos = Math.sin(rad) * r * 0.55
        return (
          <motion.div
            key={i}
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 3.5 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }}
            className="absolute z-20 glass-card rounded-2xl px-3.5 py-2 flex items-center gap-2.5 shadow-soft-lg border border-white/70"
            style={{
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${yPos}px)`,
              transform: 'translate(-50%, -50%)',
              borderLeft: `3px solid ${color}`,
            }}
          >
            <span style={{ color }}><Icon /></span>
            <span className="text-[11px] font-semibold text-charcoal whitespace-nowrap">{label}</span>
          </motion.div>
        )
      })}

      {/* Floating score cards */}
      {[
        { label: 'Pranjal K.', score: '91', delay: 0.2, pos: { top: '18%', left: '8%' } },
        { label: 'Omansh B.', score: '87', delay: 1.8, pos: { bottom: '18%', left: '6%' } },
        { label: 'Hemish G.', score: '94', delay: 3.4, pos: { bottom: '16%', right: '8%' } },
      ].map(({ label, score, delay, pos }, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: [0, 1, 1, 0], y: [8, 0, -6, -16] }}
          transition={{ duration: 3.5, delay, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
          className="absolute z-30 glass-card rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 shadow-soft-lg border border-white/80"
          style={pos}
        >
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0"
            style={{ background: `hsl(${20 + i * 50}, 55%, 55%)` }}
          >
            {label[0]}
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-bold text-charcoal leading-none">{label}</div>
            <div className="text-[9px] text-warm-gray mt-0.5">Score <span className="font-bold text-terracotta">{score}/100</span></div>
          </div>
          <div className="ml-1 w-5 h-5 rounded-full bg-sage flex items-center justify-center flex-shrink-0">
            <HeroIcons.Check />
          </div>
        </motion.div>
      ))}

    </div>
  )
}

export default function Hero() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, -60])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const rightY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -40]), { stiffness: 80, damping: 20 })

  return (
    <section ref={containerRef} className="relative min-h-screen bg-cream overflow-hidden pt-20">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, rgba(196,116,74,0.07) 0%, transparent 60%), radial-gradient(circle at 80% 30%, rgba(122,158,126,0.07) 0%, transparent 60%)',
        }}
      />

      <div className="flex min-h-[calc(100vh-80px)]">
        {/* LEFT 62% — Dashboard Visual */}
        <motion.div style={{ y, opacity }} className="relative w-[62%] flex items-center justify-center p-10 will-change-transform">
          <div className="relative w-full h-full" style={{ minHeight: '560px' }}>
            <LiveDashboard />
          </div>
        </motion.div>

        {/* RIGHT 38% — Headline + CTA */}
        <motion.div
          style={{ y: rightY }}
          className="w-[38%] flex flex-col justify-center pr-14 pl-4 py-20 will-change-transform"
        >
          {/* Platform badge */}
          <motion.div
            custom={0} variants={fadeUp} initial="hidden" animate="visible"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border border-terracotta/20 w-fit mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-terracotta animate-pulse" />
            <span className="text-xs font-medium text-terracotta">AI Co-Judge Platform</span>
          </motion.div>

          {/* Main headline */}
          <motion.div custom={1} variants={fadeUp} initial="hidden" animate="visible" className="mb-6">
            <h1 className="text-5xl xl:text-6xl font-bold text-charcoal leading-[1.05] tracking-tight">
              1,000+{' '}
              <InteractiveWord>student</InteractiveWord>
              <br />
              <span className="text-charcoal-muted font-light">submissions.</span>
            </h1>
            <h1 className="text-5xl xl:text-6xl font-bold text-charcoal leading-[1.05] tracking-tight mt-3">
              Zero{' '}
              <InteractiveWord>judge</InteractiveWord>{' '}
              <span className="text-charcoal-muted font-light">fatigue.</span>
            </h1>
          </motion.div>

          {/* Subheadline */}
          <motion.p
            custom={2} variants={fadeUp} initial="hidden" animate="visible"
            className="text-base text-charcoal-muted leading-relaxed mb-10 max-w-xs"
          >
            Juwi is your AI co-judge — analyzing live audio, pitch decks, and GitHub repos in real-time so judges can focus on what matters.
          </motion.p>

          {/* CTA buttons */}
          <motion.div custom={3} variants={fadeUp} initial="hidden" animate="visible" className="flex items-center gap-3 flex-wrap">
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: '0 8px 32px rgba(26,26,26,0.2)' }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-2xl bg-charcoal text-cream text-sm font-semibold hover:bg-charcoal-soft transition-all duration-200"
            >
              Get Started Free
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-4 rounded-2xl glass-card border border-warm-gray-light/50 text-charcoal-muted text-sm font-medium hover:border-terracotta/40 transition-all duration-200 flex items-center gap-2"
            >
              Watch demo
              <span className="text-terracotta">→</span>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-warm-gray-light"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-warm-gray-light to-transparent" />
      </motion.div>
    </section>
  )
}
