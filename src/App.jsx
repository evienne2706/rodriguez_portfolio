import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Education } from './components/Education'
import { Projects } from './components/Projects'
import { Contacts } from './components/Contacts'

function App() {

  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Projects />
      <Contacts />
    </div>
  )
}

export default App
