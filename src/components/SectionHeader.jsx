import { motion } from 'framer-motion'

export default function SectionHeader({ index, eyebrow, title, accent, darkMode = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mb-14"
    >
      <p className={`font-mono text-xs tracking-[0.3em] uppercase mb-3 flex items-center gap-3 ${darkMode ? 'text-[#C9A84C]/60' : 'text-[#8a6d2f]'}`}>
        <span className="inline-block w-8 h-px bg-[#C9A84C]/50" />
        {index} — {eyebrow}
      </p>
      <motion.h2
        initial={{ clipPath: 'inset(0 100% 0 0)' }}
        whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className={`font-display text-4xl md:text-5xl font-bold ${darkMode ? 'text-[#E8E4D9]' : 'text-[#1a1208]'}`}
      >
        {title} <span className="text-gradient-gold">{accent}</span>
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="w-24 h-0.5 mt-6 origin-left bg-gradient-to-r from-[#C9A84C] via-[#E8C96A] to-transparent rounded-full"
      />
    </motion.div>
  )
}
