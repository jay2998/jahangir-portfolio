import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const sections = [
  { id: 'hero',        label: 'Home' },
  { id: 'about',       label: 'About' },
  { id: 'skills',      label: 'Skills' },
  { id: 'experience',  label: 'Experience' },
  { id: 'projects',    label: 'Projects' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'education',   label: 'Education' },
  { id: 'contact',     label: 'Contact' },
]

export default function SectionDots({ darkMode = true }) {
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const onScroll = () => {
      const pos = window.scrollY + window.innerHeight * 0.35
      let current = 'hero'
      for (const s of sections) {
        const el = document.getElementById(s.id)
        if (el && el.offsetTop <= pos) current = s.id
      }
      setActive(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-3" aria-label="Section navigation">
      {sections.map(s => (
        <a
          key={s.id}
          href={`#${s.id}`}
          className="group relative flex items-center justify-center"
          aria-label={s.label}
        >
          {/* Tooltip */}
          <span className={`absolute right-6 font-mono text-[10px] tracking-widest uppercase px-2 py-1 rounded border opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap ${
            darkMode ? 'bg-[#0D1526] border-[#C9A84C]/30 text-[#C9A84C]' : 'bg-white border-[#C9A84C]/40 text-[#8a6d2f] shadow-sm'
          }`}>
            {s.label}
          </span>
          <motion.span
            animate={active === s.id
              ? { scaleY: 1.6, backgroundColor: '#C9A84C' }
              : { scaleY: 1, backgroundColor: darkMode ? 'rgba(201,168,76,0.3)' : 'rgba(201,168,76,0.45)' }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="block w-[3px] h-6 rounded-full origin-center"
          />
        </a>
      ))}
    </nav>
  )
}
