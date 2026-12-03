import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { personalInfo } from '../data/portfolioData'

const links = ['about', 'skills', 'experience', 'projects', 'case-studies', 'education', 'contact']

export default function Navbar({ darkMode, setDarkMode }) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      links.forEach(l => {
        const sec = document.getElementById(l)
        if (sec && window.scrollY >= sec.offsetTop - 200) setActive(l)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const barBg = darkMode
    ? 'bg-[#080E1C]/85 border-[#C9A84C]/12'
    : 'bg-white/90 border-[#C9A84C]/20'

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div
        className={`border-b backdrop-blur-xl transition-all duration-500 ${barBg} ${scrolled ? 'shadow-lg' : ''}`}
        style={scrolled && darkMode ? { boxShadow: '0 10px 40px rgba(0,0,0,0.45), 0 0 30px rgba(201,168,76,0.05)' } : {}}
      >
        <div className={`mx-auto max-w-6xl flex items-center justify-between px-6 transition-all duration-500 ${scrolled ? 'py-3' : 'py-5'}`}>
          {/* Logo */}
          <a href="#hero" className="font-display text-[#C9A84C] text-xl font-bold tracking-wide shrink-0">
            JA<span className={darkMode ? 'text-[#E8E4D9]/40' : 'text-[#080E1C]/30'}>.</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-1">
            {links.map(link => (
              <li key={link} className="relative">
                <a
                  href={`#${link}`}
                  className={`font-mono text-[11px] tracking-widest uppercase px-3.5 py-2 rounded-lg transition-colors duration-300 block ${
                    active === link
                      ? 'text-[#C9A84C]'
                      : darkMode ? 'text-[#7A8099] hover:text-[#E8E4D9]' : 'text-[#555] hover:text-[#1a1208]'
                  }`}
                >
                  {link}
                  {active === link && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#C9A84C]"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            {/* Social icons */}
            <div className="hidden lg:flex items-center gap-2 pr-3 border-r border-[#C9A84C]/15">
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer"
                className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-all duration-300 hover:border-[#C9A84C]/60 hover:text-[#C9A84C] ${darkMode ? 'border-[#C9A84C]/15 text-[#7A8099]' : 'border-[#C9A84C]/30 text-[#555]'}`} aria-label="LinkedIn">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href={personalInfo.github} target="_blank" rel="noreferrer"
                className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-all duration-300 hover:border-[#C9A84C]/60 hover:text-[#C9A84C] ${darkMode ? 'border-[#C9A84C]/15 text-[#7A8099]' : 'border-[#C9A84C]/30 text-[#555]'}`} aria-label="GitHub">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </a>
            </div>

            {/* Dark/Light toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setDarkMode(!darkMode)}
              className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-300 hover:border-[#C9A84C]/70 ${
                darkMode ? 'border-[#C9A84C]/20 text-[#C9A84C]/70 hover:text-[#C9A84C]' : 'border-[#C9A84C]/50 text-[#C9A84C] hover:bg-[#C9A84C]/15'
              }`}
              aria-label="Toggle theme"
            >
              {darkMode ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                  <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              )}
            </motion.button>

            {/* CV Download */}
            <a
              href="/cv/Jahangir_Ali_CV_Pakistan.pdf"
              download
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 border border-[#C9A84C]/50 text-[#C9A84C] font-mono text-[11px] tracking-widest uppercase rounded-xl hover:bg-[#C9A84C] hover:text-[#080E1C] transition-all duration-300"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              CV
            </a>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden w-9 h-9 rounded-xl border border-[#C9A84C]/25 flex flex-col items-center justify-center gap-1"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              <motion.span animate={menuOpen ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }} className="block w-4 h-px bg-[#C9A84C]" />
              <motion.span animate={menuOpen ? { opacity: 0 } : { opacity: 1 }} className="block w-4 h-px bg-[#C9A84C]" />
              <motion.span animate={menuOpen ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }} className="block w-4 h-px bg-[#C9A84C]" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className={`border-b backdrop-blur-xl px-6 py-4 flex flex-col ${barBg}`}
          >
            {links.map(link => (
              <a
                key={link}
                href={`#${link}`}
                onClick={() => setMenuOpen(false)}
                className={`font-mono text-xs px-4 py-3 tracking-widest uppercase rounded-lg transition-colors ${
                  active === link ? 'text-[#C9A84C] bg-[#C9A84C]/8' : darkMode ? 'text-[#7A8099] hover:text-[#E8E4D9] hover:bg-[#C9A84C]/5' : 'text-[#444] hover:text-[#1a1208] hover:bg-[#C9A84C]/5'
                }`}
              >
                {link}
              </a>
            ))}
            <div className="flex items-center gap-4 px-4 pt-4 mt-2 border-t border-[#C9A84C]/10">
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className={darkMode ? 'text-[#7A8099] hover:text-[#C9A84C] transition-colors' : 'text-[#555] hover:text-[#C9A84C] transition-colors'}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className={darkMode ? 'text-[#7A8099] hover:text-[#C9A84C] transition-colors' : 'text-[#555] hover:text-[#C9A84C] transition-colors'}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
              </a>
              <a href="/cv/Jahangir_Ali_CV_Pakistan.pdf" download className="ml-auto font-mono text-xs text-[#C9A84C] border border-[#C9A84C]/40 px-3 py-1.5 rounded-lg hover:bg-[#C9A84C] hover:text-[#080E1C] transition-all">↓ CV</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
