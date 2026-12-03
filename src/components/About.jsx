import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import { personalInfo, clients } from '../data/portfolioData'

const infoRows = [
  { label: 'Location', value: personalInfo.location },
  { label: 'Company',  value: personalInfo.company },
  { label: 'Email',    value: personalInfo.email },
  { label: 'Phone',    value: personalInfo.phone },
  { label: 'Languages', value: personalInfo.languages },
]

const specialties = [
  { icon: '🌐', label: 'Networking & Infra' },
  { icon: '📱', label: 'Web & Mobile Dev' },
  { icon: '🤖', label: 'AI, IoT & Security' },
  { icon: '☁️', label: 'Cloud & M365' },
]

const ease = [0.22, 1, 0.36, 1]
const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, delay, ease },
})

export default function About({ darkMode = true }) {
  return (
    <section id="about" className={`relative z-10 py-28 scroll-mt-24 ${darkMode ? '' : 'bg-[#F9F7F3]'}`}>
      <div className="px-8 md:px-16 max-w-6xl mx-auto">
      <SectionHeader index="01" eyebrow="About Me" title="Who I" accent="Am" darkMode={darkMode} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <motion.div {...fade()}>
          <p className={`leading-relaxed mb-4 text-sm ${darkMode ? 'text-[#7A8099]' : 'text-[#444]'}`}>
            I’m an <span className="text-[#C9A84C] font-medium">IT and software professional</span> with 7+ years of experience spanning enterprise networking, IT support, network infrastructure, and full-stack web & mobile application development.
          </p>
          <p className={`leading-relaxed mb-4 text-sm ${darkMode ? 'text-[#7A8099]' : 'text-[#444]'}`}>
            My technical foundation covers <span className="text-[#C9A84C] font-medium">routers, switches, firewalls, VPNs, Windows Server, Active Directory, Microsoft 365, React, Flutter, Dart and Tailwind CSS</span> — alongside infrastructure work, I build practical applications that support real-world business needs.
          </p>
          <p className={`leading-relaxed mb-4 text-sm ${darkMode ? 'text-[#7A8099]' : 'text-[#444]'}`}>
            I’ve created <span className="text-[#C9A84C] font-medium">event management systems, point-of-sale solutions, and e-commerce mobile platforms</span>, focusing on user-friendly interfaces, business workflows, product & service management, and transaction functionality that helps organizations run smoother.
          </p>
          <p className={`leading-relaxed mb-6 text-sm ${darkMode ? 'text-[#7A8099]' : 'text-[#444]'}`}>
            My broader interests include <span className="text-[#C9A84C] font-medium">generative AI, IoT smart-home prototypes, machine-learning safety systems, cybersecurity and enterprise technology</span>. I’m particularly drawn to opportunities in full-stack web development, mobile apps, Flutter, React, IT infrastructure and technical support — combining software and infrastructure expertise to build practical, scalable, user-focused solutions.
          </p>

          <div className="grid gap-2.5 mb-8">
            {personalInfo.highlights.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.08, ease }}
                className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm card-sheen ${darkMode ? 'bg-[#0D1526]/70 border-[#C9A84C]/10 text-[#E8E4D9]' : 'bg-[#F9F7F3] border-[#C9A84C]/20 text-[#333]'}`}
              >
                <span className="mt-0.5 text-[#C9A84C]">•</span>
                <span>{item}</span>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col gap-2.5">
            {infoRows.map((row, i) => (
              <motion.div
                key={row.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.06, ease }}
                className={`flex items-center gap-4 px-5 py-3.5 border rounded-xl text-sm transition-all duration-300 ${darkMode ? 'bg-[#0D1526] border-[#C9A84C]/10 hover:border-[#C9A84C]/40' : 'bg-white border-[#C9A84C]/20 hover:border-[#C9A84C]/50 hover:bg-[#F9F7F3]'}`}
              >
                <span className={`font-mono text-xs w-20 shrink-0 tracking-wider ${darkMode ? 'text-[#C9A84C]/70' : 'text-[#555]'}`}>{row.label}</span>
                <span className="w-px h-4 bg-[#C9A84C]/20 shrink-0" />
                <span className={`text-xs ${darkMode ? 'text-[#E8E4D9]' : 'text-[#1a1208]'}`}>{row.value}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right */}
        <motion.div {...fade(0.15)}>
          <motion.div
            className={`border rounded-3xl p-8 relative overflow-hidden card-sheen ${darkMode ? 'bg-[#0D1526] border-[#C9A84C]/15' : 'bg-white border-[#C9A84C]/20 shadow-sm'}`}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            <div className={`absolute top-0 left-0 right-0 h-px ${darkMode ? 'bg-gradient-to-r from-transparent via-[#C9A84C]/50 to-transparent' : 'bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent'}`} />
            <div className={`absolute -top-20 -right-20 w-48 h-48 rounded-full pointer-events-none ${darkMode ? 'bg-[#C9A84C]/5' : 'bg-[#C9A84C]/8'}`} style={{ filter: 'blur(40px)' }} />

            <p className={`font-mono text-xs mb-6 tracking-wider ${darkMode ? 'text-[#7A8099]/60' : 'text-[#555]/70'}`}>{'// expertise'}</p>
            <div className="grid grid-cols-2 gap-3">
              {specialties.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08, ease }}
                  whileHover={{ y: -4, scale: 1.03 }}
                  className={`flex flex-col items-center gap-3 py-7 px-3 border rounded-2xl text-center transition-colors duration-300 cursor-default ${
                    darkMode
                      ? 'bg-[#111D33] border-[#C9A84C]/10 hover:border-[#C9A84C]/40 hover:bg-[#C9A84C]/5'
                      : 'bg-[#F9F7F3] border-[#C9A84C]/15 hover:border-[#C9A84C]/40 hover:bg-[#f0ede8]'
                  }`}
                >
                  <motion.span
                    className="text-3xl"
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    {s.icon}
                  </motion.span>
                  <span className={`text-xs tracking-wide ${darkMode ? 'text-[#7A8099]' : 'text-[#333]'}`}>{s.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Selected clients */}
      <motion.div {...fade(0.2)} className="mt-16">
        <p className={`font-mono text-xs tracking-[0.3em] uppercase mb-6 text-center ${darkMode ? 'text-[#7A8099]/60' : 'text-[#555]/70'}`}>
          Selected Clients
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {clients.map((c, i) => (
            <motion.a
              key={c.name}
              href={c.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1, ease }}
              whileHover={{ y: -3 }}
              className={`group flex items-center gap-4 px-6 py-4 rounded-2xl border transition-all duration-300 ${
                darkMode
                  ? 'bg-[#0D1526] border-[#C9A84C]/12 hover:border-[#C9A84C]/45 hover:shadow-[0_8px_30px_rgba(201,168,76,0.08)]'
                  : 'bg-white border-[#C9A84C]/25 hover:border-[#C9A84C]/55 shadow-sm'
              }`}
            >
              {/* Monogram badge */}
              <span className={`w-11 h-11 rounded-xl border flex items-center justify-center font-display text-lg font-bold shrink-0 transition-colors duration-300 ${
                darkMode ? 'border-[#C9A84C]/40 text-[#C9A84C] bg-[#C9A84C]/8 group-hover:bg-[#C9A84C]/15' : 'border-[#C9A84C]/50 text-[#8a6d2f] bg-[#C9A84C]/8 group-hover:bg-[#C9A84C]/15'
              }`}>
                {c.name.replace(/[^A-Za-z]/g, '').slice(0, 2).toUpperCase()}
              </span>
              <span className="text-left">
                <span className={`block text-sm font-semibold ${darkMode ? 'text-[#E8E4D9]' : 'text-[#1a1208]'}`}>{c.name}</span>
                <span className={`block text-xs mt-0.5 ${darkMode ? 'text-[#7A8099]' : 'text-[#555]'}`}>{c.desc}</span>
              </span>
              <svg className={`ml-2 shrink-0 transition-all duration-300 ${darkMode ? 'text-[#C9A84C]/0 group-hover:text-[#C9A84C]' : 'text-[#C9A84C]/0 group-hover:text-[#8a6d2f]'}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M17 7H7M17 7v10"/>
              </svg>
            </motion.a>
          ))}
        </div>
      </motion.div>
      </div>
    </section>
  )
}
