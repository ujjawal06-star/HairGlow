import React from "react";

function Custfeed({ img, name, role, quote }) {
  return (
    <div className="item mb-4">
      <div className="testimony-wrap pb-3">
        <div className="text">
          <p className="mb-3" style={{ fontStyle: "italic" }}>
            &ldquo;{quote}&rdquo;
          </p>
        </div>
        <div className="d-flex align-items-center">
          <div
            className="user-img"
            style={{ backgroundImage: `url(${img})` }}
          />
          <div className="pos ml-3">
            <p className="name mb-0">{name}</p>
            <span className="position">{role}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Custfeed;
