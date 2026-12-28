import React from 'react'
import Custfeed from './Custfeed'

function Customer() {
  return (
    <>
        <section className="testimony-section bg-light">
        <div className="container">
          <div className="row  justify-content-center">
            <div className="col-md-6 col-lg-5 d-flex">
              <div
                className="testimony-img"
                style={{ backgroundImage: "url(images/testimony-img.jpg)" }}
              />
            </div>
            <div className="col-md-6 col-lg-7 py-5 pl-md-5">
              <div className="py-md-5">
                <div className="heading-section ">
                  <span className="subheading">Testimony</span>
                  <h2 className="mb-0">Happy Customer</h2>
                </div>
                <div className="carousel-testimony">
                  <Custfeed img="images/stylist-1.jpg" name="Sakshi Jain"/>
                  <Custfeed img="images/stylist-2.jpg" name="Anjali Mehta"/>
                  <Custfeed img="images/stylist-5.jpg" name="Rohit Mehra"/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Customer