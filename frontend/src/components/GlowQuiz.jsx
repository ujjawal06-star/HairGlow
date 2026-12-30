import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { QUIZ_RECOMMENDATIONS } from "../data/salonData";

const GOALS = [
  { id: "hair", label: "Fresh Haircut & Color" },
  { id: "beard", label: "Fade & Beard Sculpt" },
  { id: "makeup", label: "Event / Bridal Makeup" },
  { id: "nails", label: "Manicure & Pedicure" },
  { id: "relax", label: "Spa & Stress Relief" },
];

const OCCASIONS = [
  { id: "everyday", label: "Everyday Refresh" },
  { id: "party", label: "Party / Dinner" },
  { id: "wedding", label: "Wedding / Festive" },
  { id: "shoot", label: "Photoshoot" },
];

const PRIORITIES = [
  { id: "speed", label: "Quick & Crisp" },
  { id: "luxury", label: "Full Pampering" },
  { id: "value", label: "Best Value" },
];

function GlowQuiz() {
  const navigate = useNavigate();
  const [goal, setGoal] = useState("hair");
  const [occasion, setOccasion] = useState("everyday");
  const [priority, setPriority] = useState("luxury");

  const match = QUIZ_RECOMMENDATIONS[goal] || QUIZ_RECOMMENDATIONS.hair;

  const occasionLabel =
    OCCASIONS.find((o) => o.id === occasion)?.label || "Everyday Refresh";
  const priorityLabel =
    PRIORITIES.find((p) => p.id === priority)?.label || "Full Pampering";

  const handleBookMatch = () => {
    const params = new URLSearchParams({
      service: match.service,
      stylist: match.stylist,
    });
    const appointmentEl = document.getElementById("appointment-section");
    if (appointmentEl) {
      navigate(`?${params.toString()}`, { replace: true });
      appointmentEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate(`/contact?${params.toString()}#appointment-section`);
    }
  };

  return (
    <section className="hg-quiz-section" id="glow-quiz">
      <div className="container">
        <div className="row justify-content-center pb-4">
          <div className="col-lg-8 text-center heading-section">
            <span className="subheading">HairGlow USP</span>
            <h2 className="mb-3">30-Second Glow Match</h2>
            <p className="mb-0">
              Not sure what to book? Pick your goal, occasion, and vibe — we
              match you with the right service and stylist and pre-fill your
              booking in one click.
            </p>
          </div>
        </div>

        <div className="hg-quiz-card">
          <div className="row align-items-stretch">
            <div className="col-lg-7 mb-4 mb-lg-0">
              <div className="hg-quiz-group">
                <p className="hg-quiz-label">1. What do you want to upgrade?</p>
                <div className="hg-chip-row">
                  {GOALS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`hg-chip ${goal === item.id ? "active" : ""}`}
                      onClick={() => setGoal(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="hg-quiz-group">
                <p className="hg-quiz-label">2. What is the occasion?</p>
                <div className="hg-chip-row">
                  {OCCASIONS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`hg-chip ${
                        occasion === item.id ? "active" : ""
                      }`}
                      onClick={() => setOccasion(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="hg-quiz-group mb-0">
                <p className="hg-quiz-label">3. Your priority today?</p>
                <div className="hg-chip-row">
                  {PRIORITIES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`hg-chip ${
                        priority === item.id ? "active" : ""
                      }`}
                      onClick={() => setPriority(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-lg-5 d-flex">
              <div className="hg-quiz-result w-100 d-flex flex-column justify-content-between">
                <div>
                  <span className="hg-result-badge">Your Best Match</span>
                  <h3 className="hg-result-title">{match.service}</h3>
                  <p className="hg-result-meta">
                    Matched with <strong>{match.stylist}</strong> ·{" "}
                    {match.duration}
                  </p>
                  <p className="hg-result-why">{match.why}</p>
                  <p className="hg-result-tags mb-3">
                    <span>{occasionLabel}</span>
                    <span>{priorityLabel}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleBookMatch}
                  className="btn btn-primary btn-block py-3"
                >
                  Book This Match →
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById("face-studio");
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="btn btn-sm btn-link btn-block mt-2"
                  style={{ color: "#e2c598", textDecoration: "none" }}
                >
                  Or open Face-Shape Camera Studio →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GlowQuiz;
