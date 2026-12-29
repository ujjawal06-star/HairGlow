import React from "react";
import { Link } from "react-router-dom";

function Navbar(props) {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark ftco_navbar bg-dark ftco-navbar-light"
      id="ftco-navbar"
    >
      <div className="container">
        <Link className="navbar-brand" to="/">
          <img
            src="/hairglow-icon.svg"
            alt="HairGlow logo"
            className="hg-brand-icon"
          />
          <span>HairGlow</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-toggle="collapse"
          data-target="#ftco-nav"
          aria-controls="ftco-nav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="oi oi-menu" /> Menu
        </button>
        <div className="collapse navbar-collapse" id="ftco-nav">
          <ul className="navbar-nav ml-auto align-items-lg-center">
            <li className={`nav-item ${props.home || ""}`}>
              <Link to="/" className="nav-link">
                Home
              </Link>
            </li>
            <li className={`nav-item ${props.serve || ""}`}>
              <Link to="/services" className="nav-link">
                Services
              </Link>
            </li>
            <li className={`nav-item ${props.gal || ""}`}>
              <Link to="/gallery" className="nav-link">
                Gallery
              </Link>
            </li>
            <li className={`nav-item ${props.about || ""}`}>
              <Link to="/about" className="nav-link">
                About
              </Link>
            </li>
            <li className={`nav-item ${props.blog || ""}`}>
              <Link to="/blog" className="nav-link">
                Blog
              </Link>
            </li>
            <li className={`nav-item ${props.cont || ""}`}>
              <Link to="/contact" className="nav-link">
                Contact
              </Link>
            </li>
            <li className="nav-item ml-lg-3 mt-2 mt-lg-0">
              <Link
                to="/contact#appointment-section"
                className="btn btn-primary hg-nav-cta"
              >
                Book Now
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
