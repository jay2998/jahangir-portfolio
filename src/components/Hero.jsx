import { motion } from 'framer-motion'
import { useTypewriter } from '../hooks/useTypewriter'
import { personalInfo, stats } from '../data/portfolioData'
import NetworkGraphic from './NetworkGraphic'

const PROFILE_IMAGE = '/images/profile.jpg'

const ease = [0.22, 1, 0.36, 1]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}

function MagneticButton({ children, className, style, href, download, external }) {
  return (
    <motion.a
      href={href}
      {...(download ? { download } : {})}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className={className}
      style={style}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      {children}
    </motion.a>
  )
}

export default function Hero({ darkMode = true }) {
  const typed = useTypewriter(personalInfo.titles, 70, 40, 2000)
  const isDark = darkMode !== false

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-8 md:px-16 pt-24 max-w-6xl mx-auto overflow-hidden"
    >
      {/* Animated gradient orbs */}
      <motion.div
        className="fixed top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full pointer-events-none z-0"
        style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.09) 0%, transparent 65%)', filter: 'blur(50px)' }}
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="fixed bottom-[10%] right-[-15%] w-[500px] h-[500px] rounded-full pointer-events-none z-0"
        style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 65%)', filter: 'blur(60px)' }}
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Accent orb — cool tone for contrast */}
      <motion.div
        className="fixed top-[40%] right-[30%] w-72 h-72 rounded-full pointer-events-none z-0 hidden lg:block"
        style={{ background: 'radial-gradient(circle, rgba(96,140,220,0.05) 0%, transparent 65%)', filter: 'blur(50px)' }}
        animate={{ x: [0, 30, 0], y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      {/* Network topology decorative graphic */}
      <NetworkGraphic darkMode={isDark} />

      {/* Main hero layout — text left, image right */}
      <motion.div
        className="relative z-10 flex flex-col md:flex-row items-center gap-12 md:gap-16"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* LEFT — Text content */}
        <div className="flex-1 min-w-0">
          {/* Tag */}
          <motion.div variants={item} className="flex items-center gap-3 font-mono text-xs mb-8 tracking-widest uppercase">
            <motion.span
              className={`block h-px ${isDark ? 'bg-[#C9A84C]/60' : 'bg-[#333]/60'}`}
              initial={{ width: 0 }}
              animate={{ width: 40 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            />
            <span className={isDark ? 'text-[#C9A84C]/80' : 'text-[#333]/80'}>Available for opportunities</span>
            <motion.span
              className="w-1.5 h-1.5 rounded-full bg-[#4ade80]"
              animate={{ opacity: [1, 0.3, 1], scale: [1, 1.4, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

          {/* Name */}
          <h1 className="font-display text-6xl md:text-8xl font-bold leading-[0.95] mb-6">
            <span className={`block overflow-hidden ${isDark ? 'text-[#E8E4D9]' : 'text-[#0a0a0a]'}`}>
              <motion.span
                className="block"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.3 }}
              >
                Jahangir
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block text-gradient-gold"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.45 }}
                style={{ animation: 'shimmer 4s linear infinite' }}
              >
                Ali
              </motion.span>
            </span>
          </h1>

          {/* Typewriter role */}
          <motion.div
            variants={item}
            className={`font-mono text-sm md:text-lg mb-6 h-7 tracking-wide flex items-center ${isDark ? 'text-[#C9A84C]/80' : 'text-[#0a0a0a]/90'}`}
          >
            <span className="text-[#C9A84C] mr-2">{'>'}</span>
            {typed}
            <motion.span
              className={`inline-block w-0.5 h-4 ml-1.5 ${isDark ? 'bg-[#C9A84C]' : 'bg-[#0a0a0a]'}`}
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </motion.div>

          {/* Divider */}
          <motion.div
            variants={item}
            className={`w-24 h-0.5 mb-6 rounded-full ${isDark ? 'bg-gradient-to-r from-[#C9A84C] to-transparent' : 'bg-gradient-to-r from-[#0a0a0a] to-transparent'}`}
          />

          {/* Description */}
          <motion.p
            variants={item}
            className={`text-sm md:text-base max-w-lg leading-relaxed mb-10 ${isDark ? 'text-[#7A8099]' : 'text-[#333]/80'}`}
          >
            <span className="text-[#C9A84C] font-semibold">Lahore, Pakistan · Open to remote work</span> — I combine
            <span className={isDark ? 'text-[#E8E4D9] font-semibold' : 'text-[#0a0a0a] font-semibold'}> network engineering</span>,
            <span className={isDark ? 'text-[#E8E4D9] font-semibold' : 'text-[#0a0a0a] font-semibold'}> IT operations</span>, and
            <span className={isDark ? 'text-[#E8E4D9] font-semibold' : 'text-[#0a0a0a] font-semibold'}> full-stack web & mobile development</span> to deliver dependable systems and modern digital products.
          </motion.p>

          {/* Buttons */}
          <motion.div variants={item} className="flex gap-4 flex-wrap">
            <MagneticButton
              href="#projects"
              className="px-7 py-3.5 font-sans text-sm font-semibold tracking-wide rounded-full relative overflow-hidden group/btn"
              style={{
                background: 'linear-gradient(135deg, #C9A84C, #E8C96A)',
                color: '#080E1C',
                boxShadow: '0 4px 24px rgba(201,168,76,0.3)',
              }}
            >
              <span className="relative z-10">View Selected Work →</span>
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700" />
            </MagneticButton>
            <MagneticButton
              href="/cv/Jahangir_Ali_CV_2026.pdf"
              download
              className={`px-7 py-3.5 font-sans text-sm font-semibold tracking-wide rounded-full border transition-colors duration-300 ${
                isDark
                  ? 'border-[#C9A84C]/40 text-[#C9A84C] hover:bg-[#C9A84C]/10'
                  : 'border-[#0a0a0a]/25 text-[#0a0a0a] hover:bg-[#0a0a0a]/5'
              }`}
            >
              Download CV
            </MagneticButton>
            <MagneticButton
              href={personalInfo.github}
              external
              className={`px-7 py-3.5 font-sans text-sm font-semibold tracking-wide rounded-full flex items-center gap-2 border transition-colors duration-300 ${
                isDark
                  ? 'border-[#E8E4D9]/15 text-[#7A8099] hover:border-[#E8E4D9]/35 hover:text-[#E8E4D9]'
                  : 'border-[#0a0a0a]/20 text-[#333] hover:border-[#0a0a0a]/45 hover:text-[#0a0a0a]'
              }`}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </MagneticButton>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={item}
            className={`flex flex-wrap gap-8 mt-12 pt-10 border-t ${isDark ? 'border-[#C9A84C]/10' : 'border-[#0a0a0a]/10'}`}
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 + i * 0.1, ease }}
              >
                <div className="font-display text-3xl font-bold text-gradient-gold">{s.num}</div>
                <div className={`text-xs mt-1 tracking-wide ${isDark ? 'text-[#7A8099]' : 'text-[#333]/70'}`}>{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — Profile image */}
        <motion.div
          className="shrink-0"
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.6 }}
        >
          <motion.div
            className="relative w-64 h-64 md:w-96 md:h-96"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Orbiting dashed ring */}
            <motion.div
              className="absolute -inset-6 rounded-full border border-dashed border-[#C9A84C]/25"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            />
            {/* Spinning conic ring */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, #C9A84C, #E8C96A, transparent 30%, #C9A84C 60%, transparent 85%, #C9A84C)',
                padding: '2px',
                borderRadius: '9999px',
                animation: 'spin 8s linear infinite',
              }}
            />

            {/* Gold border ring */}
            <div
              className="absolute inset-0 rounded-full border border-[#C9A84C]/25"
              style={{ boxShadow: '0 0 60px rgba(201,168,76,0.18), inset 0 0 60px rgba(201,168,76,0.06)' }}
            />

            {/* Corner accent dots */}
            <motion.div
              className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#C9A84C]"
              style={{ boxShadow: '0 0 12px rgba(201,168,76,0.9)' }}
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <div className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full bg-[#C9A84C]/60" style={{ boxShadow: '0 0 8px rgba(201,168,76,0.6)' }} />

            {/* Image container */}
            <div className="absolute inset-3 rounded-full overflow-hidden bg-[#0D1526] border border-[#C9A84C]/20">
              <img
                src={PROFILE_IMAGE}
                alt="Jahangir Ali"
                className="w-full h-full object-cover object-top"
                onError={e => {
                  e.target.style.display = 'none'
                  e.target.parentNode.innerHTML = `
                    <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#0D1526,#111D33);">
                      <span style="font-family:'Playfair Display',serif;font-size:4rem;font-weight:700;background:linear-gradient(135deg,#C9A84C,#E8C96A);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">JA</span>
                    </div>
                  `
                }}
              />
            </div>

            {/* Floating status badge */}
            <motion.div
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-1.5 bg-[#0D1526]/90 backdrop-blur-md border border-[#C9A84C]/30 rounded-full text-xs font-mono text-[#C9A84C] whitespace-nowrap"
              style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.5)' }}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] animate-pulse" />
              Available for hire
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase ${isDark ? 'text-[#7A8099]/60' : 'text-[#777]'}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
      >
        <span>scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#C9A84C] to-transparent overflow-hidden">
          <motion.div
            className="w-full h-4 bg-[#C9A84C]"
            animate={{ y: [-16, 48] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  )
}
