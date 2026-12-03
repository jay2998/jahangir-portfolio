import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const name = 'JAHANGIR ALI'.split('')
const ease = [0.22, 1, 0.36, 1]

export default function LoadingScreen() {
  const [phase, setPhase] = useState(() => {
    // Only play the intro once per browser session
    try {
      if (sessionStorage.getItem('ja-intro-seen')) return 'done'
      sessionStorage.setItem('ja-intro-seen', '1')
    } catch { /* sessionStorage unavailable */ }
    return 'intro'
  })

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('exit'), 2400)
    const t2 = setTimeout(() => setPhase('done'), 3000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  if (phase === 'done') return null

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#080E1C]"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Ambient glow */}
          <motion.div
            className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 65%)', filter: 'blur(60px)' }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Monogram */}
          <motion.div
            className="relative flex items-center justify-center mb-10"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease }}
          >
            <motion.div
              className="absolute w-28 h-28 rounded-full border border-[#C9A84C]/25"
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute w-24 h-24 rounded-full border border-dashed border-[#C9A84C]/15"
              animate={{ rotate: -360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="w-20 h-20 rounded-full border border-[#C9A84C]/50 flex items-center justify-center bg-[#0D1526]"
              style={{ boxShadow: '0 0 50px rgba(201,168,76,0.15), inset 0 0 30px rgba(201,168,76,0.05)' }}
            >
              <span
                className="font-display text-3xl font-bold"
                style={{
                  background: 'linear-gradient(135deg, #C9A84C, #E8C96A)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                JA
              </span>
            </motion.div>
          </motion.div>

          {/* Name — letters stagger in */}
          <div className="flex overflow-hidden mb-2">
            {name.map((ch, i) => (
              <motion.span
                key={i}
                className={`font-display text-3xl md:text-5xl font-bold tracking-[0.15em] ${
                  ch === ' ' ? 'w-6' : 'text-[#E8E4D9]'
                }`}
                initial={{ y: '110%', opacity: 0 }}
                animate={phase === 'exit' ? { y: '-110%', opacity: 0 } : { y: 0, opacity: 1 }}
                transition={{
                  duration: 0.7,
                  delay: phase === 'exit' ? 0 : 0.3 + i * 0.045,
                  ease,
                }}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </motion.span>
            ))}
          </div>

          {/* Role line */}
          <motion.p
            className="font-mono text-[11px] md:text-xs text-[#C9A84C]/70 tracking-[0.4em] uppercase mb-10"
            initial={{ opacity: 0, letterSpacing: '0.6em' }}
            animate={phase === 'exit' ? { opacity: 0 } : { opacity: 1, letterSpacing: '0.4em' }}
            transition={{ duration: 0.8, delay: phase === 'exit' ? 0 : 1.1 }}
          >
            Full Stack Developer · Network Engineer
          </motion.p>

          {/* Gold progress line */}
          <motion.div
            className="w-56 h-px bg-[#C9A84C]/15 rounded-full overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === 'exit' ? 0 : 1 }}
            transition={{ delay: 0.9 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-[#C9A84C] to-[#E8C96A]"
              initial={{ x: '-100%' }}
              animate={phase === 'exit' ? { x: '100%' } : { x: '0%' }}
              transition={{ duration: phase === 'exit' ? 0.5 : 1.6, ease: 'easeInOut', delay: phase === 'exit' ? 0 : 0.4 }}
            />
          </motion.div>

          {/* Curtain edge */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#080E1C] to-transparent"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === 'exit' ? 0 : 1 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
