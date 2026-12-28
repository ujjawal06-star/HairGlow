import React from "react";
import { Link } from "react-router-dom";
function Profile(props) {
  return (
    <>
      <div className="item ml-5 mr-4">
        <Link to="#" className="team text-center">
          <div
            className="img"
            style={{ backgroundImage: `url(${props.img})` }}
          />
          <h2>{props.name}</h2>
          <span className="position">{props.pos}</span>
        </Link>
      </div>
    </>
  );
}

export default Profile;
