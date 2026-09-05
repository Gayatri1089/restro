import React from 'react'
import NavBar from './components/NavBar'
import HeroSection from './sections/HeroSection'
import About from './sections/About'
import Stats from './sections/Stats'
import Dishes from './sections/Dishes'
import Features from './sections/Features'
import BookingProcess from './sections/BookingProcess'
import Timing from './sections/Timing'
import Testimonial from './sections/Testimonial'
import FAQs from './sections/FAQs'
import CallToAction from './sections/CallToAction'
import Footer from './components/Footer'
import LenisScroll from './components/LenisScroll'

const App = () => {
  return (
    <>
      <LenisScroll />
      <NavBar />
      <HeroSection />
      <About />
      <Stats />
      <Dishes />
      <Features />
      <BookingProcess />
      <Timing />
      <Testimonial />
      <FAQs />
      <CallToAction />
      <Footer />
    </>

  )
}

export default App