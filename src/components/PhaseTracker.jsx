import React from 'react'
import { motion } from 'framer-motion'

const phases = [
  { id: 1, label: 'Phase 1', sub: 'Chaos & Triage' },
  { id: 2, label: 'Phase 2', sub: 'Deep Dive' },
  { id: 3, label: 'Phase 3', sub: 'Dashboard' },
]

export default function PhaseTracker({ activePhase }) {
  return (
    <div className="fixed top-1/3 left-6 z-40 flex flex-col items-start gap-0">
      {phases.map((phase, i) => {
        const isDone = phase.id < activePhase
        const isActive = phase.id === activePhase

        return (
          <div key={phase.id} className="flex flex-col items-start">
            <div className="flex items-center gap-3">
              {/* Indicator dot / checkmark */}
              <motion.div
                animate={{
                  scale: isActive ? 1.3 : 1,
                  backgroundColor: isDone
                    ? '#7A9E7E'
                    : isActive
                      ? '#C4744A'
                      : '#C5C0BB',
                }}
                transition={{ duration: 0.4 }}
                className="w-5 h-5 rounded-full flex items-center justify-center shadow-soft flex-shrink-0"
              >
                {isDone ? (
                  <motion.svg
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    viewBox="0 0 24 24"
                    className="w-3 h-3 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </motion.svg>
                ) : isActive ? (
                  <motion.div
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-2 h-2 rounded-full bg-white"
                  />
                ) : null}
              </motion.div>

              {/* Label */}
              <motion.div
                animate={{
                  opacity: isActive ? 1 : isDone ? 0.7 : 0.4,
                }}
                className="flex flex-col"
              >
                <span className={`text-xs font-semibold leading-none ${isActive ? 'text-terracotta' : isDone ? 'text-sage' : 'text-warm-gray'}`}>
                  {phase.label}
                </span>
                <span className="text-[10px] text-warm-gray-light mt-0.5 leading-none">
                  {phase.sub}
                </span>
              </motion.div>
            </div>

            {/* Connector line between phases */}
            {i < phases.length - 1 && (
              <div className="ml-[9px] w-px mt-1 mb-1" style={{ height: '48px' }}>
                <motion.div
                  className="w-full h-full rounded-full"
                  style={{
                    background: isDone
                      ? 'linear-gradient(to bottom, #7A9E7E, #7A9E7E)'
                      : isActive
                        ? 'linear-gradient(to bottom, #C4744A, #C5C0BB)'
                        : '#E5E1DD',
                  }}
                  animate={{ opacity: 1 }}
                />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
