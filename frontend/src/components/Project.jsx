import React from "react";
import { Link } from "react-router-dom";

function Project(props) {
  return (
    <>
      <div className="col-md-6 col-lg-3 ">
        <div className="project">
          <img src={props.img} className="img-fluid" alt="Colorlib Template" />
          <div className="text">
            <span>{props.shead}</span>
            <h3>
              <Link to="project.html">{props.head}</Link>
            </h3>
          </div>
          <Link
            to={props.img}
            className="icon image-popup d-flex justify-content-center align-items-center"
          >
            <span className="icon-expand" />
          </Link>
        </div>
      </div>
    </>
  );
}

export default Project;
