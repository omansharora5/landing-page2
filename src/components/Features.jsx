import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const SVGIcons = {
  Student: () => <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" /></svg>,
  Judge: () => <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="3" /><path d="M3 21h18M6 12h12m6-4-4-8h-4l-4 8" /></svg>,
  Org: () => <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01" /></svg>,
  Lightning: () => <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>,
  Check: () => <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>,
  Grid: () => <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>,
  Bars: () => <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>,
  Users: () => <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
  Brain: () => <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2a9.96 9.96 0 0 1 4 .8 6 6 0 0 1 0 10.4A10 10 0 1 1 12 2z" /></svg>,
  Mic: () => <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v1a7 7 0 0 1-14 0v-1" /><line x1="12" y1="19" x2="12" y2="23" /><line x1="8" y1="23" x2="16" y2="23" /></svg>,
  Activity: () => <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>,
  Search: () => <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>,
  Settings: () => <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>,
  Edit: () => <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>,
  Target: () => <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>,
  Download: () => <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>,
}

const featureGroups = [
  {
    id: 'students',
    Icon: SVGIcons.Student,
    title: 'For Students',
    subtitle: '5 Features',
    color: '#C4744A',
    bgColor: 'rgba(196,116,74,0.08)',
    features: [
      { Icon: SVGIcons.Lightning, title: 'Real-time Code Analysis', desc: 'Instant feedback on your repo as you build.' },
      { Icon: SVGIcons.Check, title: 'Pitch Deck Validation', desc: 'Automated checks on your claims before judging.' },
      { Icon: SVGIcons.Grid, title: 'Architectural Reviews', desc: 'AI reviews your system design against best practices.' },
      { Icon: SVGIcons.Bars, title: 'Leaderboard Transparency', desc: 'Live ranking updates so you always know where you stand.' },
      { Icon: SVGIcons.Users, title: 'Team Collaboration', desc: 'Seamless multi-member submission management.' },
    ],
  },
  {
    id: 'judges',
    Icon: SVGIcons.Judge,
    title: 'For Judges',
    subtitle: '5 Features',
    color: '#7A9E7E',
    bgColor: 'rgba(122,158,126,0.08)',
    features: [
      { Icon: SVGIcons.Brain, title: 'AI-Augmented Scoring', desc: 'Juwi suggests scores; you make the final call.' },
      { Icon: SVGIcons.Mic, title: 'Live Audio Transcription', desc: 'Full Q&A transcripts delivered in real-time.' },
      { Icon: SVGIcons.Activity, title: 'Codebase Metrics', desc: 'Complexity, coverage, and quality scores at a glance.' },
      { Icon: SVGIcons.Search, title: 'Cross-Checked Claims', desc: 'Market data verified against live sources automatically.' },
      { Icon: SVGIcons.Check, title: 'One-Click Verdicts', desc: 'Approve AI suggestions or adjust with simple sliders.' },
    ],
  },
  {
    id: 'orgs',
    Icon: SVGIcons.Org,
    title: 'For Organizations',
    subtitle: '5 Features',
    color: '#1A1A1A',
    bgColor: 'rgba(26,26,26,0.05)',
    features: [
      { Icon: SVGIcons.Settings, title: '1,000+ Parallel Processing', desc: 'Handle massive submission volumes without slowdown.' },
      { Icon: SVGIcons.Edit, title: 'Custom Rubric Generation', desc: 'Define your own scoring criteria in minutes.' },
      { Icon: SVGIcons.Search, title: 'Automated Triage Filtering', desc: 'Spam and low-quality entries removed before judges see them.' },
      { Icon: SVGIcons.Target, title: 'Sponsor Challenge Tracking', desc: 'Dedicated challenge streams with isolated leaderboards.' },
      { Icon: SVGIcons.Download, title: 'Exportable Analytics', desc: 'Full reports with charts, graphs, and raw data exports.' },
    ],
  },
]

function FeatureCard({ Icon, title, desc, color, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3, boxShadow: '0 12px 40px rgba(26,26,26,0.1)' }}
      className="glass-card rounded-2xl p-5 border border-white/60 transition-all duration-300 cursor-default"
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 flex-shrink-0"
        style={{ background: `${color}15`, color }}
      >
        <Icon />
      </div>
      <h5 className="text-sm font-semibold text-charcoal mb-1">{title}</h5>
      <p className="text-xs text-charcoal-muted leading-relaxed">{desc}</p>
    </motion.div>
  )
}

