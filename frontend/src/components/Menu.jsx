import React from "react";
import Service from "./Service";

function Menu() {
  return (
    <section className="services-section ftco-section bg-white" id="services-section">
      <div className="container">
        <div className="row justify-content-center pb-3">
          <div className="col-md-10 heading-section text-center">
            <span className="subheading">Services</span>
            <h2 className="mb-3">Services Menu</h2>
            <p className="mb-0">
              Click any service category to jump straight to booking with it
              pre-selected.
            </p>
          </div>
        </div>
        <div className="row d-flex">
          <Service
            heading="Haircut & Styling"
            bookingService="Haircut & Coloring"
            text="From classic cuts to trendy layers and color refreshes — crafted to match your face shape and routine."
            icon="flaticon-male-hair-of-head-and-face-shapes"
          />
          <Service
            heading="Beard & Grooming"
            bookingService="Haircut & Coloring"
            text="Sharp fades, smooth lines, and beard sculpting done with precision and calm salon care."
            icon="flaticon-beard"
          />
          <Service
            heading="Makeup"
            bookingService="Professional Makeup"
            text="Party, bridal, or photoshoot glam using long-wear skin-friendly products built for natural glow."
            icon="flaticon-beauty-products"
          />
          <Service
            heading="Body & Spa"
            bookingService="Body Treatment"
            text="Relax and rejuvenate with soothing scalp, foot, and body therapies that melt away stress."
            icon="flaticon-healthy-lifestyle-logo"
          />
        </div>
      </div>
    </section>
  );
}

export default Menu;
