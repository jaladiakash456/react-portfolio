import React, { Suspense, lazy } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

const Projects = lazy(() => import('./components/Projects'))

export default function App() {
  return (
    <div className="font-sans text-gray-900">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Suspense fallback={<div className="text-center py-10">Loading projects...</div>}>
        <Projects />
      </Suspense>
      <Contact />
      <Footer />
    </div>
  )
}