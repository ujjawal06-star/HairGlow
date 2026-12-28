import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
// import Cprice from '../components/Cprice'
// import Service from '../components/Service'
// import Input from '../components/Input'
// import Project from '../components/Project'
// import Prices from '../components/Prices'
import { Link } from 'react-router-dom'
import Artist from '../components/Artist'
import Appoint from '../components/Appoint'
import Price from '../components/Price'
import Hair from '../components/Hair'
import Menu from '../components/Menu'
import Projects from '../components/Projects'
import Customer from '../components/Customer'
function Index() {
  return (
    <>
      <Navbar home="active"/>
      <section
        className="hero-wrap js-fullheight"
        style={{ backgroundImage: "url(images/bg-2.jpg)" }}
        data-stellar-background-ratio="0.5"
      >
        <div className="overlay" />
        <div className="container">
          <div className="row no-gutters slider-text js-fullheight justify-content-center align-items-center">
            <div className="col-lg-12 d-flex align-items-center">
              <div className="text text-center">
                <span className="subheading">Welcome to HairGlow</span>
                <h1 className="m-2">We are professional care for your hair</h1>
                <p>
                  <Link
                    to="/contact"
                    className="btn btn-primary btn-outline-primary px-4 py-2"
                  >
                    Book now
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Hair/>
      <Menu/>
      <Appoint/>
      <Artist/>
      <Projects/>
      <Price/>
      <Customer/>
      <Footer/>
    </>
  )
}

export default Index