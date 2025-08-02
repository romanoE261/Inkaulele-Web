import React from 'react'
import Navbar from './navbar/navbar'
import Hero from './hero/hero' 
import About from './about/about'
import Gallery from './gallery/gallery'
import Services from './services/services'
import Contact from './contact/contact'




const page = () => {
  return (
    <div>
      <Navbar />
      <section id ="home">
      <Hero/>
      </section>
      <section id ="about">
      <About/>
      </section>
      <section id ="services">
      <Services/>
      </section>
      <section id ="gallery">
      <Gallery/>
      </section>
      <section id ="contact">
      <Contact/>
      </section>
    </div>
  )
}

export default page