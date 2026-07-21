import Header from './components/Header.js'
import Hero from './components/Hero.js'
import About from './components/About.js'
import Experience from './components/Experience.js'
import Skills from './components/Skills.js'
import Certifications from './components/Certifications.js'
import Education from './components/Education.js'
import Recommendations from './components/Recommendations.js'
import Contact from './components/Contact.js'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Certifications />
        <Education />
        <Recommendations />
      </main>
      <Contact />
    </>
  )
}

export default App
