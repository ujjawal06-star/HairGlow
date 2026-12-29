import React from "react";
import { useNavigate } from "react-router-dom";

function Project({ img, shead, head, service, stylist }) {
  const navigate = useNavigate();

  const handleBookLook = () => {
    const params = new URLSearchParams();
    if (service) params.set("service", service);
    if (stylist) params.set("stylist", stylist);

    const appointmentEl = document.getElementById("appointment-section");
    if (appointmentEl) {
      navigate(`?${params.toString()}`, { replace: true });
      appointmentEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate(`/contact?${params.toString()}#appointment-section`);
    }
  };

  return (
    <div className="col-md-6 col-lg-3">
      <div className="project">
        <img src={img} className="img-fluid" alt={`${head} by HairGlow`} />
        <div className="text">
          <span>{shead}</span>
          <h3>{head}</h3>
          <button
            type="button"
            onClick={handleBookLook}
            className="btn btn-primary hg-book-look-btn"
          >
            Book This Look
          </button>
        </div>
      </div>
    </div>
  );
}

export default Project;
