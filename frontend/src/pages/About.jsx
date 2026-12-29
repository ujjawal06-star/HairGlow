import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Poster from "../components/Poster";
import Artist from "../components/Artist";
import Hair from "../components/Hair";
import Customer from "../components/Customer";
import { Link } from "react-router-dom";

function About() {
  return (
    <>
      <Navbar about="active" />
      <Poster head="About Us" />
      <section className="ftco-section ftco-no-pb ftco-no-pt bg-white">
        <div className="container">
          <div className="row">
            <div className="col-md-6 d-flex">
              <div
                className="p-md-5 img img-2 d-flex justify-content-center align-items-center w-100"
                style={{
                  backgroundImage: "url(/images/hero-luxury.jpg)",
                  minHeight: "380px",
                }}
              />
            </div>
            <div className="col-md-6 py-md-5 pb-5 wrap-about">
              <div className="heading-section mb-4 mt-md-4">
                <span className="subheading">Our Story</span>
                <h2 className="mb-3">Beauty Care Built Around Your Time</h2>
              </div>
              <div className="pb-md-3">
                <p>
                  HairGlow began in Jaipur with one simple frustration: booking
                  a good salon visit took too many phone calls, unclear pricing,
                  and long waits in the lobby.
                </p>
                <p>
                  We combined skilled stylists and skin-safe products with a{" "}
                  <strong>style-first smart booking flow</strong> — discover the
                  look you want, match with the right specialist, see live open
                  slots, and manage your booking anytime with your reference
                  code.
                </p>
                <Link
                  to="/contact#appointment-section"
                  className="btn btn-primary px-4 py-3 mt-2"
                >
                  Book Your Visit
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Artist />
      <Hair />
      <Customer />
      <Footer />
    </>
  );
}

export default About;
