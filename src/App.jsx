import { useState, useEffect } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Education } from './components/Education'
import { Projects } from './components/Projects'
import { Contacts } from './components/Contacts'
import { Loader } from './components/Loader'
import Lenis from 'lenis'

function App() {
  const [loading, setLoading] = useState(true)

// for the loading screen
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  // for smooth scrolling
  useEffect(() => {
  const lenis = new Lenis()
  const raf = (time) => {
    lenis.raf(time)
    requestAnimationFrame(raf)
  }
  requestAnimationFrame(raf)
  return () => lenis.destroy()
}, [])

  return (
    <>
      {loading && <Loader />}
      {!loading && (
        <>
          <Navbar />
          <Hero />
          <About />
          <Education />
          <Projects />
          <Contacts />
        </>
      )}
    </>
  )
}

export default App