import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// SVG flowing lines from top
function DataFlowLines() {
  return (
    <svg className="absolute inset-0 w-full pointer-events-none overflow-visible" style={{ height: '120px', top: '-80px' }}>
      <defs>
        <linearGradient id="flowGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(196,116,74,0)" />
          <stop offset="100%" stopColor="rgba(196,116,74,0.4)" />
        </linearGradient>
        <linearGradient id="flowGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(122,158,126,0)" />
          <stop offset="100%" stopColor="rgba(122,158,126,0.4)" />
        </linearGradient>
        <filter id="glow2">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {/* Lines converging into center AI node */}
      <path d="M 20% 0 Q 30% 60%, 50% 100%" stroke="url(#flowGrad1)" strokeWidth="1.5" fill="none" strokeDasharray="4,3" />
      <path d="M 35% 0 Q 42% 50%, 50% 100%" stroke="url(#flowGrad2)" strokeWidth="1.5" fill="none" strokeDasharray="4,3" />
      <path d="M 65% 0 Q 58% 50%, 50% 100%" stroke="url(#flowGrad1)" strokeWidth="1.5" fill="none" strokeDasharray="4,3" />
      <path d="M 80% 0 Q 70% 60%, 50% 100%" stroke="url(#flowGrad2)" strokeWidth="1.5" fill="none" strokeDasharray="4,3" />

      {/* Animated data dots */}
      {[0, 0.5, 1, 1.5].map((delay, i) => (
        <motion.circle key={i} r="3" fill={i % 2 === 0 ? '#C4744A' : '#7A9E7E'} filter="url(#glow2)"
          animate={{
            offsetDistance: ['0%', '100%'],
            opacity: [0, 1, 1, 0],
          }}
          style={{ offsetPath: `path("M ${20 + i * 20}% 0 Q ${30 + i * 10}% 60%, 50% 100%")` }}
          transition={{ duration: 2.5, repeat: Infinity, delay, ease: 'linear' }}
        />
      ))}
    </svg>
  )
}

// Central AI Hub
function AIHub() {
  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      className="relative flex flex-col items-center"
    >
      <div className="relative w-28 h-28">
        {/* Glow rings */}
        {[1, 0.6, 0.3].map((opacity, i) => (
          <motion.div key={i}
            animate={{ scale: [1, 1.1 + i * 0.05, 1] }}
            transition={{ duration: 2 + i, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full"
            style={{ background: `radial-gradient(circle, rgba(196,116,74,${opacity * 0.15}) 0%, transparent 70%)` }}
          />
        ))}
        <div className="absolute inset-0 frosted-panel rounded-full flex items-center justify-center shadow-soft-lg">
          <div>
            <div className="text-2xl font-black text-charcoal text-center">AI</div>
            <div className="text-[9px] font-bold text-terracotta text-center tracking-widest">JUWI</div>
          </div>
        </div>
      </div>
      <div className="mt-3 px-4 py-1.5 glass-card rounded-full text-xs font-semibold text-charcoal">
        Processing 1,000+ inputs
      </div>
    </motion.div>
  )
}

// User feedback panel
function UserFeedbackPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.3 }}
      className="glass-card rounded-3xl p-6 shadow-soft-lg space-y-4"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-2xl bg-terracotta-pale flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
        </div>
        <div>
          <div className="font-semibold text-charcoal text-sm">Student Feedback</div>
          <div className="text-xs text-warm-gray">Real-time report</div>
        </div>
      </div>

      {/* Score breakdown */}
      {[
        { label: 'Code Quality', score: 87, color: '#C4744A' },
        { label: 'Innovation', score: 94, color: '#7A9E7E' },
        { label: 'Presentation', score: 81, color: '#C4744A' },
      ].map(({ label, score, color }, i) => (
        <div key={i} className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-charcoal-muted">{label}</span>
            <span className="font-bold text-charcoal">{score}/100</span>
          </div>
          <div className="h-1.5 bg-warm-gray-pale rounded-full overflow-hidden">
            <motion.div className="h-full rounded-full" style={{ backgroundColor: color }}
              initial={{ width: 0 }} whileInView={{ width: `${score}%` }}
              viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.15, duration: 0.8, ease: 'easeOut' }} />
          </div>
        </div>
      ))}

      {/* AI feedback text */}
      <div className="frosted-panel rounded-2xl p-3 mt-2">
        <div className="text-[10px] text-warm-gray mb-1 uppercase tracking-wide">AI Comment</div>
        <p className="text-xs text-charcoal leading-relaxed">"Strong distributed architecture. Consider adding Redis caching for the bottleneck at line 142."</p>
      </div>
    </motion.div>
  )
}

