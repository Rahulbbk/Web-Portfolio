import Hero from './components/Hero'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import WhyChooseMe from './components/WhyChooseMe'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Hero />
      <Services />
      <Portfolio />
      <WhyChooseMe />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
