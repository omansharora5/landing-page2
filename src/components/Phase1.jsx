import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'

const indianNames = [
  'Pranjal K.', 'Omansh B.', 'Rajan S.', 'Anukool V.', 'Hemish G.',
  'Pranjal M.', 'Omansh R.', 'Rajan A.', 'Anukool P.', 'Hemish T.',
  'Pranjal D.', 'Omansh N.', 'Rajan C.', 'Anukool J.', 'Hemish L.',
]

const avatarColors = [
  'hsl(20, 55%, 58%)', 'hsl(160, 35%, 50%)', 'hsl(200, 45%, 55%)',
  'hsl(340, 45%, 55%)', 'hsl(40, 55%, 55%)', 'hsl(280, 35%, 55%)',
  'hsl(90, 35%, 50%)', 'hsl(0, 45%, 55%)', 'hsl(220, 50%, 58%)',
  'hsl(60, 45%, 50%)', 'hsl(140, 40%, 50%)', 'hsl(310, 40%, 55%)',
  'hsl(180, 40%, 50%)', 'hsl(250, 40%, 55%)', 'hsl(70, 40%, 50%)',
]

// Single column of scrolling name cards
function NameColumn({ names, colors, direction = 1, speed = 20 }) {
  const duplicated = [...names, ...names, ...names]
  return (
    <div className="flex flex-col overflow-hidden" style={{ height: '360px', maskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)' }}>
      <motion.div
        animate={{ y: direction === 1 ? [0, -(names.length * 60)] : [-(names.length * 60), 0] }}
        transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
        className="flex flex-col gap-2"
      >
        {duplicated.map((name, i) => (
          <motion.div
            key={i}
            className="glass-card rounded-2xl px-4 py-3 flex items-center gap-3 flex-shrink-0"
            style={{ height: '52px', minWidth: '200px' }}
            whileHover={{ scale: 1.02, x: 4 }}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
              style={{ backgroundColor: colors[i % colors.length] }}
            >
              {name[0]}
            </div>
            <div>
              <div className="text-sm font-semibold text-charcoal leading-none">{name}</div>
              <div className="text-[10px] text-warm-gray mt-0.5">Submitted 2h ago</div>
            </div>
            <div className="ml-auto w-2 h-2 rounded-full bg-sage flex-shrink-0 animate-pulse" />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

// Isometric stack illustration
function IsometricStack() {
  const layers = [
    { color: '#C4744A', opacity: 0.2, delay: 0.3 },
    { color: '#7A9E7E', opacity: 0.3, delay: 0.2 },
    { color: '#FDFBF7', opacity: 0.9, delay: 0.1 },
  ]

  return (
    <div className="relative flex items-center justify-center" style={{ perspective: '600px', height: '280px' }}>
      <motion.div
        animate={{ rotateX: [15, 18, 15], rotateY: [-10, -8, -10] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformStyle: 'preserve-3d', width: '240px', height: '240px', position: 'relative', transform: 'rotateX(15deg) rotateY(-10deg)' }}
      >
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, z: -20 }}
            animate={{ opacity: 1, z: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="absolute w-full rounded-2xl border border-white/60 shadow-soft-md"
            style={{
              height: '30px',
              top: `${120 - i * 22}px`,
              background: i === 6
                ? 'rgba(253,251,247,0.95)'
                : i % 2 === 0
                  ? 'rgba(196,116,74,0.12)'
                  : 'rgba(122,158,126,0.12)',
              transform: `translateZ(${i * 4}px)`,
              backdropFilter: 'blur(8px)',
            }}
          >
            <div className="flex items-center h-full px-4 gap-3">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: i === 6 ? '#C4744A' : '#C5C0BB' }} />
              <div className="flex-1 h-1.5 rounded-full bg-warm-gray-pale" />
              {i === 6 && <span className="text-[10px] font-bold text-terracotta">TOP</span>}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Label */}
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute bottom-0 glass-card rounded-xl px-4 py-2 text-center"
      >
        <div className="text-2xl font-bold text-charcoal">1,000+</div>
        <div className="text-xs text-warm-gray">Submissions in queue</div>
      </motion.div>
    </div>
  )
}

function FeatureCard({ icon, title, desc }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -2, boxShadow: '0 8px 32px rgba(26,26,26,0.1)' }}
      className="glass-card rounded-2xl p-5 border border-white/60 transition-all duration-300"
    >
      <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg mb-3"
        style={{ background: 'rgba(196,116,74,0.1)' }}>
        {icon}
      </div>
      <h4 className="text-sm font-semibold text-charcoal mb-1">{title}</h4>
      <p className="text-xs text-charcoal-muted leading-relaxed">{desc}</p>
    </motion.div>
  )
}

