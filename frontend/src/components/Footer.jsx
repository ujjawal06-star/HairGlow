import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="ftco-footer ftco-section">
      <div className="container">
        <div className="row mb-5">
          <div className="col-md">
            <div className="ftco-footer-widget mb-4">
              <h2 className="ftco-heading-2 logo d-flex align-items-center" style={{ gap: "10px" }}>
                <img
                  src="/hairglow-icon.svg"
                  alt="HairGlow icon"
                  className="hg-brand-icon"
                />
                <span>HairGlow</span>
              </h2>
              <p>
                Style-first salon booking in Jaipur. Discover your look, match
                with your stylist, and book live open slots with instant
                confirmation.
              </p>
            </div>
          </div>
          <div className="col-md">
            <div className="ftco-footer-widget mb-4 ml-md-5">
              <h2 className="ftco-heading-2">Quick Actions</h2>
              <ul className="list-unstyled">
                <li>
                  <Link to="/#glow-quiz" className="py-2 d-block">
                    Glow Match Quiz
                  </Link>
                </li>
                <li>
                  <Link to="/contact#appointment-section" className="py-2 d-block">
                    Book Live Slot
                  </Link>
                </li>
                <li>
                  <Link to="/services#pricing-section" className="py-2 d-block">
                    View Pricing
                  </Link>
                </li>
                <li>
                  <Link to="/admin" className="py-2 d-block">
                    Staff Portal
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-md">
            <div className="ftco-footer-widget mb-4">
              <h2 className="ftco-heading-2">Explore</h2>
              <ul className="list-unstyled">
                <li>
                  <Link to="/" className="py-2 d-block">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="py-2 d-block">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="py-2 d-block">
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="py-2 d-block">
                    Lookbook
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="py-2 d-block">
                    Style Guide
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="py-2 d-block">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-md">
            <div className="ftco-footer-widget mb-4">
              <h2 className="ftco-heading-2">Visit HairGlow</h2>
              <div className="block-23 mb-3">
                <ul>
                  <li>
                    <span className="icon icon-map-marker" />
                    <span className="text">
                      203, Pink Street, Bapu Nagar, Jaipur, Rajasthan, India –
                      302015
                    </span>
                  </li>
                  <li>
                    <a href="tel:+919829012345">
                      <span className="icon icon-phone" />
                      <span className="text">+91 98290 12345</span>
                    </a>
                  </li>
                  <li>
                    <a href="mailto:info@hairglow.com">
                      <span className="icon icon-envelope" />
                      <span className="text">info@hairglow.com</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
