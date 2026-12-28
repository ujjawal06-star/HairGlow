import React from 'react'
import Service from './Service'
function Menu() {
  return (
    <>
        <section className="services-section ftco-section">
        <div className="container">
          <div className="row justify-content-center pb-3">
            <div className="col-md-10 heading-section text-center ">
              <span className="subheading">Services</span>
              <h2 className="mb-4">Services Menu</h2>
              <p>
                At HairGlow, we offer expert beauty and grooming solutions tailored to your style and needs.
              </p>
            </div>
          </div>
          <div className="row no-gutters d-flex">
            <Service heading={"Haircut & Styling"} text={"From classic cuts to trendy styles — get the perfect look that suits your personality, crafted by our skilled stylists."} icon={"flaticon-male-hair-of-head-and-face-shapes"}/>
            <Service heading={"Beard"} text={"Sharp lines, smooth finish — let us shape and style your beard with precision and care."} icon={"flaticon-beard"}/>
            <Service heading={"Makeup"} text={"Whether it’s a party, wedding, or photoshoot — enhance your beauty with our professional makeup services using premium products."} icon={"flaticon-beauty-products"}/>
            <Service heading={"Body Treatment"} text={"Relax and rejuvenate with our soothing body therapies — designed to refresh your skin and calm your mind."} icon={"flaticon-healthy-lifestyle-logo"}/>
          </div>
        </div>
      </section>
    </>
  )
}

export default Menu