import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Prices from "./Prices";
import { fetchProducts } from "../api/client";

function Price() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const loadPrices = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchProducts();
      setPackages(data);
    } catch (err) {
      setError(err.message || "Unable to load pricing packages.");
      setPackages([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPrices();
  }, []);

  const handleSelectService = (serviceName) => {
    const encoded = encodeURIComponent(serviceName);
    const appointmentEl = document.getElementById("appointment-section");
    if (appointmentEl) {
      navigate(`?service=${encoded}`, { replace: true });
      appointmentEl.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/contact?service=${encoded}#appointment-section`);
    }
  };

  return (
    <section className="ftco-section ftco-pricing" id="pricing-section">
      <div className="container">
        <div className="row justify-content-center pb-3">
          <div className="col-md-10 heading-section text-center">
            <span className="subheading">Pricing</span>
            <h2 className="mb-4">Our Prices</h2>
            <p>
              Experience top-quality beauty services at prices that suit your
              budget. Clear, transparent, and crafted just for you.
            </p>
          </div>
        </div>

        {loading && (
          <div className="text-center py-4">
            <p className="text-muted mb-0">Loading packages...</p>
          </div>
        )}

        {!loading && error && (
          <div className="alert alert-warning text-center" role="alert">
            <p className="mb-2">{error}</p>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={loadPrices}
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && packages.length === 0 && (
          <div className="text-center py-4">
            <p className="text-muted mb-0">
              No pricing packages are available right now. Please check back
              soon or book a custom appointment above.
            </p>
          </div>
        )}

        {!loading && !error && packages.length > 0 && (
          <div className="row">
            {packages.map((item, index) => (
              <Prices
                key={item._id || `${item.h}-${index}`}
                props={item}
                onSelectService={handleSelectService}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Price;
