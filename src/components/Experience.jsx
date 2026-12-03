import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import { experiences } from '../data/portfolioData'

const ease = [0.22, 1, 0.36, 1]

function TimelineItem({ exp, index, darkMode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.08, ease }}
      className="relative pl-10 pb-12"
    >
      {/* Dot */}
      <motion.div
        className={`absolute left-[-0.45rem] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[#C9A84C] ${darkMode ? 'bg-[#080E1C]' : 'bg-white'}`}
        style={{ boxShadow: '0 0 12px rgba(201,168,76,0.4)' }}
        whileInView={{ scale: [0, 1.4, 1] }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.08 + 0.3 }}
      />

      <motion.p
        className="font-mono text-xs text-[#C9A84C]/70 tracking-widest mb-1.5 uppercase"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.08 + 0.15 }}
      >
        {exp.date}
      </motion.p>
      <h3 className={`font-display text-xl font-semibold mb-1 ${darkMode ? 'text-[#E8E4D9]' : 'text-[#1a1208]'}`}>{exp.role}</h3>
      <p className="text-sm mb-5">
        <span className="text-[#C9A84C]">{exp.company}</span>
        <span className={darkMode ? 'text-[#7A8099]' : 'text-[#555]'}> · {exp.location}</span>
      </p>

      <motion.div
        className={`border rounded-2xl p-6 card-sheen transition-colors duration-300 ${
          darkMode
            ? 'bg-[#0D1526] border-[#C9A84C]/10 hover:border-[#C9A84C]/35'
            : 'bg-white border-[#C9A84C]/15 hover:border-[#C9A84C]/45 shadow-sm'
        }`}
        whileHover={{ x: 4 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <ul className="flex flex-col gap-2.5">
          {exp.bullets.map((b, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 + 0.25 + i * 0.07, ease }}
              className={`text-sm leading-relaxed pl-4 relative ${darkMode ? 'text-[#7A8099]' : 'text-[#333]'}`}
            >
              <span className="absolute left-0 text-[#C9A84C]">›</span>
              {b}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  )
}

export default function Experience({ darkMode = true }) {
  return (
    <section id="experience" className={`relative z-10 py-28 scroll-mt-24 ${darkMode ? '' : 'bg-[#F9F7F3]'}`}>
      <div className="px-8 md:px-16 max-w-6xl mx-auto">
      <SectionHeader index="03" eyebrow="Work History" title="My" accent="Experience" darkMode={darkMode} />

      <div className="relative pl-6">
        {/* Animated timeline line */}
        <motion.div
          className="absolute left-0 top-2 bottom-2 w-px origin-top bg-gradient-to-b from-[#C9A84C] via-[#C9A84C]/40 to-transparent"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        {experiences.map((exp, i) => (
          <TimelineItem key={i} exp={exp} index={i} darkMode={darkMode} />
        ))}
      </div>
      </div>
    </section>
  )
}
