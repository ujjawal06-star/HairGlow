import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  adminLogin,
  createProduct,
  deleteAppointment,
  deleteProduct,
  fetchAdminMe,
  fetchAllAppointments,
  fetchProducts,
  updateAppointmentStatus,
  updateProduct,
} from "../api/client";
import { STYLISTS } from "../data/salonData";

const TOKEN_STORAGE_KEY = "hairglow_admin_token";

const EMPTY_PACKAGE = {
  h: "",
  price: "",
  l1: "",
  l2: "",
  l3: "",
  l4: "",
  l5: "",
};

const STATUS_BADGE = {
  pending: "badge-warning",
  confirmed: "badge-success",
  completed: "badge-info",
  cancelled: "badge-secondary",
};

const getTodayString = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

function Admin() {
  const [token, setToken] = useState(
    () => localStorage.getItem(TOKEN_STORAGE_KEY) || ""
  );
  const [adminUser, setAdminUser] = useState("");
  const [checkingAuth, setCheckingAuth] = useState(Boolean(token));

  // Login state
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  // Dashboard tabs
  const [activeTab, setActiveTab] = useState("bookings");
  const [notice, setNotice] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Bookings state
  const [appointments, setAppointments] = useState([]);
  const [summary, setSummary] = useState({
    total: 0,
    today: 0,
    pending: 0,
    confirmed: 0,
    completed: 0,
    cancelled: 0,
  });
  const [filters, setFilters] = useState({
    search: "",
    date: "",
    stylist: "",
    status: "",
  });
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  // Pricing packages state
  const [packages, setPackages] = useState([]);
  const [loadingPackages, setLoadingPackages] = useState(false);
  const [pkgForm, setPkgForm] = useState(EMPTY_PACKAGE);
  const [editingPkgId, setEditingPkgId] = useState(null);
  const [savingPkg, setSavingPkg] = useState(false);
  const [confirmDeletePkgId, setConfirmDeletePkgId] = useState(null);

  const handleLogout = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken("");
    setAdminUser("");
    setAppointments([]);
    setNotice("");
    setErrorMsg("");
  }, []);

  // Verify existing token on mount
  useEffect(() => {
    if (!token) {
      setCheckingAuth(false);
      return;
    }
    let active = true;
    fetchAdminMe(token)
      .then((res) => {
        if (!active) return;
        setAdminUser(res?.data?.username || "Admin");
      })
      .catch(() => {
        if (!active) return;
        handleLogout();
      })
      .finally(() => {
        if (active) setCheckingAuth(false);
      });
    return () => {
      active = false;
    };
  }, [token, handleLogout]);

  const loadBookings = useCallback(
    async (activeFilters = filters) => {
      if (!token) return;
      setLoadingBookings(true);
      setErrorMsg("");
      try {
        const res = await fetchAllAppointments(token, activeFilters);
        setAppointments(Array.isArray(res?.data) ? res.data : []);
        if (res?.summary) setSummary(res.summary);
      } catch (err) {
        if (err.status === 401) {
          handleLogout();
          setLoginError("Session expired. Please sign in again.");
          return;
        }
        setErrorMsg(err.message || "Failed to load bookings.");
      } finally {
        setLoadingBookings(false);
      }
    },
    [token, filters, handleLogout]
  );

  const loadPackages = useCallback(async () => {
    setLoadingPackages(true);
    setErrorMsg("");
    try {
      const list = await fetchProducts();
      setPackages(list);
    } catch (err) {
      setErrorMsg(err.message || "Failed to load pricing packages.");
    } finally {
      setLoadingPackages(false);
    }
  }, []);

  useEffect(() => {
    if (!token || checkingAuth) return;
    if (activeTab === "bookings") {
      loadBookings(filters);
    } else {
      loadPackages();
    }
  }, [token, checkingAuth, activeTab, filters, loadBookings, loadPackages]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      const res = await adminLogin(
        loginForm.username.trim(),
        loginForm.password
      );
      const newToken = res?.data?.token;
      if (!newToken) throw new Error("Server did not return a login token.");
      localStorage.setItem(TOKEN_STORAGE_KEY, newToken);
      setToken(newToken);
      setAdminUser(res?.data?.username || loginForm.username.trim());
      setLoginForm({ username: "", password: "" });
    } catch (err) {
      setLoginError(err.message || "Login failed.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    setBusyId(id);
    setErrorMsg("");
    setNotice("");
    try {
      await updateAppointmentStatus(token, id, status);
      setNotice(`Appointment marked as ${status}.`);
      await loadBookings(filters);
    } catch (err) {
      if (err.status === 401) {
        handleLogout();
        return;
      }
      setErrorMsg(err.message || "Could not update status.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteBooking = async (id) => {
    setBusyId(id);
    setErrorMsg("");
    setNotice("");
    try {
      await deleteAppointment(token, id);
      setConfirmDeleteId(null);
      setNotice("Appointment deleted.");
      await loadBookings(filters);
    } catch (err) {
      if (err.status === 401) {
        handleLogout();
        return;
      }
      setErrorMsg(err.message || "Could not delete appointment.");
    } finally {
      setBusyId(null);
    }
  };

  const handlePkgSubmit = async (e) => {
    e.preventDefault();
    setSavingPkg(true);
    setErrorMsg("");
    setNotice("");
    try {
      if (editingPkgId) {
        await updateProduct(token, editingPkgId, pkgForm);
        setNotice("Pricing package updated.");
      } else {
        await createProduct(token, pkgForm);
        setNotice("New pricing package added.");
      }
      setPkgForm(EMPTY_PACKAGE);
      setEditingPkgId(null);
      await loadPackages();
    } catch (err) {
      if (err.status === 401) {
        handleLogout();
        return;
      }
      setErrorMsg(err.message || "Failed to save package.");
    } finally {
      setSavingPkg(false);
    }
  };

  const handleEditPkg = (item) => {
    setEditingPkgId(item._id);
    setPkgForm({
      h: item.h || "",
      price: item.price || "",
      l1: item.l1 || "",
      l2: item.l2 || "",
      l3: item.l3 || "",
      l4: item.l4 || "",
      l5: item.l5 || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeletePkg = async (id) => {
    setBusyId(id);
    setErrorMsg("");
    setNotice("");
    try {
      await deleteProduct(token, id);
      setConfirmDeletePkgId(null);
      setNotice("Pricing package deleted.");
      await loadPackages();
    } catch (err) {
      if (err.status === 401) {
        handleLogout();
        return;
      }
      setErrorMsg(err.message || "Failed to delete package.");
    } finally {
      setBusyId(null);
    }
  };

  if (checkingAuth) {
    return (
      <div className="hg-admin-login-wrap">
        <div className="text-center">
          <img
            src="/hairglow-icon.svg"
            alt="HairGlow"
            className="hg-brand-icon mb-3"
            style={{ width: "48px", height: "48px" }}
          />
          <p className="text-muted mb-0">Checking staff session...</p>
        </div>
      </div>
    );
  }

  if (!token) {
    return (
      <div className="hg-admin-login-wrap">
        <div className="hg-admin-login-card">
          <div className="text-center mb-4">
            <img
              src="/hairglow-icon.svg"
              alt="HairGlow logo"
              className="hg-brand-icon mb-3"
              style={{ width: "54px", height: "54px" }}
            />
            <h3 className="mb-1 text-dark font-weight-bold">
              HairGlow Staff Portal
            </h3>
            <p className="small text-muted mb-0">
              Sign in to view bookings, manage stylist schedules, and update
              pricing.
            </p>
          </div>

          {loginError && (
            <div className="alert alert-danger py-2 small" role="alert">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label className="small font-weight-bold text-uppercase">
                Username
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter admin username"
                value={loginForm.username}
                onChange={(e) =>
                  setLoginForm((prev) => ({
                    ...prev,
                    username: e.target.value,
                  }))
                }
                required
                autoFocus
              />
            </div>

            <div className="form-group">
              <label className="small font-weight-bold text-uppercase">
                Password
              </label>
              <div className="input-group">
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control"
                  placeholder="Enter password"
                  value={loginForm.password}
                  onChange={(e) =>
                    setLoginForm((prev) => ({
                      ...prev,
                      password: e.target.value,
                    }))
                  }
                  required
                />
                <div className="input-group-append">
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-block py-2 mt-3"
              disabled={loginLoading}
            >
              {loginLoading ? "Signing in..." : "Sign In to Dashboard"}
            </button>
          </form>

          <div className="text-center mt-4">
            <Link to="/" className="small text-muted">
              ← Back to HairGlow Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="hg-admin-page">
      <header className="hg-admin-topbar">
        <div className="container-fluid px-lg-5 d-flex flex-wrap justify-content-between align-items-center" style={{ gap: "12px" }}>
          <div className="d-flex align-items-center" style={{ gap: "12px" }}>
            <img
              src="/hairglow-icon.svg"
              alt="HairGlow"
              className="hg-brand-icon"
              style={{ width: "36px", height: "36px" }}
            />
            <div>
              <h5 className="mb-0 text-white font-weight-bold">
                HairGlow Staff &amp; Owner Portal
              </h5>
              <small style={{ color: "rgba(255,255,255,0.72)" }}>
                Signed in as {adminUser}
              </small>
            </div>
          </div>

          <div className="d-flex align-items-center flex-wrap" style={{ gap: "8px" }}>
            <Link to="/" className="btn btn-sm btn-outline-light">
              View Website
            </Link>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={() =>
                activeTab === "bookings"
                  ? loadBookings(filters)
                  : loadPackages()
              }
            >
              Refresh
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-light"
              onClick={handleLogout}
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="container-fluid px-lg-5 py-4">
        {/* KPI Cards */}
        <div className="row mb-4">
          {[
            { label: "Today's Visits", value: summary.today, accent: "#bf925b" },
            { label: "Total Bookings", value: summary.total, accent: "#1e1b18" },
            { label: "Pending", value: summary.pending, accent: "#d98c1f" },
            { label: "Confirmed", value: summary.confirmed, accent: "#2f855a" },
            { label: "Completed", value: summary.completed, accent: "#2b6cb0" },
          ].map((stat) => (
            <div key={stat.label} className="col-6 col-md mb-3 mb-md-0">
              <div
                className="hg-stat-card"
                style={{ borderTop: `4px solid ${stat.accent}` }}
              >
                <span className="hg-stat-label">{stat.label}</span>
                <div className="hg-stat-value">{stat.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-3 d-flex" style={{ gap: "8px" }}>
          <button
            type="button"
            className={`btn ${
              activeTab === "bookings" ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => {
              setActiveTab("bookings");
              setNotice("");
              setErrorMsg("");
            }}
          >
            Appointments ({summary.total})
          </button>
          <button
            type="button"
            className={`btn ${
              activeTab === "packages" ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => {
              setActiveTab("packages");
              setNotice("");
              setErrorMsg("");
            }}
          >
            Pricing Packages
          </button>
        </div>

        {notice && (
          <div className="alert alert-success py-2 small" role="alert">
            {notice}
          </div>
        )}
        {errorMsg && (
          <div className="alert alert-danger py-2 small" role="alert">
            {errorMsg}
          </div>
        )}

        {activeTab === "bookings" ? (
          <div className="hg-admin-panel">
            {/* Filters */}
            <div className="row mb-3 align-items-end">
              <div className="col-md-3 mb-2 mb-md-0">
                <label className="small font-weight-bold mb-1">Search</label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  placeholder="Name, phone, email, code..."
                  value={filters.search}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, search: e.target.value }))
                  }
                />
              </div>
              <div className="col-md-2 mb-2 mb-md-0">
                <label className="small font-weight-bold mb-1">Date</label>
                <input
                  type="date"
                  className="form-control form-control-sm"
                  value={filters.date}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, date: e.target.value }))
                  }
                />
              </div>
              <div className="col-md-3 mb-2 mb-md-0">
                <label className="small font-weight-bold mb-1">
                  Stylist (Employee View)
                </label>
                <select
                  className="form-control form-control-sm"
                  value={filters.stylist}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, stylist: e.target.value }))
                  }
                >
                  <option value="">All Stylists</option>
                  <option value="Any Available Stylist">
                    Any Available Stylist
                  </option>
                  {STYLISTS.map((s) => (
                    <option key={s.name} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-2 mb-2 mb-md-0">
                <label className="small font-weight-bold mb-1">Status</label>
                <select
                  className="form-control form-control-sm"
                  value={filters.status}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, status: e.target.value }))
                  }
                >
                  <option value="">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              <div className="col-md-2 d-flex" style={{ gap: "6px" }}>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-primary flex-fill"
                  onClick={() =>
                    setFilters((prev) => ({ ...prev, date: getTodayString() }))
                  }
                >
                  Today
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary flex-fill"
                  onClick={() =>
                    setFilters({ search: "", date: "", stylist: "", status: "" })
                  }
                >
                  Clear
                </button>
              </div>
            </div>

            {loadingBookings ? (
              <p className="text-muted text-center py-4 mb-0">
                Loading bookings...
              </p>
            ) : appointments.length === 0 ? (
              <p className="text-muted text-center py-4 mb-0">
                No appointments match your filters.
              </p>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0 hg-admin-table">
                  <thead>
                    <tr>
                      <th>Code</th>
                      <th>Client</th>
                      <th>Service &amp; Stylist</th>
                      <th>Date &amp; Time</th>
                      <th>Notes</th>
                      <th>Status</th>
                      <th className="text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map((booking) => (
                      <tr key={booking._id}>
                        <td>
                          <strong>{booking.bookingCode}</strong>
                        </td>
                        <td>
                          <div className="font-weight-bold text-dark">
                            {booking.name}
                          </div>
                          <div className="small">
                            <a href={`tel:${booking.phone}`}>{booking.phone}</a>
                          </div>
                          <div className="small text-muted">
                            <a href={`mailto:${booking.email}`}>
                              {booking.email}
                            </a>
                          </div>
                        </td>
                        <td>
                          <div className="font-weight-bold text-dark">
                            {booking.service}
                          </div>
                          <div className="small text-muted">
                            {booking.stylist || "Any Available Stylist"}
                          </div>
                        </td>
                        <td>
                          <div className="font-weight-bold text-dark">
                            {booking.date}
                          </div>
                          <div className="small">{booking.time}</div>
                        </td>
                        <td className="small text-muted" style={{ maxWidth: "180px" }}>
                          {booking.message || "—"}
                        </td>
                        <td>
                          <span
                            className={`badge text-capitalize ${
                              STATUS_BADGE[booking.status] || "badge-light"
                            }`}
                          >
                            {booking.status}
                          </span>
                        </td>
                        <td className="text-right">
                          <div
                            className="d-inline-flex flex-wrap justify-content-end"
                            style={{ gap: "4px" }}
                          >
                            {booking.status === "pending" && (
                              <button
                                type="button"
                                className="btn btn-sm btn-success"
                                disabled={busyId === booking._id}
                                onClick={() =>
                                  handleStatusChange(booking._id, "confirmed")
                                }
                              >
                                Confirm
                              </button>
                            )}
                            {(booking.status === "pending" ||
                              booking.status === "confirmed") && (
                              <button
                                type="button"
                                className="btn btn-sm btn-info"
                                disabled={busyId === booking._id}
                                onClick={() =>
                                  handleStatusChange(booking._id, "completed")
                                }
                              >
                                Complete
                              </button>
                            )}
                            {booking.status !== "cancelled" &&
                              booking.status !== "completed" && (
                                <button
                                  type="button"
                                  className="btn btn-sm btn-outline-warning"
                                  disabled={busyId === booking._id}
                                  onClick={() =>
                                    handleStatusChange(booking._id, "cancelled")
                                  }
                                >
                                  Cancel
                                </button>
                              )}

                            {confirmDeleteId === booking._id ? (
                              <>
                                <button
                                  type="button"
                                  className="btn btn-sm btn-danger"
                                  disabled={busyId === booking._id}
                                  onClick={() =>
                                    handleDeleteBooking(booking._id)
                                  }
                                >
                                  Sure?
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-sm btn-outline-secondary"
                                  onClick={() => setConfirmDeleteId(null)}
                                >
                                  No
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => setConfirmDeleteId(booking._id)}
                              >
                                Delete
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <div className="row">
            <div className="col-lg-5 mb-4 mb-lg-0">
              <div className="hg-admin-panel">
                <h5 className="mb-3 font-weight-bold text-dark">
                  {editingPkgId ? "Edit Pricing Package" : "Add Pricing Package"}
                </h5>
                <form onSubmit={handlePkgSubmit}>
                  <div className="form-group">
                    <label className="small font-weight-bold">
                      Package Name *
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      placeholder="e.g. Hair Style"
                      value={pkgForm.h}
                      onChange={(e) =>
                        setPkgForm((p) => ({ ...p, h: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="small font-weight-bold">Price *</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      placeholder="e.g. ₹1,499"
                      value={pkgForm.price}
                      onChange={(e) =>
                        setPkgForm((p) => ({ ...p, price: e.target.value }))
                      }
                      required
                    />
                  </div>
                  {["l1", "l2", "l3", "l4", "l5"].map((key, idx) => (
                    <div key={key} className="form-group">
                      <label className="small font-weight-bold">
                        Feature {idx + 1} *
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder={`Included item ${idx + 1}`}
                        value={pkgForm[key]}
                        onChange={(e) =>
                          setPkgForm((p) => ({ ...p, [key]: e.target.value }))
                        }
                        required
                      />
                    </div>
                  ))}
                  <div className="d-flex" style={{ gap: "8px" }}>
                    <button
                      type="submit"
                      className="btn btn-primary btn-sm px-4"
                      disabled={savingPkg}
                    >
                      {savingPkg
                        ? "Saving..."
                        : editingPkgId
                        ? "Update Package"
                        : "Add Package"}
                    </button>
                    {editingPkgId && (
                      <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => {
                          setEditingPkgId(null);
                          setPkgForm(EMPTY_PACKAGE);
                        }}
                      >
                        Cancel Edit
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="hg-admin-panel">
                <h5 className="mb-3 font-weight-bold text-dark">
                  Live Packages ({packages.length})
                </h5>
                {loadingPackages ? (
                  <p className="text-muted mb-0">Loading packages...</p>
                ) : packages.length === 0 ? (
                  <p className="text-muted mb-0">
                    No packages yet. Add your first pricing card on the left.
                  </p>
                ) : (
                  <div className="list-group">
                    {packages.map((item) => (
                      <div
                        key={item._id}
                        className="list-group-item d-flex flex-column flex-md-row justify-content-between align-items-md-start"
                      >
                        <div className="mb-2 mb-md-0">
                          <h6 className="mb-1 font-weight-bold text-dark">
                            {item.h} —{" "}
                            <span style={{ color: "#a07643" }}>
                              {item.price}
                            </span>
                          </h6>
                          <p className="small text-muted mb-0">
                            {[item.l1, item.l2, item.l3, item.l4, item.l5]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        </div>
                        <div className="d-flex" style={{ gap: "6px" }}>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => handleEditPkg(item)}
                          >
                            Edit
                          </button>
                          {confirmDeletePkgId === item._id ? (
                            <>
                              <button
                                type="button"
                                className="btn btn-sm btn-danger"
                                disabled={busyId === item._id}
                                onClick={() => handleDeletePkg(item._id)}
                              >
                                Sure?
                              </button>
                              <button
                                type="button"
                                className="btn btn-sm btn-outline-secondary"
                                onClick={() => setConfirmDeletePkgId(null)}
                              >
                                No
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => setConfirmDeletePkgId(item._id)}
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Admin;
