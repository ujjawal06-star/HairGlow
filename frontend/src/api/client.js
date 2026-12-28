const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

async function apiRequest(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      ...options,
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

export async function fetchProducts() {
  const result = await apiRequest("/admin/product-get-all");
  return Array.isArray(result?.data) ? result.data : [];
}

export async function fetchBookedSlots(date) {
  const result = await apiRequest(
    `/admin/appoint/slots?date=${encodeURIComponent(date)}`
  );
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

export { API_BASE_URL };
