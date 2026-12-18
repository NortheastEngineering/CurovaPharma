import './index.css'
import Seo from './components/Seo'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Stats from './components/Stats'
import Products from './components/Products'
import KnowMore from './components/KnowMore'
import HowToJoin from './components/HowToJoin'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Seo />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stats />
        <Products />
        <KnowMore />
        <HowToJoin />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
