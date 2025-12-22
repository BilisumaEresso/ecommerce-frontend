import axios from "axios";

// Create axios instance
const axiosInstance = axios.create({
  baseURL: "http://localhost:8000/api/v1",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle errors consistently
axiosInstance.interceptors.response.use(
  (response) => {
    // Your API returns data directly
    return response.data;
  },
  (error) => {
    // Handle errors
    if (error.response) {
      const { status } = error.response;

      if (status === 401) {
        // Clear auth on unauthorized
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");
        delete axiosInstance.defaults.headers.common["Authorization"];

        // Redirect to login if not already there
        if (!window.location.pathname.includes("/login")) {
          window.location.href = "/login";
        }
      }

      // Return formatted error
      return Promise.reject({
        status: error.response.status,
        message: error.response.data?.message || "An error occurred",
        errors: error.response.data?.errors || [],
      });
    }

    // Network error
    return Promise.reject({
      status: null,
      message: "Network error. Please check your connection.",
      errors: [],
    });
  }
);

// API methods
export const api = {
  get: (url, config = {}) => axiosInstance.get(url, config),
  post: (url, data = {}, config = {}) => axiosInstance.post(url, data, config),
  put: (url, data = {}, config = {}) => axiosInstance.put(url, data, config),
  patch: (url, data = {}, config = {}) =>
    axiosInstance.patch(url, data, config),
  delete: (url, config = {}) => axiosInstance.delete(url, config),

  // Auth helpers
  setAuthToken: (token) => {
    if (token) {
      axiosInstance.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${token}`;
    } else {
      delete axiosInstance.defaults.headers.common["Authorization"];
    }
  },

  clearAuthToken: () => {
    delete axiosInstance.defaults.headers.common["Authorization"];
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
  },

  getToken: () => {
    return localStorage.getItem("token") || sessionStorage.getItem("token");
  },

  getUser: () => {
    const userStr =
      localStorage.getItem("user") || sessionStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  },
};

export default axiosInstance;
