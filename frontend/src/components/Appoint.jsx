import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import Input from "./Input";
import {
  cancelAppointment,
  createAppointment,
  fetchBookedSlots,
  fetchProducts,
  lookupAppointments,
} from "../api/client";
import { STYLISTS } from "../data/salonData";

const DEFAULT_SERVICES = [
  "Professional Makeup",
  "Manicure Pedicure",
  "Body Treatment",
  "Haircut & Coloring",
];

const ANY_STYLIST = "Any Available Stylist";

const TIME_SLOTS = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
];

const getTodayString = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const INITIAL_FORM = {
  name: "",
  email: "",
  date: "",
  time: "",
  service: "",
  stylist: ANY_STYLIST,
  phone: "",
  message: "",
};

const STATUS_BADGE_MAP = {
  pending: "badge-warning",
  confirmed: "badge-success",
  completed: "badge-info",
  cancelled: "badge-secondary",
};

function Appoint() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const today = useMemo(() => getTodayString(), []);

  const [activeTab, setActiveTab] = useState("book");
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [dynamicServices, setDynamicServices] = useState([]);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [slotsError, setSlotsError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  // My Bookings lookup state
  const [lookupQuery, setLookupQuery] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState("");
  const [lookupResults, setLookupResults] = useState(null);
  const [cancellingId, setCancellingId] = useState(null);
  const [confirmCancelId, setConfirmCancelId] = useState(null);
  const [lookupNotice, setLookupNotice] = useState("");

  const serviceOptions = useMemo(() => {
    const merged = [...DEFAULT_SERVICES, ...dynamicServices];
    const requested = searchParams.get("service");
    if (requested) merged.push(requested);
    return Array.from(new Set(merged.map((s) => s.trim()).filter(Boolean)));
  }, [dynamicServices, searchParams]);

  const stylistOptions = useMemo(
    () => [ANY_STYLIST, ...STYLISTS.map((s) => s.name)],
    []
  );

  // Load services from backend packages
  useEffect(() => {
    let active = true;
    fetchProducts()
      .then((items) => {
        if (!active) return;
        const names = items.map((item) => item?.h).filter(Boolean);
        setDynamicServices(names);
      })
      .catch(() => {
        // Fallback default services remain available
      });
    return () => {
      active = false;
    };
  }, []);

  // Pre-select service & stylist from query parameters
  useEffect(() => {
    const selectedService = searchParams.get("service");
    const selectedStylist = searchParams.get("stylist");
    if (selectedService || selectedStylist) {
      setActiveTab("book");
      setFormData((prev) => ({
        ...prev,
        ...(selectedService ? { service: selectedService } : {}),
        ...(selectedStylist ? { stylist: selectedStylist } : {}),
      }));
    }
  }, [searchParams]);

  // Smooth scroll if hash points to appointment section
  useEffect(() => {
    if (location.hash === "#appointment-section") {
      const el = document.getElementById("appointment-section");
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 100);
      }
    }
  }, [location.hash]);

  // Fetch booked slots whenever date or stylist changes
  const refreshSlots = useCallback(async (date, stylist) => {
    if (!date) {
      setBookedSlots([]);
      setSlotsError("");
      return;
    }
    setLoadingSlots(true);
    setSlotsError("");
    try {
      const taken = await fetchBookedSlots(date, stylist);
      setBookedSlots(taken);
      setFormData((prev) =>
        taken.includes(prev.time) ? { ...prev, time: "" } : prev
      );
    } catch (err) {
      setSlotsError(err.message || "Could not check slot availability.");
      setBookedSlots([]);
    } finally {
      setLoadingSlots(false);
    }
  }, []);

  useEffect(() => {
    refreshSlots(formData.date, formData.stylist);
  }, [formData.date, formData.stylist, refreshSlots]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitError) setSubmitError("");
    if (confirmation) setConfirmation(null);
  };

  const handleSlotSelect = (slot) => {
    if (bookedSlots.includes(slot)) return;
    setFormData((prev) => ({ ...prev, time: slot }));
    if (submitError) setSubmitError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setConfirmation(null);

    const trimmed = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      service: formData.service.trim(),
      stylist: (formData.stylist || ANY_STYLIST).trim(),
      date: formData.date.trim(),
      time: formData.time.trim(),
      message: formData.message.trim(),
    };

    if (
      !trimmed.name ||
      !trimmed.email ||
      !trimmed.phone ||
      !trimmed.service ||
      !trimmed.date ||
      !trimmed.time
    ) {
      setSubmitError(
        "Please complete all required fields and choose an available time slot."
      );
      return;
    }

    if (trimmed.date < today) {
      setSubmitError("Please choose today or a future date.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await createAppointment(trimmed);
      setConfirmation(response.data);
      setLookupQuery(trimmed.email);
      setFormData({
        ...INITIAL_FORM,
        date: trimmed.date,
        stylist: trimmed.stylist,
      });
      await refreshSlots(trimmed.date, trimmed.stylist);
    } catch (err) {
      setSubmitError(err.message || "Failed to book appointment.");
      if (err.status === 409 && trimmed.date) {
        refreshSlots(trimmed.date, trimmed.stylist);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleLookup = async (e) => {
    e.preventDefault();
    const q = lookupQuery.trim();
    if (!q) {
      setLookupError(
        "Enter your email address, phone number, or booking code (e.g. HG-1A2B3C)."
      );
      return;
    }

    setLookupLoading(true);
    setLookupError("");
    setLookupNotice("");
    setConfirmCancelId(null);
    try {
      const results = await lookupAppointments(q);
      setLookupResults(results);
    } catch (err) {
      setLookupError(err.message || "Failed to find appointments.");
      setLookupResults(null);
    } finally {
      setLookupLoading(false);
    }
  };

  const handleCancelBooking = async (booking) => {
    setCancellingId(booking._id);
    setLookupError("");
    setLookupNotice("");
    try {
      await cancelAppointment(
        booking._id,
        lookupQuery.trim() || booking.bookingCode
      );
      setLookupResults((prev) =>
        (prev || []).map((item) =>
          item._id === booking._id ? { ...item, status: "cancelled" } : item
        )
      );
      setConfirmCancelId(null);
      setLookupNotice(`Booking ${booking.bookingCode} has been cancelled.`);
      if (formData.date === booking.date) {
        refreshSlots(booking.date, formData.stylist);
      }
    } catch (err) {
      setLookupError(err.message || "Could not cancel appointment.");
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <section
      className="ftco-section ftco-booking bg-light"
      id="appointment-section"
    >
      <div className="container ftco-relative">
        <div className="row justify-content-center pb-3">
          <div className="col-md-10 heading-section text-center">
            <span className="subheading">Smart Booking</span>
            <h2 className="mb-3">Reserve Your Live Slot</h2>
            <p>
              Choose your service, preferred stylist, and an open time slot for
              instant confirmation — or check/cancel an existing booking.
            </p>
          </div>
        </div>

        <h3 className="vr">Call Us: +91 98290 12345</h3>

        <div className="row justify-content-center mb-4">
          <div className="col-md-10 text-center">
            <div className="btn-group" role="group" aria-label="Booking tabs">
              <button
                type="button"
                className={`btn ${
                  activeTab === "book" ? "btn-primary" : "btn-outline-primary"
                }`}
                onClick={() => setActiveTab("book")}
              >
                Book Appointment
              </button>
              <button
                type="button"
                className={`btn ${
                  activeTab === "lookup" ? "btn-primary" : "btn-outline-primary"
                }`}
                onClick={() => setActiveTab("lookup")}
              >
                My Bookings
              </button>
            </div>
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-10">
            <div className="hg-booking-shell">
              {activeTab === "book" ? (
                <form className="appointment-form" onSubmit={handleSubmit}>
                  {confirmation && (
                    <div className="alert alert-success mb-4" role="alert">
                      <h5 className="alert-heading mb-2">
                        Appointment Confirmed!
                      </h5>
                      <p className="mb-1">
                        <strong>Reference Code:</strong>{" "}
                        <span className="font-weight-bold">
                          {confirmation.bookingCode}
                        </span>
                      </p>
                      <p className="mb-1">
                        <strong>Service:</strong> {confirmation.service} |{" "}
                        <strong>Stylist:</strong>{" "}
                        {confirmation.stylist || ANY_STYLIST}
                      </p>
                      <p className="mb-2">
                        <strong>Date:</strong> {confirmation.date} |{" "}
                        <strong>Time:</strong> {confirmation.time} |{" "}
                        <strong>Status:</strong>{" "}
                        <span className="text-capitalize">
                          {confirmation.status}
                        </span>
                      </p>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-success"
                        onClick={() => {
                          setActiveTab("lookup");
                          setLookupResults([confirmation]);
                        }}
                      >
                        View in My Bookings
                      </button>
                    </div>
                  )}

                  {submitError && (
                    <div className="alert alert-danger mb-4" role="alert">
                      {submitError}
                    </div>
                  )}

                  <div className="row">
                    <Input
                      class="form-control"
                      id="appointment_name"
                      phold="Full Name *"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      disabled={submitting}
                    />
                    <Input
                      class="form-control"
                      id="appointment_email"
                      type="email"
                      phold="Email Address *"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      disabled={submitting}
                    />
                    <Input
                      class="form-control"
                      id="phone"
                      type="tel"
                      phold="Phone Number *"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      disabled={submitting}
                    />
                    <div className="col-sm-6">
                      <div className="form-group">
                        <div className="select-wrap">
                          <div className="icon">
                            <span className="ion-ios-arrow-down" />
                          </div>
                          <select
                            name="service"
                            className="form-control"
                            value={formData.service}
                            onChange={handleChange}
                            required
                            disabled={submitting}
                          >
                            <option value="">Select Service *</option>
                            {serviceOptions.map((service) => (
                              <option key={service} value={service}>
                                {service}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="form-group">
                        <div className="select-wrap">
                          <div className="icon">
                            <span className="ion-ios-arrow-down" />
                          </div>
                          <select
                            name="stylist"
                            className="form-control"
                            value={formData.stylist}
                            onChange={handleChange}
                            disabled={submitting}
                          >
                            {stylistOptions.map((stylist) => (
                              <option key={stylist} value={stylist}>
                                Stylist: {stylist}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="form-group">
                        <input
                          type="date"
                          name="date"
                          min={today}
                          className="form-control"
                          value={formData.date}
                          onChange={handleChange}
                          required
                          disabled={submitting}
                        />
                      </div>
                    </div>

                    <div className="col-md-12 mb-3">
                      <label className="d-block font-weight-bold mb-2">
                        Available Time Slots{" "}
                        {formData.date
                          ? `for ${formData.date}${
                              formData.stylist !== ANY_STYLIST
                                ? ` · ${formData.stylist}`
                                : ""
                            }`
                          : "(pick a date above first)"}
                      </label>
                      {loadingSlots && (
                        <p className="text-muted mb-2">
                          Checking live availability...
                        </p>
                      )}
                      {slotsError && (
                        <p className="text-danger mb-2">{slotsError}</p>
                      )}
                      <div className="d-flex flex-wrap" style={{ gap: "8px" }}>
                        {TIME_SLOTS.map((slot) => {
                          const isBooked = bookedSlots.includes(slot);
                          const isSelected = formData.time === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              disabled={
                                !formData.date || isBooked || submitting
                              }
                              onClick={() => handleSlotSelect(slot)}
                              className={`btn btn-sm hg-slot-btn ${
                                isSelected
                                  ? "btn-primary"
                                  : isBooked
                                  ? "btn-secondary"
                                  : "btn-outline-primary"
                              }`}
                              style={{
                                opacity: isBooked ? 0.55 : 1,
                                cursor:
                                  !formData.date || isBooked
                                    ? "not-allowed"
                                    : "pointer",
                              }}
                            >
                              {slot}
                              {isBooked ? " (Booked)" : ""}
                            </button>
                          );
                        })}
                      </div>
                      {formData.time && (
                        <p className="small mt-2 mb-0 text-success font-weight-bold">
                          Selected slot: {formData.time}
                        </p>
                      )}
                    </div>

                    <div className="col-md-12">
                      <div className="form-group">
                        <textarea
                          name="message"
                          cols={30}
                          rows={3}
                          className="form-control"
                          placeholder="Styling references, hair goals, or special notes (optional)"
                          value={formData.message}
                          onChange={handleChange}
                          disabled={submitting}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group mb-0 d-flex flex-wrap align-items-center" style={{ gap: "12px" }}>
                    <button
                      type="submit"
                      className="btn btn-primary px-4 py-3"
                      disabled={submitting}
                    >
                      {submitting ? "Booking..." : "Confirm Appointment"}
                    </button>
                    <span className="small text-muted">
                      Instant booking code · Free self-cancellation
                    </span>
                  </div>
                </form>
              ) : (
                <div className="appointment-form">
                  <h4 className="mb-3">Check or Cancel Your Appointment</h4>
                  <form onSubmit={handleLookup} className="mb-4">
                    <div className="form-row align-items-center">
                      <div className="col-sm-8 mb-2 mb-sm-0">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter email, phone number, or booking code (e.g. HG-1A2B3C)"
                          value={lookupQuery}
                          onChange={(e) => setLookupQuery(e.target.value)}
                        />
                      </div>
                      <div className="col-sm-4">
                        <button
                          type="submit"
                          className="btn btn-primary btn-block"
                          disabled={lookupLoading}
                        >
                          {lookupLoading ? "Searching..." : "Find Booking"}
                        </button>
                      </div>
                    </div>
                  </form>

                  {lookupError && (
                    <div className="alert alert-danger" role="alert">
                      {lookupError}
                    </div>
                  )}

                  {lookupNotice && (
                    <div className="alert alert-info" role="alert">
                      {lookupNotice}
                    </div>
                  )}

                  {lookupResults && lookupResults.length === 0 && (
                    <p className="text-muted mb-0">
                      No appointments found for that email, phone, or booking
                      code.
                    </p>
                  )}

                  {lookupResults && lookupResults.length > 0 && (
                    <div className="list-group">
                      {lookupResults.map((booking) => (
                        <div
                          key={booking._id}
                          className="list-group-item d-flex flex-column flex-md-row justify-content-between align-items-md-center"
                        >
                          <div className="mb-2 mb-md-0">
                            <div
                              className="d-flex align-items-center mb-1"
                              style={{ gap: "8px" }}
                            >
                              <strong>{booking.bookingCode}</strong>
                              <span
                                className={`badge text-capitalize ${
                                  STATUS_BADGE_MAP[booking.status] ||
                                  "badge-light"
                                }`}
                              >
                                {booking.status}
                              </span>
                            </div>
                            <p className="mb-1">
                              <strong>{booking.service}</strong> with{" "}
                              <strong>{booking.stylist || ANY_STYLIST}</strong>{" "}
                              — {booking.date} at {booking.time}
                            </p>
                            <small className="text-muted">
                              Booked for {booking.name}
                            </small>
                          </div>

                          {booking.status !== "cancelled" &&
                            booking.status !== "completed" && (
                              <div>
                                {confirmCancelId === booking._id ? (
                                  <div
                                    className="d-flex"
                                    style={{ gap: "6px" }}
                                  >
                                    <button
                                      type="button"
                                      className="btn btn-sm btn-danger"
                                      disabled={cancellingId === booking._id}
                                      onClick={() =>
                                        handleCancelBooking(booking)
                                      }
                                    >
                                      {cancellingId === booking._id
                                        ? "Cancelling..."
                                        : "Confirm Cancel"}
                                    </button>
                                    <button
                                      type="button"
                                      className="btn btn-sm btn-outline-secondary"
                                      onClick={() => setConfirmCancelId(null)}
                                    >
                                      Keep
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    className="btn btn-sm btn-outline-danger"
                                    onClick={() =>
                                      setConfirmCancelId(booking._id)
                                    }
                                  >
                                    Cancel Booking
                                  </button>
                                )}
                              </div>
                            )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Appoint;
