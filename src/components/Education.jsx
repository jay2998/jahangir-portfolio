import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import { education } from '../data/portfolioData'

const ease = [0.22, 1, 0.36, 1]

function EduCard({ edu, index, darkMode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 6 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.15, ease }}
      whileHover={{ y: -6 }}
      className={`relative border rounded-3xl p-10 overflow-hidden card-sheen transition-colors duration-500 ${
        darkMode
          ? 'bg-[#0D1526] border-[#C9A84C]/10 hover:border-[#C9A84C]/40'
          : 'bg-white border-[#C9A84C]/20 hover:border-[#C9A84C]/50 shadow-sm hover:shadow-xl hover:shadow-[#C9A84C]/10'
      }`}
      style={{ transformPerspective: 800 }}
    >
      <div className={`absolute top-0 left-0 right-0 h-px ${darkMode ? 'bg-gradient-to-r from-transparent via-[#C9A84C]/50 to-transparent' : 'bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent'}`} />
      <div className={`absolute -bottom-16 -right-16 w-40 h-40 rounded-full pointer-events-none ${darkMode ? 'bg-[#C9A84C]/5' : 'bg-[#C9A84C]/8'}`} style={{ filter: 'blur(35px)' }} />

      <motion.div
        className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-6 text-xl ${darkMode ? 'border-[#C9A84C]/30 text-[#C9A84C] bg-[#C9A84C]/5' : 'border-[#C9A84C]/40 text-[#C9A84C] bg-[#C9A84C]/8'}`}
        whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }}
        transition={{ duration: 0.5 }}
      >
        🎓
      </motion.div>

      <p className="font-mono text-xs text-[#C9A84C]/70 tracking-[0.2em] uppercase mb-3">{edu.degree}</p>
      <h3 className={`font-display text-xl font-semibold mb-3 leading-snug ${darkMode ? 'text-[#E8E4D9]' : 'text-[#1a1208]'}`}>{edu.title}</h3>
      <p className={`text-sm mb-1 ${darkMode ? 'text-[#C9A84C]/80' : 'text-[#555]'}`}>{edu.uni}</p>
      <p className={`text-sm mb-3 ${darkMode ? 'text-[#7A8099]' : 'text-[#666]'}`}>{edu.location}</p>
      {edu.desc && <p className={`text-xs leading-relaxed ${darkMode ? 'text-[#7A8099]/70' : 'text-[#777]'}`}>{edu.desc}</p>}
    </motion.div>
  )
}

export default function Education({ darkMode = true }) {
  return (
    <section id="education" className={`relative z-10 py-28 scroll-mt-24 ${darkMode ? '' : 'bg-[#F9F7F3]'}`}>
      <div className="px-8 md:px-16 max-w-6xl mx-auto">
      <SectionHeader index="06" eyebrow="Academic Background" title="My" accent="Education" darkMode={darkMode} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {education.map((edu, i) => (
          <EduCard key={i} edu={edu} index={i} darkMode={darkMode} />
        ))}
      </div>
      </div>
    </section>
  )
}
