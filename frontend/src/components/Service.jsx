import React from "react";

function Service(props) {
  return (
    <>
      <div className="col-md-6 col-lg-3 d-flex align-self-stretch ">
        <div className="media block-6 services d-block text-center">
          <div className="icon">
            <span className={props.icon} />
          </div>
          <div className="media-body">
            <h3 className="heading mb-3">{props.heading}</h3>
            <p>{props.text}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Service;
