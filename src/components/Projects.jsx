import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects } from '../data/portfolioData'

const CATEGORIES = [
  { key: 'web',    label: 'Web Platforms & Websites' },
  { key: 'mobile', label: 'Mobile Apps' },
  { key: 'it',     label: 'IT & Engineering Projects' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
}

const CATEGORY_LABEL = { web: 'Web', mobile: 'Mobile', it: 'IT Project' }

function LinkChip({ href, label, darkMode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 border rounded-full transition-all duration-300 ${
        darkMode
          ? 'border-[#C9A84C]/25 text-[#C9A84C]/80 hover:border-[#C9A84C] hover:text-[#C9A84C] hover:bg-[#C9A84C]/8'
          : 'border-[#C9A84C]/30 text-[#555] hover:border-[#C9A84C] hover:text-[#8a6d2f] hover:bg-[#C9A84C]/8'
      }`}
    >
      {label}
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
      </svg>
    </a>
  )
}

/* ── Lightbox — click a photo to expand & browse the album ───────────────── */
function Lightbox({ images, index, title, darkMode, onClose, onNavigate }) {
  const [dir, setDir] = useState(0)

  const go = useCallback((d) => {
    setDir(d)
    onNavigate((index + d + images.length) % images.length)
  }, [index, images.length, onNavigate])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [go, onClose])

  const btn = `absolute top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border flex items-center justify-center backdrop-blur-md transition-all duration-300 hover:scale-110 ${
    darkMode ? 'bg-[#0D1526]/70 border-[#C9A84C]/40 text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#080E1C]' : 'bg-white/80 border-[#C9A84C]/50 text-[#8a6d2f] hover:bg-[#C9A84C] hover:text-white'
  }`

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#05080F]/90 backdrop-blur-md p-4 md:p-10"
      onClick={onClose}
    >
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-5">
        <div>
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#C9A84C]/70">{title}</p>
          <p className={`font-mono text-xs mt-1 ${darkMode ? 'text-[#7A8099]' : 'text-[#666]'}`}>{index + 1} / {images.length}</p>
        </div>
        <button
          onClick={onClose}
          className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300 hover:rotate-90 ${
            darkMode ? 'border-[#C9A84C]/40 text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#080E1C]' : 'border-[#C9A84C]/50 text-[#8a6d2f] hover:bg-[#C9A84C] hover:text-white'
          }`}
          aria-label="Close"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>

      {/* Prev / Next */}
      {images.length > 1 && (
        <>
          <button className={`${btn} left-4 md:left-8`} onClick={(e) => { e.stopPropagation(); go(-1) }} aria-label="Previous">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <button className={`${btn} right-4 md:right-8`} onClick={(e) => { e.stopPropagation(); go(1) }} aria-label="Next">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </>
      )}

      {/* Image — expands from card, draggable to pan */}
      <motion.div
        key={index}
        custom={dir}
        initial={{ opacity: 0, scale: 0.85, x: dir * 60 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-5xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <motion.img
          src={images[index]}
          alt={title}
          draggable={false}
          drag
          dragConstraints={{ left: -80, right: 80, top: -60, bottom: 60 }}
          dragElastic={0.15}
          className="w-full max-h-[78vh] object-contain rounded-xl border border-[#C9A84C]/25 shadow-2xl shadow-black/60 cursor-grab active:cursor-grabbing"
          style={{ boxShadow: '0 30px 80px rgba(0,0,0,0.7), 0 0 60px rgba(201,168,76,0.08)' }}
        />
        {/* filmstrip caption bar */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); setDir(i > index ? 1 : -1); onNavigate(i) }}
              className={`h-1 rounded-full transition-all duration-300 ${i === index ? 'w-8 bg-[#C9A84C]' : 'w-3 bg-[#C9A84C]/30 hover:bg-[#C9A84C]/60'}`}
              aria-label={`Photo ${i + 1}`}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ── Rolling photo album ─────────────────────────────────────────────────── */
function PhotoAlbum({ images, title, darkMode, onOpen }) {
  if (!images || images.length === 0) return null

  // Single photo — slow cinematic pan/zoom, expands on hover
  if (images.length === 1) {
    return (
      <button
        onClick={() => onOpen(0)}
        className="relative block h-52 w-full overflow-hidden border-b border-[#C9A84C]/10 cursor-zoom-in"
        aria-label={`Expand ${title} screenshot`}
      >
        <img
          src={images[0]}
          alt={title}
          loading="lazy"
          className="album-single w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1526]/85 via-transparent to-transparent" />
        <span className={`absolute bottom-4 right-4 z-10 font-mono text-[10px] px-2.5 py-1 rounded-full border backdrop-blur-md tracking-widest uppercase flex items-center gap-1.5 ${
          darkMode ? 'bg-[#080E1C]/60 border-[#C9A84C]/30 text-[#C9A84C]' : 'bg-white/70 border-[#C9A84C]/40 text-[#8a6d2f]'
        }`}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
          Expand
        </span>
      </button>
    )
  }

  // Multiple photos — endlessly rolling filmstrip that pauses & zooms on hover
  const strip = [...images, ...images] // duplicate for seamless loop
  return (
    <div className={`relative h-52 overflow-hidden border-b ${darkMode ? 'border-[#C9A84C]/10 bg-[#080E1C]' : 'border-[#C9A84C]/15 bg-[#f5f1e8]'}`}>
      {/* filmstrip sprocket holes */}
      <div
        className="absolute top-0 left-0 right-0 h-3 z-10 opacity-60"
        style={{ backgroundImage: 'radial-gradient(circle, rgba(201,168,76,0.5) 1.5px, transparent 1.5px)', backgroundSize: '18px 12px', backgroundPosition: 'center' }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-3 z-10 opacity-60"
        style={{ backgroundImage: 'radial-gradient(circle, rgba(201,168,76,0.5) 1.5px, transparent 1.5px)', backgroundSize: '18px 12px', backgroundPosition: 'center' }}
      />

      <div className="album-strip absolute top-3 bottom-3 left-0 flex gap-3 w-max group-hover:[animation-play-state:paused]">
        {strip.map((src, i) => (
          <button
            key={i}
            onClick={() => onOpen(i % images.length)}
            className="relative h-full w-72 shrink-0 rounded-lg overflow-hidden border border-[#C9A84C]/25 transition-all duration-500 group-hover:border-[#C9A84C]/60 group-hover:shadow-[0_0_25px_rgba(201,168,76,0.15)] cursor-zoom-in"
            aria-label={`Expand ${title} photo ${i % images.length + 1}`}
          >
            <img
              src={src}
              alt={`${title} — view ${i % images.length + 1}`}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {/* edge fades */}
      <div className={`absolute inset-y-0 left-0 w-10 z-[5] pointer-events-none ${darkMode ? 'bg-gradient-to-r from-[#0D1526] to-transparent' : 'bg-gradient-to-r from-[#f5f1e8] to-transparent'}`} />
      <div className={`absolute inset-y-0 right-0 w-10 z-[5] pointer-events-none ${darkMode ? 'bg-gradient-to-l from-[#0D1526] to-transparent' : 'bg-gradient-to-l from-[#f5f1e8] to-transparent'}`} />

      {/* photo count badge */}
      <span className={`absolute bottom-5 left-3 z-10 font-mono text-[10px] px-2.5 py-1 rounded-full border backdrop-blur-md tracking-widest uppercase ${
        darkMode ? 'bg-[#080E1C]/60 border-[#C9A84C]/30 text-[#C9A84C]' : 'bg-white/70 border-[#C9A84C]/40 text-[#8a6d2f]'
      }`}>
        {images.length} photo{images.length > 1 ? 's' : ''}
      </span>
    </div>
  )
}

/* ── Card ────────────────────────────────────────────────────────────────── */
function ProjectCard({ project, index, darkMode }) {
  const [lightbox, setLightbox] = useState(null) // index or null
  const hasImages = project.images && project.images.length > 0
  const openAt = (i) => setLightbox(i)

  return (
    <motion.article
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      className={`group relative flex flex-col rounded-2xl overflow-hidden border transition-all duration-500 hover:-translate-y-1.5 ${
        darkMode
          ? 'bg-[#0D1526]/80 border-[#C9A84C]/10 hover:border-[#C9A84C]/35'
          : 'bg-white border-[#C9A84C]/20 hover:border-[#C9A84C]/45 shadow-sm hover:shadow-xl hover:shadow-[#C9A84C]/10'
      }`}
      style={{ transitionDelay: `${index * 0.05}s` }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
      }}
    >
      {/* Cursor spotlight */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(500px circle at var(--mx, 50%) var(--my, 0%), rgba(201,168,76,0.12), transparent 45%)',
        }}
      />

      {hasImages ? (
        <div className="relative z-10">
          <PhotoAlbum images={project.images} title={project.title} darkMode={darkMode} onOpen={openAt} />
          <span className={`absolute top-5 left-3 z-20 font-mono text-[10px] px-2.5 py-1 rounded-full border backdrop-blur-md tracking-widest uppercase ${
            darkMode ? 'bg-[#080E1C]/60 border-[#C9A84C]/30 text-[#C9A84C]' : 'bg-white/70 border-[#C9A84C]/40 text-[#8a6d2f]'
          }`}>
            {CATEGORY_LABEL[project.category]}
          </span>
          {project.publication && (
            <span className={`absolute top-5 right-3 z-20 font-mono text-[10px] px-2.5 py-1 rounded-full border backdrop-blur-md tracking-widest uppercase ${
              darkMode ? 'bg-[#080E1C]/60 border-[#C9A84C]/30 text-[#C9A84C]' : 'bg-white/70 border-[#C9A84C]/40 text-[#8a6d2f]'
            }`}>
              Published
            </span>
          )}
        </div>
      ) : (
        <div className={`relative h-36 flex items-center justify-center border-b overflow-hidden ${darkMode ? 'border-[#C9A84C]/10 bg-gradient-to-br from-[#111D33] to-[#0D1526]' : 'border-[#C9A84C]/10 bg-gradient-to-br from-[#faf7f0] to-[#f0ede8]'}`}>
          <div className={`absolute inset-0 opacity-40 ${darkMode ? 'bg-[radial-gradient(circle_at_30%_20%,rgba(201,168,76,0.12),transparent_60%)]' : 'bg-[radial-gradient(circle_at_30%_20%,rgba(201,168,76,0.1),transparent_60%)]'}`} />
          <span className="text-5xl transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 relative z-10">{project.icon}</span>
          <span className={`absolute top-4 right-5 font-display text-4xl font-bold select-none ${darkMode ? 'text-[#C9A84C]/10' : 'text-[#C9A84C]/15'}`}>
            {project.num}
          </span>
          <span className={`absolute top-4 left-4 font-mono text-[10px] px-2.5 py-1 rounded-full border tracking-widest uppercase z-10 ${
            darkMode ? 'border-[#C9A84C]/25 text-[#C9A84C]/70 bg-[#080E1C]/50' : 'border-[#C9A84C]/35 text-[#8a6d2f] bg-white/70'
          }`}>
            {CATEGORY_LABEL[project.category]}
          </span>
          {project.publication && (
            <span className={`absolute bottom-4 left-4 font-mono text-[10px] px-2.5 py-1 rounded-full border tracking-widest uppercase z-10 ${
              darkMode ? 'border-[#C9A84C]/25 text-[#C9A84C]/70 bg-[#080E1C]/50' : 'border-[#C9A84C]/35 text-[#8a6d2f] bg-white/70'
            }`}>
              Published
            </span>
          )}
        </div>
      )}

      {/* Body */}
      <div className="flex flex-col flex-1 p-6 relative z-10">
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <h3 className={`font-display text-lg font-semibold leading-snug ${darkMode ? 'text-[#E8E4D9]' : 'text-[#1a1208]'}`}>
            {project.title}
          </h3>
          {!hasImages && (
            <span className={`font-mono text-[10px] px-2 py-0.5 rounded border shrink-0 mt-1 ${darkMode ? 'border-[#C9A84C]/15 text-[#C9A84C]/40' : 'border-[#C9A84C]/25 text-[#999]'}`}>
              #{project.num}
            </span>
          )}
        </div>
        <p className={`text-sm leading-relaxed mb-5 flex-1 ${darkMode ? 'text-[#7A8099]' : 'text-[#555]'}`}>
          {project.desc}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`font-mono text-[11px] px-2 py-0.5 border rounded tracking-wide ${
                darkMode
                  ? 'border-[#C9A84C]/15 text-[#C9A84C]/60 bg-[#C9A84C]/5'
                  : 'border-[#C9A84C]/20 text-[#777] bg-[#C9A84C]/3'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className={`flex flex-wrap items-center gap-2 pt-4 border-t ${darkMode ? 'border-[#C9A84C]/10' : 'border-[#C9A84C]/15'}`}>
          {project.private ? (
            <span className={`flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 border rounded-full ${
              darkMode ? 'border-[#C9A84C]/15 text-[#7A8099]/70' : 'border-[#C9A84C]/20 text-[#999]'
            }`} title="Source code is private">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              Private Repo
            </span>
          ) : project.github ? (
            <LinkChip href={project.github} label="GitHub" darkMode={darkMode} />
          ) : null}
          {project.live && <LinkChip href={project.live} label="Live Demo" darkMode={darkMode} />}
          {project.publication && <LinkChip href={project.publication} label="Publication" darkMode={darkMode} />}
          {(project.links || []).map((l) => (
            <LinkChip key={l.url} href={l.url} label={l.label} darkMode={darkMode} />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <Lightbox
            images={project.images}
            index={lightbox}
            title={project.title}
            darkMode={darkMode}
            onClose={() => setLightbox(null)}
            onNavigate={setLightbox}
          />
        )}
      </AnimatePresence>
    </motion.article>
  )
}

function CategorySection({ category, darkMode }) {
  const items = projects.filter((p) => p.category === category.key)
  if (!items.length) return null
  return (
    <div className="mb-14 last:mb-0">
      <div className="flex items-center gap-4 mb-7">
        <h3 className={`font-mono text-xs tracking-[0.25em] uppercase ${darkMode ? 'text-[#C9A84C]/60' : 'text-[#8a6d2f]'}`}>
          {category.label}
        </h3>
        <div className={`flex-1 h-px ${darkMode ? 'bg-gradient-to-r from-[#C9A84C]/30 to-transparent' : 'bg-gradient-to-r from-[#C9A84C]/40 to-transparent'}`} />
        <span className={`font-mono text-xs ${darkMode ? 'text-[#7A8099]/50' : 'text-[#999]'}`}>{items.length}</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {items.map((p, i) => (
          <ProjectCard key={p.num} project={p} index={i} darkMode={darkMode} />
        ))}
      </div>
    </div>
  )
}

export default function Projects({ darkMode = true }) {
  return (
    <section id="projects" className="relative z-10 py-28 px-8 md:px-16 max-w-7xl mx-auto scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mb-16"
      >
        <p className={`font-mono text-xs tracking-[0.3em] uppercase mb-3 ${darkMode ? 'text-[#C9A84C]/60' : 'text-[#C9A84C]/80'}`}>04 — Selected Work</p>
        <h2 className={`font-display text-4xl md:text-6xl font-bold ${darkMode ? 'text-[#E8E4D9]' : 'text-[#1a1208]'}`}>
          My <span className="text-[#C9A84C]">Projects</span>
        </h2>
        <div className="w-24 h-0.5 bg-gradient-to-r from-[#C9A84C] via-[#E8C96A] to-transparent mt-6 rounded-full" />
        <p className={`mt-5 max-w-xl text-sm leading-relaxed ${darkMode ? 'text-[#7A8099]' : 'text-[#555]'}`}>
          A selection of web platforms, mobile apps and engineering projects — from client work to personal builds. Hover the photo strips to pause the album.
        </p>
      </motion.div>

      {CATEGORIES.map((cat) => (
        <CategorySection key={cat.key} category={cat} darkMode={darkMode} />
      ))}
    </section>
  )
}
