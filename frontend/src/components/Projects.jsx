import React from "react";
import Project from "./Project";
import { GALLERY_LOOKS } from "../data/salonData";

function Projects() {
  return (
    <section className="ftco-section ftco-no-pb" id="gallery-section">
      <div className="container">
        <div className="row no-gutters justify-content-center mb-5 pb-2">
          <div className="col-md-7 text-center heading-section">
            <span className="subheading">Lookbook</span>
            <h2 className="mb-3">See a Look? Book It Directly</h2>
            <p className="mb-0">
              Hover any transformation crafted at HairGlow Jaipur and click{" "}
              <strong>Book This Look</strong> to pre-select the matching service
              and stylist.
            </p>
          </div>
        </div>
      </div>
      <div className="container-fluid px-0">
        <div className="row no-gutters">
          {GALLERY_LOOKS.map((look) => (
            <Project
              key={look.img}
              img={look.img}
              shead={look.category}
              head={look.title}
              service={look.service}
              stylist={look.stylist}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
