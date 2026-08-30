// Centralized API helper. All frontend data fetching should go through here
// so the backend base URL only needs to change in one place.

const API_BASE_URL = "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  const body = await response.json().catch(() => null);

  if (!response.ok || !body?.success) {
    throw new Error(body?.message || `Request failed: ${response.status}`);
  }

  return body.data;
}

export const api = {
  attendance: {
    getAll: () => request("/attendance"),
    getByUser: (userId) => request(`/attendance/user/${userId}`),
    getToday: (userId) => request(`/attendance/today/${userId}`),
    checkIn: (userId) =>
      request("/attendance/checkin", {
        method: "POST",
        body: JSON.stringify({ userId }),
      }),
    checkOut: (userId) =>
      request("/attendance/checkout", {
        method: "POST",
        body: JSON.stringify({ userId }),
      }),
  },
  leave: {
    getAll: () => request("/leave"),
    getByUser: (userId) => request(`/leave/user/${userId}`),
    apply: (userId, payload) =>
      request(`/leave/user/${userId}`, {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    updateStatus: (leaveId, payload) =>
      request(`/leave/${leaveId}/status`, {
        method: "PUT",
        body: JSON.stringify(payload),
      }),
  },
  payroll: {
    getAll: () => request("/payroll"),
    getByUser: (userId) => request(`/payroll/${userId}`),
    updateSalary: (userId, payload) =>
      request(`/payroll/${userId}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      }),
  },
  employee: {
    getAll: () => request("/employee"),
    getById: (userId) => request(`/employee/${userId}`),
    getBySupabaseId: (supabaseUserId) => request(`/employee/supabase/${supabaseUserId}`),
    updateProfile: (userId, payload) =>
      request(`/employee/${userId}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      }),
  },
  analytics: {
    getOverview: () => request("/analytics/overview"),
    getAttendanceSummary: () => request("/analytics/attendance-summary"),
    getLeaveSummary: () => request("/analytics/leave-summary"),
    getPayrollSummary: () => request("/analytics/payroll-summary"),
  },
  notifications: {
    getByUser: (userId) => request(`/notifications/user/${userId}`),
    getUnreadCount: (userId) => request(`/notifications/user/${userId}/unread-count`),
    markRead: (id) =>
      request(`/notifications/${id}/read`, { method: "PUT" }),
    markAllRead: (userId) =>
      request(`/notifications/user/${userId}/read-all`, { method: "PUT" }),
  },
};