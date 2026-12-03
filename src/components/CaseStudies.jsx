import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import { caseStudies } from '../data/portfolioData'

const ease = [0.22, 1, 0.36, 1]

function CaseCard({ study, index, darkMode }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.12, ease }}
      className={`relative rounded-2xl p-8 card-sheen overflow-hidden border transition-all duration-500 hover:-translate-y-1.5 ${
        darkMode
          ? 'bg-[#0D1526] border-[#C9A84C]/10 hover:border-[#C9A84C]/35'
          : 'bg-white border-[#C9A84C]/20 hover:border-[#C9A84C]/45 shadow-sm hover:shadow-lg'
      }`}
    >
      {/* top accent */}
      <div className={`absolute top-0 left-0 right-0 h-px ${darkMode ? 'bg-gradient-to-r from-transparent via-[#C9A84C]/50 to-transparent' : 'bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent'}`} />
      <div className={`absolute -top-16 -right-16 w-40 h-40 rounded-full pointer-events-none ${darkMode ? 'bg-[#C9A84C]/5' : 'bg-[#C9A84C]/8'}`} style={{ filter: 'blur(35px)' }} />

      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <span className="text-3xl">{study.icon}</span>
          <div>
            <h3 className={`font-display text-xl font-semibold leading-snug ${darkMode ? 'text-[#E8E4D9]' : 'text-[#1a1208]'}`}>
              {study.title}
            </h3>
            <p className={`font-mono text-[10px] tracking-[0.2em] uppercase mt-1 ${darkMode ? 'text-[#C9A84C]/60' : 'text-[#8a6d2f]'}`}>
              {study.category}
            </p>
          </div>
        </div>
        <span className={`font-mono text-xs shrink-0 mt-1 ${darkMode ? 'text-[#C9A84C]/40' : 'text-[#C9A84C]/60'}`}>{study.num}</span>
      </div>

      {/* Problem / Approach / Outcome */}
      <div className="flex flex-col gap-4 mb-6">
        {[
          { label: 'Problem', text: study.problem },
          { label: 'Approach', text: study.approach },
          { label: 'Outcome', text: study.outcome },
        ].map((s) => (
          <div key={s.label}>
            <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#C9A84C]/60 mb-1.5">{s.label}</p>
            <p className={`text-sm leading-relaxed ${darkMode ? 'text-[#7A8099]' : 'text-[#444]'}`}>{s.text}</p>
          </div>
        ))}
      </div>

      {/* Tags + publication */}
      <div className={`flex flex-wrap items-center gap-2 pt-4 border-t ${darkMode ? 'border-[#C9A84C]/10' : 'border-[#C9A84C]/15'}`}>
        {study.tags.map((tag) => (
          <span
            key={tag}
            className={`font-mono text-[11px] px-2 py-0.5 border rounded tracking-wide ${
              darkMode ? 'border-[#C9A84C]/15 text-[#C9A84C]/60 bg-[#C9A84C]/5' : 'border-[#C9A84C]/20 text-[#777] bg-[#C9A84C]/3'
            }`}
          >
            {tag}
          </span>
        ))}
        {study.publication && (
          <a
            href={study.publication}
            target="_blank"
            rel="noreferrer"
            className={`ml-auto flex items-center gap-1.5 text-xs font-mono transition-colors duration-300 ${darkMode ? 'text-[#C9A84C]/80 hover:text-[#C9A84C]' : 'text-[#8a6d2f] hover:text-[#C9A84C]'}`}
          >
            Publication
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </a>
        )}
      </div>
    </motion.article>
  )
}

export default function CaseStudies({ darkMode = true }) {
  return (
    <section id="case-studies" className="relative z-10 py-28 px-8 md:px-16 max-w-6xl mx-auto scroll-mt-24">
      <SectionHeader index="05" eyebrow="Deep Dives" title="Case" accent="Studies" darkMode={darkMode} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {caseStudies.map((s, i) => (
          <CaseCard key={s.num} study={s} index={i} darkMode={darkMode} />
        ))}
      </div>
    </section>
  )
}
