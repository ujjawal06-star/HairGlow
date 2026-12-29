import React from "react";
import Cprice from "./Cprice";
import { Link } from "react-router-dom";

function Hair() {
  return (
    <section className="ftco-section ftco-no-pt ftco-no-pb">
      <div className="container-fluid px-0">
        <div className="row no-gutters">
          <Cprice
            text="For Men"
            bgimage="images/formen.jpg"
            to="/services#pricing-section"
          />
          <div className="col-md-3 text-center d-flex align-items-stretch">
            <div className="text-about py-5 px-4">
              <h1 className="logo">
                <Link to="/about">
                  <span className="flaticon-scissors-in-a-hair-salon-badge" />
                  HairGlow
                </Link>
              </h1>
              <h2>Your Beauty, Our Passion</h2>
              <p>
                At HairGlow Jaipur, we do not just style hair — we make booking
                effortless. Explore looks, match with your stylist, and walk in
                right on schedule with zero waiting.
              </p>
              <p className="mt-3">
                <Link to="/about" className="btn btn-primary btn-outline-primary">
                  Our Story
                </Link>
              </p>
            </div>
          </div>
          <Cprice
            text="For Women"
            bgimage="images/forwomen.jpg"
            to="/services#pricing-section"
          />
        </div>
      </div>
    </section>
  );
}

export default Hair;
