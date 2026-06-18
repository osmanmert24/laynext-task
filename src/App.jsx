import { useState } from 'react'
import Navbar from '../pages/Header'
import HeroSection from '../pages/HeroSection'
import FeaturesSection from '../pages/FeaturesSection'
import HowItWorksSection from '../pages/HowItWorksSection'
import Section3 from '../pages/Section3'
import Section4 from '../pages/Section4'
import Footer from '../pages/Footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="">
      <Navbar />
      <main>
      <HeroSection />
      <FeaturesSection />
      <hr></hr>
      <HowItWorksSection/>
      <hr></hr>
      <Section3/>
      <hr></hr>
      <Section4/>
      <hr></hr>
      <Footer/>
      </main>
    </div>
      
  )
}

export default App
