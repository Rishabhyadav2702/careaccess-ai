const API_BASE_URL = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");

export class ApiError extends Error {
  constructor(message, status = 500, errors = []) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

async function request(path, options = {}) {
  const { method = "GET", body, headers = {}, signal } = options;

  const config = {
    method,
    credentials: "include",
    signal,
    headers: {
      "X-Requested-With": "CareAccess-Web",
      ...headers,
    },
  };

  if (body !== undefined) {
    config.headers["Content-Type"] = "application/json";
    config.body = JSON.stringify(body);
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, config);
  } catch (networkErr) {
    if (networkErr.name === "AbortError") {
      throw networkErr;
    }
    throw new ApiError(
      "Unable to reach the CareAccess server. Please check your connection and try again.",
      0
    );
  }

  let data = null;
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    data = await response.json();
  }

  if (!response.ok) {
    const message =
      data?.message ||
      (response.status === 401
        ? "Your session has expired. Please sign in again."
        : "Something went wrong. Please try again.");
    throw new ApiError(message, response.status, data?.errors || []);
  }

  return data;
}

export const authApi = {
  register: (payload) => request("/auth/register", { method: "POST", body: payload }),
  login: (payload) => request("/auth/login", { method: "POST", body: payload }),
  logout: () => request("/auth/logout", { method: "POST" }),
  me: () => request("/auth/me"),
  forgotPassword: (email) =>
    request("/auth/forgot-password", { method: "POST", body: { email } }),
};

export const userApi = {
  getProfile: () => request("/users/profile"),
  updateProfile: (payload) => request("/users/profile", { method: "PUT", body: payload }),
  changePassword: (payload) =>
    request("/users/change-password", { method: "PUT", body: payload }),
  getDashboardSummary: () => request("/users/dashboard"),
};

export const aiApi = {
  getStatus: () => request("/ai/status"),
  getHistory: () => request("/ai/history"),
  sendMessage: (message) => request("/ai/chat", { method: "POST", body: { message } }),
  clearHistory: () => request("/ai/history", { method: "DELETE" }),
};

export const symptomApi = {
  getCatalog: () => request("/symptoms/catalog"),
  analyze: (payload) => request("/symptoms/analyze", { method: "POST", body: payload }),
  getHistory: () => request("/symptoms/history"),
  getById: (id) => request(`/symptoms/history/${id}`),
  remove: (id) => request(`/symptoms/history/${id}`, { method: "DELETE" }),
};

export const healthApi = {
  list: (category = "All") => {
    const params = category && category !== "All" ? `?category=${encodeURIComponent(category)}` : "";
    return request(`/health${params}`);
  },
  create: (payload) => request("/health", { method: "POST", body: payload }),
  update: (id, payload) => request(`/health/${id}`, { method: "PUT", body: payload }),
  remove: (id) => request(`/health/${id}`, { method: "DELETE" }),
};

export const resourceApi = {
  list: ({ category = "All", q = "" } = {}) => {
    const params = new URLSearchParams();
    if (category && category !== "All") params.set("category", category);
    if (q.trim()) params.set("q", q.trim());
    const qs = params.toString();
    return request(`/resources${qs ? `?${qs}` : ""}`);
  },
  getById: (id) => request(`/resources/${encodeURIComponent(id)}`),
};
