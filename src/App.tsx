import React, { Suspense, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { useStore } from './store/useStore'
import ThemeToggle from './components/ThemeToggle'

// Lazy Loading Sections
const Hero = React.lazy(() => import("./sections/Hero"))
const About = React.lazy(() => import("./sections/About"))
const Skills = React.lazy(() => import("./sections/Skills"))
const Projects = React.lazy(() => import("./sections/Projects"))
const Contact = React.lazy(() => import("./sections/Contact"))

function App() {
  const { theme } = useStore()
  
  useEffect(() => {
    // Basic body update for theme transition
    document.body.style.transition = 'background 0.3s ease-in-out'
  }, [])

  return (
    <div className={`app-wrapper ${theme}`}>
      <Helmet>
        <title>Sachin | Portfolio | Creative Developer</title>
        <meta name="description" content="Welcome to the 3D portfolio of Sachin, a creative full-stack developer building futuristic web experiences." />
      </Helmet>

      <ThemeToggle />

      <main className="relative">
        <Suspense fallback={
          <div className="h-screen flex items-center justify-center text-4xl animate-pulse">
            🚀 Loading...
          </div>
        }>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </Suspense>
      </main>

      <footer className="py-12 bg-social-bg border-t border-border text-center">
        <p className="text-secondary">© 2026 Sachin Portfolio. Built with React & Three.js</p>
      </footer>
    </div>
  )
}

export default App