// Judge panel with sliders
function JudgeSummaryPanel() {
  const scores = [
    { label: 'Technical Depth', value: 88 },
    { label: 'Business Viability', value: 72 },
    { label: 'UX Quality', value: 91 },
    { label: 'Innovation Factor', value: 85 },
  ]

  const [sliderValues, setSliderValues] = React.useState(scores.map(s => s.value))

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.5 }}
      className="glass-card rounded-3xl p-6 shadow-soft-lg space-y-4"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-2xl bg-sage-pale flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-sage" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="3" /><path d="M3 21h18" /><path d="M6 12h12" /><path d="m18 12-4-8h-4l-4 8" /></svg>
        </div>
        <div>
          <div className="font-semibold text-charcoal text-sm">Judge Panel</div>
          <div className="text-xs text-warm-gray">Adjust & finalize scores</div>
        </div>
      </div>

      {/* Ranking */}
      <div className="flex items-center gap-3 frosted-panel rounded-2xl p-3">
        <div className="text-3xl font-black text-charcoal">#1</div>
        <div>
          <div className="font-semibold text-charcoal text-sm">TeamAlpha</div>
          <div className="text-xs text-sage">Overall: 84 / 100</div>
        </div>
        <div className="ml-auto px-3 py-1 rounded-full bg-sage text-white text-xs font-bold">FINALIST</div>
      </div>

      {/* Score sliders */}
      <div className="space-y-3">
        {scores.map(({ label }, i) => (
          <div key={i} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-charcoal-muted">{label}</span>
              <span className="font-bold text-charcoal">{sliderValues[i]}</span>
            </div>
            <input
              type="range" min={0} max={100} value={sliderValues[i]}
              onChange={e => {
                const vals = [...sliderValues]
                vals[i] = +e.target.value
                setSliderValues(vals)
              }}
              className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #C4744A ${sliderValues[i]}%, #EFECE8 ${sliderValues[i]}%)`,
                outline: 'none',
              }}
            />
          </div>
        ))}
      </div>

      {/* Submit button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full py-3 rounded-2xl bg-charcoal text-cream text-sm font-semibold mt-2 flex items-center justify-center gap-2"
      >
        Submit Final Verdict
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
      </motion.button>
    </motion.div>
  )
}

export default function Phase3() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [40, -40])

  return (
    <section ref={sectionRef} className="relative bg-cream py-32 overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at 50% 30%, rgba(122,158,126,0.06) 0%, transparent 50%)' }} />

      <div className="max-w-7xl mx-auto px-6 pl-24">
        {/* Phase badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="flex items-center gap-2 mb-16"
        >
          <div className="w-6 h-6 rounded-full bg-charcoal flex items-center justify-center">
            <span className="text-cream text-xs font-bold">3</span>
          </div>
          <span className="text-sm font-semibold text-charcoal-muted tracking-wide uppercase">Phase 3 · AI Dashboard</span>
        </motion.div>

        <motion.h2 style={{ y }} className="text-4xl font-bold text-charcoal mb-4">
          All data flows to{' '}
          <span className="text-gradient-warm">one intelligence.</span>
        </motion.h2>
        <p className="text-charcoal-muted mb-20 max-w-xl text-base">
          Juwi synthesizes every signal — code, slides, audio, facts — into structured verdicts for both students and judges.
        </p>

        {/* Data flow diagram */}
        <div className="relative">
          {/* Top input nodes */}
          <div className="grid grid-cols-4 gap-4 mb-0">
            {[
              { icon: <svg viewBox="0 0 24 24" className="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>, label: 'Code Repos', color: '#C4744A' },
              { icon: <svg viewBox="0 0 24 24" className="w-5 h-5 text-sage" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>, label: 'Pitch Decks', color: '#7A9E7E' },
              { icon: <svg viewBox="0 0 24 24" className="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v1a7 7 0 0 1-14 0v-1" /><line x1="12" y1="19" x2="12" y2="23" /><line x1="8" y1="23" x2="16" y2="23" /></svg>, label: 'Live Audio', color: '#C4744A' },
              { icon: <svg viewBox="0 0 24 24" className="w-5 h-5 text-sage" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>, label: 'Fact Checks', color: '#7A9E7E' },
            ].map(({ icon, label, color }, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-4 flex flex-col items-center gap-2 text-center"
                style={{ borderTop: `2px solid ${color}40` }}>
                {icon}
                <span className="text-xs font-semibold text-charcoal">{label}</span>
              </motion.div>
            ))}
          </div>

          {/* SVG lines flowing to AI */}
          <div className="relative h-28">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 112" preserveAspectRatio="none">
              <defs>
                <linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#C4744A" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#C4744A" stopOpacity="0.1" />
                </linearGradient>
                <linearGradient id="lg2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7A9E7E" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#7A9E7E" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              <path d="M 100 0 C 100 56, 400 56, 400 112" stroke="url(#lg1)" strokeWidth="1.5" fill="none" />
              <path d="M 267 0 C 267 56, 400 56, 400 112" stroke="url(#lg2)" strokeWidth="1.5" fill="none" />
              <path d="M 534 0 C 534 56, 400 56, 400 112" stroke="url(#lg1)" strokeWidth="1.5" fill="none" />
              <path d="M 700 0 C 700 56, 400 56, 400 112" stroke="url(#lg2)" strokeWidth="1.5" fill="none" />
              {/* Animated dots */}
              {[0, 0.4, 0.8, 1.2].map((delay, i) => {
                const paths = ['M 100 0 C 100 56, 400 56, 400 112', 'M 267 0 C 267 56, 400 56, 400 112',
                  'M 534 0 C 534 56, 400 56, 400 112', 'M 700 0 C 700 56, 400 56, 400 112']
                return (
                  <motion.circle key={i} r="3" fill={i % 2 === 0 ? '#C4744A' : '#7A9E7E'}
                    style={{ offsetPath: `path("${paths[i]}")`, offsetDistance: '0%' }}
                    animate={{ offsetDistance: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, delay, ease: 'linear' }}
                  />
                )
              })}
            </svg>
          </div>

          {/* Central AI Hub */}
          <div className="flex justify-center mb-12">
            <AIHub />
          </div>

          {/* Output flows */}
          <div className="relative h-16">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 64" preserveAspectRatio="none">
              <path d="M 400 0 C 400 32, 180 32, 180 64" stroke="url(#lg1)" strokeWidth="1.5" fill="none" />
              <path d="M 400 0 C 400 32, 620 32, 620 64" stroke="url(#lg2)" strokeWidth="1.5" fill="none" />
            </svg>
          </div>

          {/* User + Judge panels */}
          <div className="grid grid-cols-2 gap-8 mt-0">
            <UserFeedbackPanel />
            <JudgeSummaryPanel />
          </div>
        </div>
      </div>
    </section>
  )
}
