import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Portfolio from './components/Portfolio'
import Materials from './components/Materials'
import Quote from './components/Quote'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Materials />
        <Quote />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
