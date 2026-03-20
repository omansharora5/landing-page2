import React from 'react'
import { motion } from 'framer-motion'

// Trophy illustration
function TrophyIllustration() {
  return (
    <div className="relative flex flex-col items-center">
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [0, 1, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-20 h-24"
      >
        <svg viewBox="0 0 80 96" className="w-full h-full">
          <defs>
            <linearGradient id="trophyGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E8A882" />
              <stop offset="50%" stopColor="#C4744A" />
              <stop offset="100%" stopColor="#A05A35" />
            </linearGradient>
          </defs>
          {/* Cup body */}
          <path d="M 20 10 L 60 10 L 55 50 Q 50 60 40 60 Q 30 60 25 50 Z" fill="url(#trophyGold)" />
          {/* Handles */}
          <path d="M 20 15 Q 8 25 8 35 Q 8 45 20 45" fill="none" stroke="url(#trophyGold)" strokeWidth="4" strokeLinecap="round" />
          <path d="M 60 15 Q 72 25 72 35 Q 72 45 60 45" fill="none" stroke="url(#trophyGold)" strokeWidth="4" strokeLinecap="round" />
          {/* Stem */}
          <rect x="34" y="60" width="12" height="16" rx="2" fill="url(#trophyGold)" />
          {/* Base */}
          <rect x="22" y="76" width="36" height="8" rx="4" fill="url(#trophyGold)" />
          {/* Star polygon inside trophy */}
          <path d="M40 28L44 36H52L46 42L48 50L40 45L32 50L34 42L28 36H36Z" fill="rgba(255,255,255,0.7)" />
        </svg>
      </motion.div>
    </div>
  )
}

// Winner Poster Creator card
function WinnerPosterCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      transition={{ delay: 0.2 }}
      className="glass-card rounded-3xl p-6 shadow-soft-lg relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 opacity-20"
        style={{ backgroundImage: 'radial-gradient(circle at 70% 30%, rgba(196,116,74,0.5) 0%, transparent 60%)' }} />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="text-xs text-warm-gray uppercase tracking-wide mb-1">Winner Poster Creator</div>
            <h4 className="text-lg font-bold text-charcoal">Crown the Winners</h4>
          </div>
          <TrophyIllustration />
        </div>

        {/* Poster template preview */}
        <div className="metal-border rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-charcoal-muted uppercase tracking-widest">HACKATHON 2024</span>
            <div className="w-4 h-4 rounded-full border border-terracotta/40" />
          </div>
          <div className="text-2xl font-black text-charcoal">CROWN<br />THE WINNER</div>
          <div className="h-px bg-warm-gray-pale" />
          <div className="grid grid-cols-2 gap-2">
            {['1st Place', '2nd Place'].map((p, i) => (
              <div key={i} className={`rounded-xl p-2 text-center text-xs font-semibold ${i === 0 ? 'bg-terracotta text-white' : 'glass-card text-charcoal'}`}>{p}</div>
            ))}
          </div>
          <div className="flex gap-1">
            {[
              { key: 'palette', d: 'M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 2a8 8 0 1 1 0 16A8 8 0 0 1 12 4zM7 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-5 6a3 3 0 0 0 2.83-2H9.17A3 3 0 0 0 12 15z' },
              { key: 'edit', d: 'M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z' },
              { key: 'download', d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3' },
              { key: 'share', d: 'M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13' },
            ].map(({ key, d }) => (
              <button key={key} className="w-8 h-8 rounded-lg glass-card flex items-center justify-center text-charcoal hover:scale-110 transition-transform">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2"><path d={d} strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Sponsor console card
function SponsorConsoleCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      transition={{ delay: 0.35 }}
      className="glass-card rounded-3xl p-6 shadow-soft-lg relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-20"
        style={{ backgroundImage: 'radial-gradient(circle at 30% 70%, rgba(122,158,126,0.5) 0%, transparent 60%)' }} />

      <div className="relative z-10">
        <div className="text-xs text-warm-gray uppercase tracking-wide mb-1">Sponsor Dashboard</div>
        <h4 className="text-lg font-bold text-charcoal mb-6">Talent Tracking Console</h4>

        {/* Sponsor metrics */}
        {[
          { sponsor: 'TechCorp Challenge', participants: 312, finalists: 8, color: '#C4744A' },
          { sponsor: 'AI Innovation Prize', participants: 189, finalists: 5, color: '#7A9E7E' },
          { sponsor: 'Open Source Award', participants: 94, finalists: 3, color: '#C4744A' },
        ].map(({ sponsor, participants, finalists, color }, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.15 }}
            className="frosted-panel rounded-2xl p-3 mb-3 flex items-center gap-3"
          >
            <div className="w-2 h-10 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
            <div className="flex-1">
              <div className="text-xs font-semibold text-charcoal">{sponsor}</div>
              <div className="text-[10px] text-warm-gray">{participants} participants</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold text-charcoal">{finalists}</div>
              <div className="text-[10px] text-warm-gray">finalists</div>
            </div>
          </motion.div>
        ))}

        <motion.button
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          className="w-full mt-2 py-2.5 rounded-2xl border border-sage/40 text-sage text-sm font-semibold glass-card hover:bg-sage-pale transition-all"
        >
          Export Analytics ↓
        </motion.button>
      </div>
    </motion.div>
  )
}

export default function OutputCTA() {
  return (
    <section className="relative bg-cream py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at 50% 100%, rgba(196,116,74,0.06) 0%, transparent 50%)' }} />

      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Headline */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-terracotta/20 mb-8">
            <span className="text-terracotta text-xs font-semibold uppercase tracking-widest">Output Engine</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-charcoal mb-6 leading-tight">
            Scout the talent.
            <br />
            <span className="text-gradient-warm">Crown the winners.</span>
          </h2>
          <p className="text-lg text-charcoal-muted max-w-xl mx-auto mb-16">
            Generate beautiful winner announcements, track sponsor challenges, and export everything — in one click.
          </p>
        </motion.div>

        {/* Visual cards grid */}
        <div className="grid grid-cols-2 gap-6 max-w-3xl mx-auto mb-16">
          <WinnerPosterCard />
          <SponsorConsoleCard />
        </div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col items-center gap-6"
        >
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 12px 48px rgba(196,116,74,0.3)' }}
            whileTap={{ scale: 0.96 }}
            className="px-10 py-5 rounded-2xl bg-charcoal text-cream text-base font-bold tracking-tight
                       shadow-soft-lg transition-all duration-300 relative overflow-hidden group"
          >
            <span className="relative z-10">Get Started with Juwi AI →</span>
            <div className="absolute inset-0 bg-gradient-to-r from-terracotta to-charcoal opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
          </motion.button>

          <p className="text-sm text-warm-gray">No credit card required · Free for organizers</p>
        </motion.div>
      </div>
    </section>
  )
}
