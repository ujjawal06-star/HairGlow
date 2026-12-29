import React from "react";
import { useNavigate } from "react-router-dom";

function Service({ heading, text, icon, bookingService }) {
  const navigate = useNavigate();

  const handleClick = () => {
    const target = bookingService || heading;
    const params = new URLSearchParams({ service: target });
    const appointmentEl = document.getElementById("appointment-section");
    if (appointmentEl) {
      navigate(`?${params.toString()}`, { replace: true });
      appointmentEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate(`/contact?${params.toString()}#appointment-section`);
    }
  };

  return (
    <div className="col-md-6 col-lg-3 d-flex align-self-stretch">
      <div
        className="media block-6 services d-block text-center w-100"
        role="button"
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleClick();
          }
        }}
      >
        <div className="icon">
          <span className={icon} />
        </div>
        <div className="media-body">
          <h3 className="heading mb-3">{heading}</h3>
          <p>{text}</p>
          <span
            className="small font-weight-bold"
            style={{ color: "#a07643" }}
          >
            Select &amp; Book →
          </span>
        </div>
      </div>
    </div>
  );
}

export default Service;
