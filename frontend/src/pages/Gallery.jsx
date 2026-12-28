import React from 'react'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import Poster from '../components/Poster'
import Projects from '../components/Projects'
function Gallery() {
  return (
    <>
      <Navbar gal="active"/>
      <Poster head="gallery"/>
      <Projects/>
      <Footer/>
    </>
  )
}

export default Gallery