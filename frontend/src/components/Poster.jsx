import React from "react";
import { Link } from "react-router-dom";

function Poster(props) {
  return (
    <>
      <section
        className="hero-wrap hero-wrap-2"
        style={{ backgroundImage: 'url("/images/hero-luxury.jpg")' }}
        data-stellar-background-ratio="0.5"
      >
        <div className="overlay" />
        <div className="container">
          <div className="row no-gutters slider-text js-fullheight align-items-end justify-content-center">
            <div className="col-md-9  pb-5 text-center">
              <h2 className="mb-0 bread">{props.head}</h2>
              <p className="breadcrumbs">
                <span className="mr-2">
                  <Link to="/">
                    Home <i className="ion-ios-arrow-round-forward" />
                  </Link>
                </span>{" "}
                <span>
                  {props.head} <i className="ion-ios-arrow-round-forward" />
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Poster;
