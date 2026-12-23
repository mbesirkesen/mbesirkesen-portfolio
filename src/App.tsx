import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import CommandPalette from './components/ui/CommandPalette'
import AmbientBackdrop from './components/ui/AmbientBackdrop'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import Projects from './pages/Projects'
import Experience from './pages/Experience'
import Awards from './pages/Awards'
import Services from './pages/Services'
import NotFound from './pages/NotFound'
import './App.css'
import { LocaleProvider } from './i18n/LocaleContext'

function App() {
  const [pointer, setPointer] = useState({ x: 50, y: 20 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPointer({
        x: Math.round((e.clientX / window.innerWidth) * 100),
        y: Math.round((e.clientY / window.innerHeight) * 100),
      })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <LocaleProvider>
      <BrowserRouter>
        <div className="relative min-h-screen overflow-x-hidden text-slate-900 dark:text-white">
          <div className="pointer-events-none fixed inset-0 -z-10 bg-dot-grid opacity-70" />
          <div
            className="pointer-events-none fixed inset-0 -z-10 pointer-spotlight transition-opacity duration-300"
            style={
              {
                '--px': `${pointer.x}%`,
                '--py': `${pointer.y}%`,
              } as React.CSSProperties
            }
          />
          <AmbientBackdrop />
          <Header />
          <CommandPalette />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="/services" element={<Services />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/awards" element={<Awards />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </LocaleProvider>
  )
}

export default App