function GroupHeader({ group, isActive, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`flex items-center gap-3 px-5 py-3 rounded-2xl text-left transition-all duration-300 ${isActive ? 'shadow-soft-md' : 'hover:bg-warm-gray-pale/50'
        }`}
      style={{ background: isActive ? group.bgColor : 'transparent' }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center"
        style={{ background: `${group.color}20`, color: group.color }}
      >
        <group.Icon />
      </div>
      <div className="text-left">
        <div className="text-sm font-bold text-charcoal">{group.title}</div>
        <div className="text-xs" style={{ color: group.color }}>{group.subtitle}</div>
      </div>
      <motion.div
        animate={{ x: isActive ? 4 : 0, opacity: isActive ? 1 : 0 }}
        className="ml-auto text-sm"
        style={{ color: group.color }}
      >
        →
      </motion.div>
    </motion.button>
  )
}

export default function Features() {
  const [activeGroup, setActiveGroup] = useState('students')
  const current = featureGroups.find(g => g.id === activeGroup)

  return (
    <section className="relative bg-cream py-32 overflow-hidden border-t border-warm-gray-pale">
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, rgba(122,158,126,0.05) 0%, transparent 60%), radial-gradient(circle at 20% 80%, rgba(196,116,74,0.05) 0%, transparent 60%)' }} />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-terracotta/20 mb-6">
            <span className="text-terracotta text-xs font-semibold uppercase tracking-wide">Platform Features</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Built for everyone<br />
            <span className="text-charcoal-muted font-light">in the arena.</span>
          </h2>
          <p className="text-charcoal-muted max-w-md mx-auto">
            Every role — students, judges, and organizations — gets a tailored, purpose-built experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-12 gap-8">
          {/* Left — Group selector */}
          <div className="col-span-3 flex flex-col gap-3 pt-4">
            {featureGroups.map(group => (
              <GroupHeader
                key={group.id}
                group={group}
                isActive={activeGroup === group.id}
                onClick={() => setActiveGroup(group.id)}
              />
            ))}

            {/* Controls label */}
            <div className="mt-4 glass-card rounded-2xl p-4">
              <div className="text-xs text-warm-gray mb-1 uppercase tracking-wide">Quick Access</div>
              <div className="text-sm font-semibold text-charcoal">Workflow Controls</div>
              <div className="mt-3 space-y-2">
                {['Custom Rubrics', 'Export Data', 'Manage Teams'].map((ctrl, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-warm-gray-light" />
                    <span className="text-xs text-charcoal-muted">{ctrl}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Feature cards grid */}
          <div className="col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGroup}
                initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-3 gap-4"
              >
                {current.features.map((feat, i) => (
                  <FeatureCard
                    key={feat.title}
                    {...feat}
                    color={current.color}
                    delay={i * 0.06}
                  />
                ))}

                {/* Wide summary card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: 0.4 }}
                  className="col-span-2 rounded-2xl p-6 flex items-center gap-6 shadow-soft"
                  style={{ background: `${current.color}10`, border: `1px solid ${current.color}30` }}
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${current.color}20`, color: current.color }}
                  >
                    <current.Icon />
                  </div>
                  <div>
                    <h4 className="font-bold text-charcoal mb-1">{current.title} Features</h4>
                    <p className="text-sm text-charcoal-muted">
                      {current.id === 'students' && 'End-to-end support from submission to feedback.'}
                      {current.id === 'judges' && 'AI-assisted workflow for faster, fairer verdicts.'}
                      {current.id === 'orgs' && 'Enterprise-scale hackathon infrastructure.'}
                    </p>
                    <motion.button whileHover={{ x: 4 }} className="mt-3 text-sm font-semibold flex items-center gap-1" style={{ color: current.color }}>
                      Learn more <span>→</span>
                    </motion.button>
                  </div>
                </motion.div>

                {/* Stats card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: 0.5 }}
                  className="glass-card rounded-2xl p-5 flex flex-col justify-center items-center text-center"
                >
                  <div className="text-3xl font-black" style={{ color: current.color }}>
                    {current.id === 'students' ? '200ms' : current.id === 'judges' ? '3×' : '1,000+'}
                  </div>
                  <div className="text-xs text-warm-gray mt-1">
                    {current.id === 'students' ? 'Avg response time' : current.id === 'judges' ? 'Faster decisions' : 'Parallel processes'}
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
