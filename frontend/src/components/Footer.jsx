import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <>
      <footer className="ftco-footer ftco-section">
        <div className="container">
          <div className="row mb-5">
            <div className="col-md">
              <div className="ftco-footer-widget mb-4">
                <h2 className="ftco-heading-2 logo">HairGlow</h2>
                <p>
                  Where style meets confidence. At HairGlow, we transform your look with expert care, trendy styles, and a personal touch that makes you shine.
                </p>
                <ul className="ftco-footer-social list-unstyled float-md-left float-lft mt-5">
                  <li className="">
                    <Link to="#">
                      <span className="icon-twitter" />
                    </Link>
                  </li>
                  <li className="">
                    <Link to="#">
                      <span className="icon-facebook" />
                    </Link>
                  </li>
                  <li className="">
                    <Link to="#">
                      <span className="icon-instagram" />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md">
              <div className="ftco-footer-widget mb-4 ml-md-5">
                <h2 className="ftco-heading-2">Information</h2>
                <ul className="list-unstyled">
                  <li>
                    <Link to="#" className="py-2 d-block">
                      FAQs
                    </Link>
                  </li>
                  <li>
                    <Link to="#" className="py-2 d-block">
                      Privacy
                    </Link>
                  </li>
                  <li>
                    <Link to="#" className="py-2 d-block">
                      Terms Condition
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md">
              <div className="ftco-footer-widget mb-4">
                <h2 className="ftco-heading-2">Links</h2>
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
                      Work
                    </Link>
                  </li>
                  <li>
                    <Link to="/blog" className="py-2 d-block">
                      Blog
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
                <h2 className="ftco-heading-2">Have a Questions?</h2>
                <div className="block-23 mb-3">
                  <ul>
                    <li>
                      <span className="icon icon-map-marker" />
                      <span className="text">
                        203, Pink Street, Bapu Nagar, Jaipur, Rajasthan, India – 302015
                      </span>
                    </li>
                    <li>
                      <Link to="#">
                        <span className="icon icon-phone" />
                        <span className="text"> +91 98290 12345</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="#">
                        <span className="icon icon-envelope" />
                        <span className="text">info@haiglow.com</span>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          {/* <div className="row">
            <div className="col-md-12 text-center">
               <p>
               Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. 
                Copyright © All rights reserved | This template is made with{" "}
                <i className="icon-heart color-danger" aria-hidden="true" /> by{" "}
                <Link to="https://colorlib.com" target="_blank">
                  Colorlib
                </Link>
                Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. 
              </p> 
            </div>
          </div> */}
        </div>
      </footer>
    </>
  );
}

export default Footer;
