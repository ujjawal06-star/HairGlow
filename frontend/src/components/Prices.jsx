import React from "react";
import { Link, useLocation } from "react-router-dom";

function Prices({ props, onSelectService }) {
  const location = useLocation();
  const serviceName = props.h || "";

  const handleBookClick = (e) => {
    if (onSelectService) {
      e.preventDefault();
      onSelectService(serviceName);
    }
  };

  const targetUrl = `${location.pathname === "/services" ? "/services" : "/contact"}?service=${encodeURIComponent(
    serviceName
  )}#appointment-section`;

  return (
    <div className="col-md-3 d-flex">
      <div className="pricing-entry pb-5 text-center w-100 d-flex flex-column justify-content-between">
        <div>
          <h3 className="mb-4">{props.h}</h3>
          <p>
            <span className="price">{props.price}</span>{" "}
            <span className="per">/ session</span>
          </p>
          <ul>
            {props.l1 && <li>{props.l1}</li>}
            {props.l2 && <li>{props.l2}</li>}
            {props.l3 && <li>{props.l3}</li>}
            {props.l4 && <li>{props.l4}</li>}
            {props.l5 && <li>{props.l5}</li>}
          </ul>
        </div>
        <p className="button text-center mb-0">
          <Link
            to={targetUrl}
            onClick={handleBookClick}
            className="btn btn-primary px-4 py-3"
          >
            Book Now
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Prices;
