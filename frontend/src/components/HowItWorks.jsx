import React from "react";

const STEPS = [
  {
    number: "01",
    title: "Pick Your Look",
    text: "Take the 30-second Glow Quiz or click any gallery style and transparent package.",
  },
  {
    number: "02",
    title: "Match Stylist & Live Slot",
    text: "Choose your preferred artist and grab an open time slot with zero double-booking.",
  },
  {
    number: "03",
    title: "Instant Booking Code",
    text: "Receive a HairGlow reference code instantly to check, verify, or cancel anytime.",
  },
];

function HowItWorks() {
  return (
    <section className="hg-flow-strip">
      <div className="container">
        <div className="row">
          {STEPS.map((step) => (
            <div key={step.number} className="col-md-4 mb-3 mb-md-0">
              <div className="hg-flow-card">
                <span className="hg-flow-num">{step.number}</span>
                <div>
                  <h4 className="hg-flow-title">{step.title}</h4>
                  <p className="hg-flow-text mb-0">{step.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
