import React from "react";
import Custfeed from "./Custfeed";
import { TESTIMONIALS } from "../data/salonData";

function Customer() {
  return (
    <section className="testimony-section bg-white">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5 d-flex">
            <div
              className="testimony-img"
              style={{ backgroundImage: "url(images/testimony-img.jpg)" }}
            />
          </div>
          <div className="col-md-6 col-lg-7 py-5 pl-md-5">
            <div className="py-md-4">
              <div className="heading-section mb-4">
                <span className="subheading">Testimonials</span>
                <h2 className="mb-0">Happy HairGlow Clients</h2>
              </div>
              <div className="carousel-testimony">
                {TESTIMONIALS.map((item) => (
                  <Custfeed
                    key={item.name}
                    img={item.img}
                    name={item.name}
                    role={item.role}
                    quote={item.quote}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Customer;
