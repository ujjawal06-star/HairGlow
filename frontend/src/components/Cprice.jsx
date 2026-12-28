import React from "react";
import { Link } from "react-router-dom";

function Cprice(props) {
  return (
    <>
      <div className="col-md text-center d-flex align-items-stretch">
        <div
          className="services-wrap d-flex align-items-center img"
          style={{ backgroundImage: `url(${props.bgimage})` }}
        >
          <div className="text">
            <h3>{props.text}</h3>
            <p>
              <Link to="#" className="btn-custom">
                See pricing <span className="ion-ios-arrow-round-forward" />
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cprice;
