import Nav from './components/Nav'
import Hero from './components/Hero'
import Journey from './components/Journey'
import Work from './components/Work'
import Skills from './components/Skills'
import Background from './components/Background'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <div className="wrap">
        <Hero />
        <Journey />
        <Work />
        <Skills />
        <Background />
        <Contact />
      </div>
      <Footer />
    </>
  )
}
