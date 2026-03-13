import React from 'react'
import Hero from './sections/Hero'
import ShowCase from './sections/ShowCase'
import Navbar from './components/Navbar'
import LogoSection from './sections/LogoSection'
import FetueCard from './sections/FetueCard'
import Experience from './sections/Experience'
import TechIcon from './sections/TechIcon'
import Testimonials from './sections/Testimonials'
import Contant from './sections/Contant'
import ContactOg from './sections/ContactOg'
import Foter from './sections/Foter'


const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <ShowCase />
      <LogoSection />
      <FetueCard />
      <Experience />
      <TechIcon />
      <Testimonials />
      <ContactOg />
      <Foter />
    </div>
  )
}

export default App