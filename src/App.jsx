import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import CaseStudies from './components/CaseStudies'
import Education from './components/Education'
import Contact from './components/Contact'
import ScrollToTop from './components/ScrollToTop'
import ScrollProgress from './components/ScrollProgress'
import SectionDots from './components/SectionDots'
import LoadingScreen from './components/LoadingScreen'
import CursorGlow from './components/CursorGlow'

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('ja-theme')
    return saved ? saved === 'dark' : true
  })

  useEffect(() => {
    document.body.classList.toggle('light-scrollbar', !darkMode)
    localStorage.setItem('ja-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  const bg   = darkMode ? 'bg-[#080E1C] text-[#E8E4D9]' : 'bg-white text-[#0a0a0a]'
  const foot = darkMode ? 'border-[#C9A84C]/15 text-[#7A8099]' : 'border-[#C9A84C]/30 text-[#333]'

  return (
    <>
      <ScrollProgress />
      <LoadingScreen />
      <CursorGlow />
      <div className={`min-h-screen overflow-x-hidden transition-colors duration-500 ${bg}`}>
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <Hero darkMode={darkMode} />
        <About darkMode={darkMode} />
        <Skills darkMode={darkMode} />
        <Experience darkMode={darkMode} />
        <Projects darkMode={darkMode} />
        <CaseStudies darkMode={darkMode} />
        <Education darkMode={darkMode} />
        <Contact darkMode={darkMode} />
        <footer className={`text-center py-8 border-t font-mono text-xs relative z-10 ${foot}`}>
          © 2026 <span className="text-[#C9A84C]">Jahangir Ali</span> · Full Stack Developer & Network Administrator · Lahore, Pakistan
        </footer>
        <ScrollToTop darkMode={darkMode} />
        <SectionDots darkMode={darkMode} />
      </div>
    </>
  )
}

export default App