const phase1Cards = [
  {
    icon: <svg viewBox="0 0 24 24" className="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" /><rect x="9" y="3" width="6" height="4" rx="2" /><path d="M9 12h6M9 16h4" /></svg>,
    title: 'Smart Triage',
    desc: 'AI scans and categorizes all 1,000+ submissions by topic, complexity, and quality in minutes.',
  },
  {
    icon: <svg viewBox="0 0 24 24" className="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>,
    title: 'Zero Bottleneck',
    desc: 'Parallel processing means all submissions get evaluated simultaneously — no queues.',
  },
  {
    icon: <svg viewBox="0 0 24 24" className="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="3" /><circle cx="12" cy="12" r="8" strokeDasharray="3 2" /></svg>,
    title: 'Quality Filtering',
    desc: 'Automated thresholds removes spam and low-quality entries before judges ever see them.',
  },
  {
    icon: <svg viewBox="0 0 24 24" className="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>,
    title: 'Instant Ranking',
    desc: 'Real-time leaderboard updates as Juwi processes each submission against your rubric.',
  },
]

export default function Phase1() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const headlineY = useTransform(scrollYProgress, [0, 1], [40, -40])

  return (
    <section ref={sectionRef} className="relative min-h-screen bg-cream py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(196,116,74,0.05) 0%, transparent 50%)'
      }} />

      <div className="max-w-7xl mx-auto px-6 pl-24">
        {/* Phase badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2 mb-6"
        >
          <div className="w-6 h-6 rounded-full bg-terracotta/20 flex items-center justify-center">
            <span className="text-terracotta text-xs font-bold">1</span>
          </div>
          <span className="text-sm font-semibold text-terracotta tracking-wide uppercase">Phase 1 · Chaos & Triage</span>
        </motion.div>

        <div className="grid grid-cols-2 gap-16 items-start">
          {/* LEFT — Visualization */}
          <motion.div style={{ y: headlineY }} className="relative h-[600px] will-change-transform">
            <motion.h2
              className="text-5xl font-bold text-charcoal leading-tight"
            >
              1,000+ Hackers
              <br />
              <span className="text-charcoal-muted font-light">in the arena.</span>
            </motion.h2>

            {/* Isometric stack + name columns */}
            <div className="relative">
              <IsometricStack />

              <div className="mt-8 grid grid-cols-2 gap-3">
                <NameColumn
                  names={indianNames.slice(0, 8)}
                  colors={avatarColors}
                  direction={1}
                  speed={22}
                />
                <NameColumn
                  names={indianNames.slice(4, 12)}
                  colors={avatarColors.slice(4)}
                  direction={-1}
                  speed={18}
                />
              </div>
            </div>
          </motion.div>

          {/* RIGHT — Feature cards */}
          <div className="pt-20 space-y-4">
            <p className="text-charcoal-muted text-base leading-relaxed mb-8 max-w-sm">
              Juwi's automated triage engine manages the chaos of mass submissions — so your judges only see what matters.
            </p>
            {phase1Cards.map((card, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <FeatureCard {...card} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
