import React from "react";
import { Link } from "react-router-dom";
import Profile from "./Profile";

function Artist() {
  return (
    <>
      <section className="ftco-section ftco-team">
        <div className="container-fluid px-md-5">
          <div className="row justify-content-center pb-3">
            <div className="col-md-10 heading-section text-center">
              <span className="subheading">Artistic Director</span>
              <h2 className="mb-4">Makeup Artist</h2>
              <p>
                Enhance your natural beauty with our expert makeup artists in Jaipur. Whether it's bridal, party, or everyday glam, we create flawless looks tailored just for you.
              </p>
            </div>
          </div>
          <div className="row">
            <div className="col-md-12">
              <div className="carousel-team row">
                <Profile img="images/stylist-1.jpg" name="Priya Sharma" pos="Hair Stylist"/>
                <Profile img="images/stylist-2.jpg" name="Anjali Verma" pos="Nail Master"/>
                <Profile img="images/stylist-3.jpg" name="Ritika Saini" pos="Director"/>
                <Profile img="images/stylist-4.jpg" name="Meena Rathore" pos="Hair Stylist"/>
                <Profile img="images/stylist-5.jpg" name="Ravi Yadav" pos="Barber"/>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Artist;
