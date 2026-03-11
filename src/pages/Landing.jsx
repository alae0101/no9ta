import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import About from '../components/About'
import Highlight from '../components/Highlight'
import Pricing from '../components/Pricing'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

const Landing = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Highlight />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default Landing
