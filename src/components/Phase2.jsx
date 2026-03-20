import React, { useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'

// ---- Visualization Components ----

function CodeRepoViz() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-8">
      <div className="relative w-72">
        {/* Git logo */}
        <motion.div
          animate={{ rotate: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute -top-6 -left-6 w-16 h-16 frosted-panel rounded-2xl flex items-center justify-center shadow-soft-lg"
        >
          <svg viewBox="0 0 24 24" className="w-8 h-8" fill="#C4744A">
            <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.608-.406-.545-.547-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187" />
          </svg>
        </motion.div>

        {/* Code snippet panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="code-block"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
            <span className="text-[10px] text-gray-500 ml-2">repo/main.py</span>
          </div>
          {[
            { line: 'def analyze_submission(repo_url):', color: '#C4744A' },
            { line: '  depth = compute_complexity()', color: '#E8E2D9' },
            { line: '  tests = run_test_suite()', color: '#E8E2D9' },
            { line: '  return JuwiScore(depth, tests)', color: '#7A9E7E' },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15 }} className="text-[11px] leading-6" style={{ color: item.color }}>
              {item.line}
            </motion.div>
          ))}
        </motion.div>

        {/* Analysis metrics */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          {[
            { label: 'Complexity', value: '87', color: '#C4744A' },
            { label: 'Test Coverage', value: '94%', color: '#7A9E7E' },
            { label: 'Logic Depth', value: '12', color: '#C4744A' },
            { label: 'GitHub Stars', value: '42', color: '#7A9E7E' },
          ].map(({ label, value, color }, i) => (
            <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="glass-card rounded-xl p-3">
              <div className="text-lg font-bold" style={{ color }}>{value}</div>
              <div className="text-[10px] text-warm-gray">{label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

function PitchDeckViz() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-8">
      <div className="relative w-64">
        {/* PDF document stack */}
        <div className="relative" style={{ perspective: '500px' }}>
          {[3, 2, 1, 0].map((i) => (
            <motion.div
              key={i}
              className="absolute w-full rounded-2xl border border-white/60"
              style={{
                height: '180px',
                top: `${i * 8}px`,
                left: `${i * 4}px`,
                background: i === 0 ? 'rgba(253,251,247,0.98)' : 'rgba(239,236,232,0.7)',
                backdropFilter: 'blur(8px)',
                boxShadow: i === 0 ? '0 8px 32px rgba(26,26,26,0.12)' : 'none',
                zIndex: 4 - i,
              }}
              animate={{ rotateY: [0, i === 0 ? 1 : 0, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: i * 0.2 }}
            >
              {i === 0 && (
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="px-2 py-0.5 rounded-full bg-terracotta-pale text-terracotta text-[10px] font-bold">PDF</div>
                    <span className="text-[10px] text-warm-gray">slide_deck.pdf</span>
                  </div>
                  <div className="space-y-2">
                    {[100, 75, 90, 60].map((w, j) => (
                      <div key={j} className="h-2 bg-warm-gray-pale rounded-full" style={{ width: `${w}%` }} />
                    ))}
                  </div>
                  <div className="mt-3 w-full h-16 rounded-xl bg-warm-gray-pale" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Laser scan beam */}
        <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none" style={{ top: '8px', height: '180px' }}>
          <motion.div
            className="w-full h-1 laser-beam"
            style={{ position: 'absolute' }}
          />
        </div>

        {/* Results panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 glass-card rounded-2xl p-4 space-y-2"
        >
          {[
            { label: 'Market Sizing', score: 88, color: '#7A9E7E' },
            { label: 'Team Strength', score: 92, color: '#C4744A' },
            { label: 'Tech Stack', score: 78, color: '#7A9E7E' },
          ].map(({ label, score, color }, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-[10px] text-charcoal-muted w-24 shrink-0">{label}</span>
              <div className="flex-1 h-1.5 bg-warm-gray-pale rounded-full overflow-hidden">
                <motion.div className="h-full rounded-full" style={{ backgroundColor: color }}
                  initial={{ width: 0 }} animate={{ width: `${score}%` }}
                  transition={{ delay: 0.8 + i * 0.2, duration: 0.8 }} />
              </div>
              <span className="text-[10px] font-semibold text-charcoal">{score}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

function AudioViz() {
  const barCount = 32
  return (
    <div className="relative w-full h-full flex items-center justify-center p-8">
      <div className="w-72 space-y-6">
        {/* Microphone */}
        <div className="flex justify-center">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="relative w-20 h-20 rounded-full frosted-panel shadow-soft-lg flex items-center justify-center"
          >
            <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
              <rect x="18" y="4" width="12" height="24" rx="6" fill="#1A1A1A" />
              <path d="M10 22c0 7.732 6.268 14 14 14s14-6.268 14-14" stroke="#C4744A" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="24" y1="36" x2="24" y2="44" stroke="#C4744A" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="16" y1="44" x2="32" y2="44" stroke="#C4744A" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            {/* Glow */}
            <motion.div
              animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(196,116,74,0.3) 0%, transparent 70%)' }}
            />
          </motion.div>
        </div>

        {/* Waveform bars */}
        <div className="flex items-center justify-center gap-1">
          {[...Array(barCount)].map((_, i) => {
            const heights = [20, 35, 55, 80, 95, 75, 60, 45, 70, 90, 65, 50, 40, 75, 85, 95,
              70, 55, 40, 60, 80, 65, 45, 55, 70, 85, 60, 40, 50, 70, 80, 55]
            return (
              <motion.div
                key={i}
                className="waveform-bar flex-shrink-0"
                style={{
                  animationDelay: `${i * 0.04}s`,
                  height: `${heights[i]}px`,
                }}
              />
            )
          })}
        </div>

        {/* Transcription output */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          className="glass-card rounded-2xl p-4"
        >
          <div className="text-[10px] text-warm-gray mb-2 uppercase tracking-wide">Live Transcript</div>
          <p className="text-xs text-charcoal leading-relaxed">
            "...our approach uses a <span className="text-terracotta font-semibold">distributed caching layer</span> that reduces latency by 40% in production..."
          </p>
          <div className="flex items-center gap-2 mt-3">
            <div className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
            <span className="text-[10px] text-warm-gray">Recording • 2:34</span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function FactCheckViz() {
  const checks = [
    { claim: 'Market size $4.2B by 2027', status: 'verified', source: 'Gartner' },
    { claim: '40% latency reduction', status: 'pending', source: 'Checking...' },
    { claim: '10k active users', status: 'flagged', source: 'Unverified' },
    { claim: 'Open source MIT license', status: 'verified', source: 'GitHub' },
  ]

  const statusColors = { verified: '#7A9E7E', pending: '#C4744A', flagged: '#E05C5C' }
  const statusIcons = {
    verified: <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="4"><polyline points="20 6 9 17 4 12" /></svg>,
    pending: <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="3.5" style={{animation:'spin 1.5s linear infinite'}}><path d="M21 12a9 9 0 1 1-2.5-6.3" strokeLinecap="round" /></svg>,
    flagged: <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="4"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>,
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center p-8">
      <div className="w-72 space-y-4">
        {/* Magnifying glass */}
        <div className="flex justify-center mb-6">
          <motion.div
            animate={{ rotate: [-5, 5, -5], scale: [1, 1.05, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="relative w-24 h-24"
          >
            <svg viewBox="0 0 80 80" className="w-full h-full">
              <circle cx="32" cy="32" r="22" fill="none" stroke="#1A1A1A" strokeWidth="5" />
              <circle cx="32" cy="32" r="22" fill="rgba(253,251,247,0.4)" />
              <line x1="49" y1="49" x2="70" y2="70" stroke="#C4744A" strokeWidth="5" strokeLinecap="round" />
              {/* Analysis symbol inside glass */}
              <path d="M28 24 L36 32 L28 40" fill="none" stroke="#C4744A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="32" cy="32" r="14" stroke="#7A9E7E" strokeWidth="1" strokeDasharray="3,2" />
            </svg>
          </motion.div>
        </div>

        {/* Claim verification list */}
        <div className="space-y-2">
          {checks.map(({ claim, status, source }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
              className="glass-card rounded-xl p-3 flex items-center gap-3"
            >
              <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs"
                style={{ backgroundColor: statusColors[status] }}>
                {statusIcons[status]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-charcoal truncate">{claim}</div>
                <div className="text-[10px]" style={{ color: statusColors[status] }}>{source}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ---- Right column scrolling text blocks ----
function TextBlock({ title, desc, tag, idx, setActive }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { margin: '-30% 0px -30% 0px' })

  React.useEffect(() => {
    if (isInView) setActive(idx)
  }, [isInView, idx, setActive])

  return (
    <div ref={ref} className="min-h-[60vh] flex flex-col justify-center py-16">
      <motion.div
        animate={{ opacity: isInView ? 1 : 0.35, x: isInView ? 0 : 12 }}
        transition={{ duration: 0.4 }}
        className="space-y-4"
      >
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase"
            style={{ background: 'rgba(196,116,74,0.1)', color: '#C4744A' }}>
            {tag}
          </span>
        </div>
        <h3 className="text-2xl font-bold text-charcoal">{title}</h3>
        <p className="text-base text-charcoal-muted leading-relaxed">{desc}</p>

        {/* Mini feature card */}
        <div className="grid grid-cols-2 gap-2 mt-6">
          {['Automated', 'Real-time', 'AI-powered', 'Exportable'].map((tag2, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 8 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-xl px-3 py-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sage flex-shrink-0" />
              <span className="text-xs text-charcoal-muted">{tag2}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

const blocks = [
  {
    id: 0,
    tag: 'Block A',
    title: 'Codebase & GitHub Repo Audit',
    desc: "Juwi clones and statically analyzes every team's GitHub repo — measuring complexity, test coverage, logic depth, and code quality automatically.",
  },
  {
    id: 1,
    tag: 'Block B',
    title: 'Pitch Deck & Presentation Parsing',
    desc: 'PDF and PPT files are decomposed into individual slides. AI scans market claims, financial projections, and team credentials against verified databases.',
  },
  {
    id: 2,
    tag: 'Block C',
    title: 'Live Audio Transcription',
    desc: 'Real-time speech-to-text during Q&A and demos. Juwi captures every spoken claim, cross-references them against the submission, and flags inconsistencies.',
  },
  {
    id: 3,
    tag: 'Block D',
    title: 'Verification & Fact-Checking',
    desc: 'Every measurable claim is fact-checked live via DuckDuckGo and domain-specific databases. Judges receive instant verdicts with confidence scores.',
  },
]

const visualizations = [CodeRepoViz, PitchDeckViz, AudioViz, FactCheckViz]

export default function Phase2() {
  const [activeBlock, setActiveBlock] = useState(0)
  const ActiveViz = visualizations[activeBlock]

  return (
    <section className="relative bg-cream">
      {/* Phase badge */}
      <div className="max-w-7xl mx-auto px-6 pl-24 pt-16 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2"
        >
          <div className="w-6 h-6 rounded-full bg-sage/20 flex items-center justify-center">
            <span className="text-sage text-xs font-bold">2</span>
          </div>
          <span className="text-sm font-semibold text-sage tracking-wide uppercase">Phase 2 · Deep Dive Analysis</span>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pl-24">
        <div className="grid grid-cols-2 gap-12">
          {/* LEFT — Sticky visualization */}
          <div className="relative">
            <div className="sticky top-24 h-[80vh] flex items-center">
              <div className="w-full h-[500px] metal-border rounded-3xl overflow-hidden shadow-soft-lg relative">
                {/* Background pattern */}
                <div className="absolute inset-0 opacity-30"
                  style={{ backgroundImage: 'radial-gradient(circle at 20% 80%, rgba(196,116,74,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(122,158,126,0.1) 0%, transparent 50%)' }} />

                {/* Active phase label */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1.5 rounded-full glass-card text-xs font-semibold text-charcoal">
                    {blocks[activeBlock].tag}
                  </span>
                </div>

                {/* Crossfading visualization */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeBlock}
                    initial={{ opacity: 0, scale: 0.97, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, scale: 1.03, filter: 'blur(4px)' }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <ActiveViz />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* RIGHT — Scrolling text blocks */}
          <div className="py-12">
            {blocks.map((block, i) => (
              <TextBlock key={block.id} idx={i} title={block.title} desc={block.desc}
                tag={block.tag} setActive={setActiveBlock} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
