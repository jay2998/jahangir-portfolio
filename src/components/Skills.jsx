import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import { skillGroups } from '../data/portfolioData'

const ease = [0.22, 1, 0.36, 1]

function SkillBar({ name, pct, delay, darkMode }) {
  return (
    <div className="mb-5">
      <div className="flex justify-between text-sm mb-2">
        <span className={`text-xs tracking-wide ${darkMode ? 'text-[#E8E4D9]' : 'text-[#1a1208] font-medium'}`}>{name}</span>
        <span className="font-mono text-[#C9A84C] text-xs">{pct}%</span>
      </div>
      <div className={`h-1.5 rounded-full overflow-hidden relative ${darkMode ? 'bg-[#111D33]' : 'bg-[#e0dbd3]'}`}>
        <motion.div
          className="h-full rounded-full relative"
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.2, delay, ease }}
          style={{ background: 'linear-gradient(90deg, #C9A84C, #E8C96A)' }}
        >
          <motion.span
            className="absolute inset-0 bg-white/40"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
            style={{ width: '40%' }}
          />
        </motion.div>
      </div>
    </div>
  )
}

function SkillGroup({ group, index, darkMode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease }}
      whileHover={{ y: -5 }}
      className={`border rounded-2xl p-8 card-sheen transition-colors duration-500 ${
        darkMode ? 'bg-[#0D1526] border-[#C9A84C]/10 hover:border-[#C9A84C]/35' : 'bg-white border-[#C9A84C]/20 hover:border-[#C9A84C]/45 shadow-sm'
      }`}
    >
      <div className="flex items-center gap-3 mb-7">
        <span className={`font-mono text-xs tracking-[0.2em] uppercase ${darkMode ? 'text-[#C9A84C]/70' : 'text-[#555]/70'}`}>{group.title}</span>
        <div className={`flex-1 h-px ${darkMode ? 'bg-[#C9A84C]/10' : 'bg-[#C9A84C]/15'}`} />
      </div>

      {group.type === 'bars' ? (
        group.items.map((item, i) => (
          <SkillBar key={item.name} name={item.name} pct={item.pct} delay={index * 0.15 + i * 0.12} darkMode={darkMode} />
        ))
      ) : (
        <div className="flex flex-wrap gap-2 mt-2">
          {group.items.map((tag, i) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.15 + i * 0.04, ease }}
              whileHover={{ y: -2, scale: 1.05 }}
              className={`font-mono text-xs px-3 py-1.5 border rounded-lg tracking-wide cursor-default transition-colors duration-300 ${
                darkMode
                  ? 'bg-[#111D33] border-[#C9A84C]/10 text-[#7A8099] hover:border-[#C9A84C]/50 hover:text-[#C9A84C]'
                  : 'bg-[#F9F7F3] border-[#C9A84C]/20 text-[#333] hover:border-[#C9A84C]/60 hover:bg-[#f0ede8]'
              }`}
            >
              {tag}
            </motion.span>
          ))}
        </div>
      )}
    </motion.div>
  )
}

export default function Skills({ darkMode = true }) {
  return (
    <section id="skills" className="relative z-10 py-28 px-8 md:px-16 max-w-6xl mx-auto scroll-mt-24">
      <SectionHeader index="02" eyebrow="Tech Stack" title="Skills &" accent="Tools" darkMode={darkMode} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillGroups.map((group, i) => (
          <SkillGroup key={group.title} group={group} index={i} darkMode={darkMode} />
        ))}
      </div>
    </section>
  )
}
