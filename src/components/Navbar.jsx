import React, { useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40)
  })

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-card border-b border-white/50 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo — improved */}
        <div className="flex items-center gap-2.5">
          {/* Custom logomark */}
          <div className="relative w-8 h-8 flex-shrink-0">
            <svg viewBox="0 0 32 32" className="w-full h-full">
              <defs>
                <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#E8A882" />
                  <stop offset="100%" stopColor="#C4744A" />
                </linearGradient>
              </defs>
              {/* Rounded square background */}
              <rect width="32" height="32" rx="9" fill="url(#logoGrad)" />
              {/* J letterform */}
              <path
                d="M11 9 h10 v13 c0 4 -2.5 6 -6 6 s-6 -2 -6 -5.5 h3.5 c0 1.5 1 2.5 2.5 2.5 s2.5 -1 2.5 -3 V12 h-6.5 z"
                fill="white"
              />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-bold text-charcoal text-base tracking-tight">Juwi</span>
            <span className="text-[9px] text-warm-gray uppercase tracking-widest font-medium">AI Judging</span>
          </div>
        </div>

        {/* Nav Links — Pricing removed */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: 'Platform', href: '#platform' },
            { label: 'Features', href: '#features' },
            { label: 'For Judges', href: '#judges' },
            { label: 'Docs', href: '#' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                if (item.href.startsWith('#') && item.href !== '#') {
                  e.preventDefault()
                  const el = document.querySelector(item.href)
                  if (el) {
                    const y = el.getBoundingClientRect().top + window.scrollY - 80 // offset for navbar
                    window.scrollTo({ top: y, behavior: 'smooth' })
                  }
                }
              }}
              className="text-sm text-charcoal-muted hover:text-charcoal transition-colors duration-200 font-medium"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* CTA pair — Login + Sign in */}
        <div className="flex items-center gap-2.5">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-5 py-2.5 rounded-xl text-charcoal text-sm font-medium hover:bg-warm-gray-pale/60 transition-all duration-200"
          >
            Log in
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02, boxShadow: '0 4px 16px rgba(196,116,74,0.25)' }}
            whileTap={{ scale: 0.98 }}
            className="px-5 py-2.5 rounded-xl bg-charcoal text-cream text-sm font-semibold hover:bg-charcoal-soft transition-all duration-200 shadow-soft"
          >
            Sign in
          </motion.button>
        </div>
      </div>
    </motion.nav>
  )
}
