import React from "react";
import { useNavigate } from "react-router-dom";

function Profile({ img, name, pos, specialty, experience, recommendedService }) {
  const navigate = useNavigate();

  const handleBookStylist = () => {
    const params = new URLSearchParams({ stylist: name });
    if (recommendedService) {
      params.set("service", recommendedService);
    }
    const appointmentEl = document.getElementById("appointment-section");
    if (appointmentEl) {
      navigate(`?${params.toString()}`, { replace: true });
      appointmentEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate(`/contact?${params.toString()}#appointment-section`);
    }
  };

  const firstName = name.split(" ")[0];

  return (
    <div className="col-sm-6 col-lg mb-4 d-flex">
      <div className="hg-stylist-card w-100">
        <div
          className="hg-stylist-img"
          style={{ backgroundImage: `url(${img})` }}
        />
        <div className="hg-stylist-body">
          <div>
            {experience && (
              <span className="hg-stylist-exp">{experience}</span>
            )}
            <h5 className="mb-1 text-dark font-weight-bold">{name}</h5>
            <p className="text-muted small mb-2">{pos}</p>
            {specialty && (
              <p className="small mb-3" style={{ color: "#5e574f" }}>
                {specialty}
              </p>
            )}
          </div>
          <button
            type="button"
            className="btn btn-sm btn-outline-primary btn-block"
            onClick={handleBookStylist}
          >
            Book with {firstName}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
