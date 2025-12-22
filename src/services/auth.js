import { api } from "../lib/api";

export const authService = {
  // Login
  login: async (email, password, rememberMe = false) => {
    const response = await api.post("/auth/login", {
      email: email.trim().toLowerCase(),
      password,
    });

    console.log("Login response:", response);

    if (response.token) {
      // Store token
      if (rememberMe) {
        localStorage.setItem("token", response.token);
      } else {
        sessionStorage.setItem("token", response.token);
      }

      // Set auth header
      api.setAuthToken(response.token);
    }

    return response;
  },

  // Signup
  signup: async (userData) => {
    // Clean phone number - remove non-digits
    const cleanedData = {
      ...userData,
      phoneNumber: userData.phoneNumber.replace(/\D/g, ""),
      email: userData.email.trim().toLowerCase(),
    };

    const response = await api.post("/auth/signup", cleanedData);

    console.log("Signup response:", response);

    if (response.token) {
      // Store token and user
      localStorage.setItem("token", response.token);
      if (response.user) {
        localStorage.setItem("user", JSON.stringify(response.user));
      }

      // Set auth header
      api.setAuthToken(response.token);
    }

    return response;
  },

  // Logout
  logout: () => {
    api.clearAuthToken();
  },
};
