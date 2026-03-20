import React from 'react'
import { motion } from 'framer-motion'

const footerLinks = {
  Platform: ['Overview', 'Judging Engine', 'AI Co-Judge', 'Integrations'],
  'For Teams': ['Students', 'Judges', 'Organizations', 'Sponsors'],
  Resources: ['Documentation', 'API Reference', 'Blog', 'Changelog'],
  Company: ['About', 'Careers', 'Privacy', 'Terms'],
}

export default function Footer() {
  return (
    <footer className="relative bg-charcoal text-cream overflow-hidden">
      {/* Top edge decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-terracotta/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between mb-16 pb-16 border-b border-white/10"
        >
          <div>
            <h3 className="text-3xl font-bold text-cream mb-2">Ready to run your hackathon?</h3>
            <p className="text-cream/60 text-sm">Join 500+ organizers using Juwi to run fairer, faster events.</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.03, boxShadow: '0 8px 32px rgba(196,116,74,0.4)' }}
            whileTap={{ scale: 0.97 }}
            className="mt-6 md:mt-0 px-8 py-4 rounded-2xl bg-terracotta text-white text-sm font-bold flex-shrink-0 shadow-soft-lg"
          >
            Get Started — It's Free
          </motion.button>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-16">
          {/* Brand column */}
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-xl bg-terracotta flex items-center justify-center">
                <span className="text-white font-bold text-sm">J</span>
              </div>
              <span className="font-semibold text-cream text-lg">Juwi</span>
            </div>
            <p className="text-cream/50 text-sm leading-relaxed max-w-xs">
              AI-augmented hackathon judging platform. Analyze codebases, pitch decks, and live audio in real-time.
            </p>
            <div className="flex gap-3 mt-6">
              {[
                {
                  label: 'X',
                  icon: <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>,
                },
                {
                  label: 'LinkedIn',
                  icon: <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>,
                },
                {
                  label: 'GitHub',
                  icon: <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.49.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.34-3.369-1.34-.454-1.154-1.11-1.461-1.11-1.461-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" /></svg>,
                },
              ].map(({ label, icon }) => (
                <motion.a key={label} href="#" whileHover={{ scale: 1.1, color: '#C4744A' }}
                  className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center text-cream/60 hover:border-terracotta/40 transition-all">
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h5 className="text-xs font-bold text-cream/40 uppercase tracking-widest mb-4">{group}</h5>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-sm text-cream/60 hover:text-cream transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10">
          <p className="text-xs text-cream/30">© 2026 Juwi AI Technologies. All rights reserved.</p>
          <div className="flex items-center gap-2 mt-4 md:mt-0">
            <span className="w-1.5 h-1.5 rounded-full bg-sage animate-pulse" />
            <span className="text-xs text-cream/30">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
