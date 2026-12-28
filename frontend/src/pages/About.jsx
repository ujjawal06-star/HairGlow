import React from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Poster from "../components/Poster";
import Artist from "../components/Artist";
import Hair from "../components/Hair";
import Customer from "../components/Customer";
function About() {
  return (
    <>
      <Navbar about="active" />
      <Poster head="About us" />
      <section className="ftco-section ftco-no-pb ftco-no-pt">
        <div className="container">
          <div className="row">
            <div className="col-md-6 d-flex">
              <div
                className="p-md-5 img img-2 d-flex justify-content-center align-items-center"
                style={{ backgroundImage: "url(images/bg-2.jpg)" }}
              >
                <Link
                  to="https://vimeo.com/45830194"
                  className="icon popup-vimeo d-flex justify-content-center align-items-center"
                >
                  <span className="icon-play" />
                </Link>
              </div>
            </div>
            <div className="col-md-6 py-md-5 pb-5 wrap-about pb-md-5 ">
              <div className="heading-section mb-4 mt-md-5">
                <span className="subheading">About Us</span>
                <h2 className="mb-4">Welcome To HairGlow A Hair Salon</h2>
              </div>
              <div className="pb-md-5">
                <p>
                  But nothing the copy said could convince her and so it didn’t
                  take long until a few insidious Copy Writers ambushed her,
                  made her drunk with Longe and Parole and dragged her into
                  their agency, where they abused her for their.
                </p>
                <p>
                  Far far away, behind the word mountains, far from the
                  countries Vokalia and Consonantia, there live the blind texts.
                  Separated they live in Bookmarksgrove right at the coast of
                  the Semantics, a large language ocean.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Artist/>
      <Hair/>
      <Customer/>
      <Footer />
    </>
  );
}

export default About;
