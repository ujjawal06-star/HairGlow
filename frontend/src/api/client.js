const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

async function apiRequest(path, options = {}) {
  const { headers, ...restOptions } = options;
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...restOptions,
      headers: {
        "Content-Type": "application/json",
        ...(headers || {}),
      },
    });
  } catch {
    throw new Error(
      "Cannot reach the server. Please make sure the backend is running on port 5000."
    );
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok || payload?.status === false) {
    const err = new Error(
      payload?.message || `Request failed with status ${response.status}`
    );
    err.status = response.status;
    err.payload = payload;
    throw err;
  }

  return payload;
}

const authHeader = (token) => ({
  Authorization: `Bearer ${token}`,
});

// Public endpoints
export async function fetchProducts() {
  const result = await apiRequest("/admin/product-get-all");
  return Array.isArray(result?.data) ? result.data : [];
}

export async function fetchBookedSlots(date, stylist = "") {
  const params = new URLSearchParams({ date });
  if (stylist) params.set("stylist", stylist);
  const result = await apiRequest(`/admin/appoint/slots?${params.toString()}`);
  return Array.isArray(result?.data?.bookedSlots)
    ? result.data.bookedSlots
    : [];
}

export async function createAppointment(formData) {
  return apiRequest("/admin/appoint", {
    method: "POST",
    body: JSON.stringify(formData),
  });
}

export async function lookupAppointments(query) {
  const result = await apiRequest(
    `/admin/appoint/my?query=${encodeURIComponent(query)}`
  );
  return Array.isArray(result?.data) ? result.data : [];
}

export async function cancelAppointment(id, contact) {
  return apiRequest(`/admin/appoint/${encodeURIComponent(id)}/cancel`, {
    method: "PATCH",
    body: JSON.stringify({ contact }),
  });
}

// Admin authentication
export async function adminLogin(username, password) {
  return apiRequest("/admin/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
}

export async function fetchAdminMe(token) {
  return apiRequest("/admin/me", {
    headers: authHeader(token),
  });
}

// Protected admin appointment endpoints
export async function fetchAllAppointments(token, filters = {}) {
  const params = new URLSearchParams();
  if (filters.date) params.set("date", filters.date);
  if (filters.status) params.set("status", filters.status);
  if (filters.stylist) params.set("stylist", filters.stylist);
  if (filters.search) params.set("search", filters.search);
  const qs = params.toString();
  return apiRequest(`/admin/appoint-get-all${qs ? `?${qs}` : ""}`, {
    headers: authHeader(token),
  });
}

export async function updateAppointmentStatus(token, id, status) {
  return apiRequest(`/admin/appoint/${encodeURIComponent(id)}/status`, {
    method: "PATCH",
    headers: authHeader(token),
    body: JSON.stringify({ status }),
  });
}

export async function deleteAppointment(token, id) {
  return apiRequest(`/admin/appoint/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: authHeader(token),
  });
}

// Protected admin pricing package endpoints
export async function createProduct(token, payload) {
  return apiRequest("/admin/product-create", {
    method: "POST",
    headers: authHeader(token),
    body: JSON.stringify(payload),
  });
}

export async function updateProduct(token, id, payload) {
  return apiRequest(`/admin/product-update?id=${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: authHeader(token),
    body: JSON.stringify(payload),
  });
}

export async function deleteProduct(token, id) {
  return apiRequest(`/admin/product-delete-one?id=${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: authHeader(token),
  });
}

export { API_BASE_URL };
