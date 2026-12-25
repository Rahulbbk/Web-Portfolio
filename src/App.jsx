import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ToolsChallenge from './components/ToolsChallenge'
import Portfolio from './components/Portfolio'
import Services from './components/Services'
import WhyChooseMe from './components/WhyChooseMe'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-gray-950 text-gray-100">
      <Navbar />
      <main>
        <Hero />
        <ToolsChallenge />
        <Portfolio />
        <Services />
        <WhyChooseMe />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
