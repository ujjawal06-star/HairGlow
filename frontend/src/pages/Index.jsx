import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HowItWorks from "../components/HowItWorks";
import Hair from "../components/Hair";
import GlowQuiz from "../components/GlowQuiz";
import FaceShapeStudio from "../components/FaceShapeStudio";
import Menu from "../components/Menu";
import Price from "../components/Price";
import Artist from "../components/Artist";
import Projects from "../components/Projects";
import Appoint from "../components/Appoint";
import Customer from "../components/Customer";

function Index() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <Navbar home="active" />

      <section
        className="hero-wrap hg-hero"
        style={{ backgroundImage: "url(/images/hero-luxury.jpg)" }}
      >
        <div className="overlay hg-hero-overlay" />
        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row justify-content-center align-items-center hg-hero-inner">
            <div className="col-lg-9 text-center">
              <span className="hg-hero-eyebrow">
                HairGlow Jaipur · Style-First Salon Studio
              </span>

              <h1 className="hg-hero-title">
                Refined Style.
                <br />
                <span>Booked in 30 Seconds.</span>
              </h1>

              <p className="hg-hero-subtitle mx-auto">
                Match with the right treatment and specialist, check real-time
                open slots, and walk in right on schedule — zero phone calls,
                zero waiting.
              </p>

              <div className="hg-hero-actions">
                <button
                  type="button"
                  onClick={() => scrollToSection("appointment-section")}
                  className="btn btn-primary px-4 py-3 hg-hero-btn"
                >
                  Book Live Slot
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("glow-quiz")}
                  className="btn hg-hero-ghost px-4 py-3 hg-hero-btn"
                >
                  Take Glow Match Quiz
                </button>
                <Link
                  to="/gallery"
                  className="btn hg-hero-link px-3 py-3"
                >
                  Explore Lookbook →
                </Link>
              </div>

              <div className="hg-hero-trust">
                <div>
                  <strong>4.9★</strong>
                  <span>Client Rating</span>
                </div>
                <div className="hg-trust-divider" />
                <div>
                  <strong>5 Experts</strong>
                  <span>Pick Your Stylist</span>
                </div>
                <div className="hg-trust-divider" />
                <div>
                  <strong>Instant</strong>
                  <span>HG Booking Code</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1. Clear 3-step booking flow */}
      <HowItWorks />

      {/* 2. Quick paths for Men & Women */}
      <Hair />

      {/* 3. Signature USP: Interactive 30-second recommender */}
      <GlowQuiz />

      {/* 3b. Privacy-first camera studio (foundation for MediaPipe face-shape AI) */}
      <FaceShapeStudio />

      {/* 4. Services menu (clickable straight to booking) */}
      <Menu />

      {/* 5. Transparent pricing BEFORE booking */}
      <Price />

      {/* 6. Meet stylists with direct "Book with [Name]" */}
      <Artist />

      {/* 7. Lookbook with "Book This Look" */}
      <Projects />

      {/* 8. Smart booking form + live slot availability + My Bookings */}
      <Appoint />

      {/* 9. Social proof */}
      <Customer />

      <Footer />
    </>
  );
}

export default Index;
