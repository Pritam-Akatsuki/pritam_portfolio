import { lazy, Suspense } from 'react'
import './index.css'
import { MotionConfig } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import SmoothScroll from './components/layout/SmoothScroll'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

// Below-the-fold sections are code-split so the initial bundle only has to
// parse/execute what's needed to paint the hero; these chunks fetch in parallel
// right after, well before the user scrolls to them.
const About = lazy(() => import('./components/About'))
const Skills = lazy(() => import('./components/Skills'))
const Experience = lazy(() => import('./components/Experience'))
const Projects = lazy(() => import('./components/Projects'))
const Contact = lazy(() => import('./components/Contact'))
const Footer = lazy(() => import('./components/Footer'))

function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <SmoothScroll />
        <Cursor />
        <Navbar />
        <Hero />
        <Suspense fallback={null}>
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
          <Footer />
        </Suspense>
      </MotionConfig>
    </ThemeProvider>
  )
}

export default App
