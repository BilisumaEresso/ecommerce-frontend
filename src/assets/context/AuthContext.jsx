import React, { createContext, useState, useContext, useEffect } from "react";
import { authAPI } from "../../services/apiHelpers";
import {
  setAuthToken,
  setUserData,
  getUserData,
  getAuthToken,
  logout as apiLogout,
} from "../../services/api";
import jwtDecode from "jwt-decode";

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getUserData());
  const [token, setToken] = useState(getAuthToken());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /* =========================
     INITIAL AUTH BOOTSTRAP
  ========================== */
  useEffect(() => {
    const initAuth = async () => {
      try {
        const storedToken = getAuthToken();

        if (!storedToken) return;

        setToken(storedToken);
        await fetchUserProfile();
      } catch (err) {
        console.error("Auth initialization failed:", err);
        logout();
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  /* =========================
     FETCH USER PROFILE
  ========================== */
  const fetchUserProfile = async () => {
    try {
      const response = await authAPI.getProfile();

      if (!response?.data?.status || !response.data.data) {
        throw new Error("Invalid profile response");
      }

      setUser(response.data.data);
      setUserData(response.data.data);
    } catch (error) {
      console.error("Failed to fetch user profile:", error);
      logout();
      throw error;
    }
  };

  /* =========================
     LOGIN
  ========================== */

  const login = async (email, password, rememberMe = false) => {
    try {
      setLoading(true);
      setError(null);

      const response = await authAPI.login({ email, password });
      const responseData = response.data;

      if (responseData.status) {
        const token = responseData.token;
        setAuthToken(token);
        setToken(token);

        // Decode token to get user info
        const decoded = jwtDecode(token);
        const userFromToken = {
          id: decoded.id,
          name: decoded.name,
          email: decoded.email,
          role: decoded.role,
        };

        setUser(userFromToken);
        setUserData(userFromToken);

        if (rememberMe) localStorage.setItem("rememberMe", "true");

        return {
          success: true,
          message: responseData.message || "Login successful",
          data: responseData,
        };
      }

      return {
        success: false,
        message: responseData.message || "Login failed",
      };
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "Login failed";
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     SIGNUP
     (role NOT accepted from UI)
  ========================== */
  const signup = async ({ email, password, name }) => {
    try {
      setLoading(true);
      setError(null);

      const response = await authAPI.signup({
        email,
        password,
        name,
      });

      const responseData = response.data;

      if (!responseData?.status || !responseData.token) {
        return {
          success: false,
          message: responseData?.message || "Signup failed",
        };
      }

      const userData = responseData.user ||
        responseData.data || {
          email,
          name,
          role: 1, // ✅ enforced buyer role
        };

      setAuthToken(responseData.token, true);
      setToken(responseData.token);

      setUser(userData);
      setUserData(userData);

      return {
        success: true,
        message: responseData.message || "Signup successful",
      };
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Signup failed";
      setError(errorMessage);

      return {
        success: false,
        message: errorMessage,
      };
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     UPDATE PROFILE
  ========================== */
  const updateProfile = async (profileData) => {
    try {
      setLoading(true);

      const response = await authAPI.updateProfile(profileData);
      const responseData = response.data;

      if (!responseData?.status || !responseData.data) {
        return {
          success: false,
          message: responseData?.message || "Update failed",
        };
      }

      setUser(responseData.data);
      setUserData(responseData.data);

      return {
        success: true,
        message: responseData.message,
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Update failed",
      };
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     CHANGE PASSWORD
  ========================== */
  const changePassword = async (currentPassword, newPassword) => {
    try {
      setLoading(true);

      const response = await authAPI.changePassword({
        currentPassword,
        newPassword,
      });

      const responseData = response.data;

      if (!responseData?.status) {
        return {
          success: false,
          message: responseData?.message || "Password change failed",
        };
      }

      return {
        success: true,
        message: responseData.message,
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Password change failed",
      };
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     LOGOUT
  ========================== */
  const logout = () => {
    apiLogout();
    setUser(null);
    setToken(null);
    setError(null);
    setLoading(false);
  };

  /* =========================
     AUTH HELPERS
  ========================== */
  const isAuthenticated = () => !!token && !!user;

  const value = {
    user,
    token,
    loading,
    error,

    login,
    signup,
    logout,
    updateProfile,
    changePassword,
    fetchUserProfile,

    isAuthenticated,

    // Role helpers
    isBuyer: () => user?.role === 1,
    isSeller: () => user?.role === 2,
    isAdmin: () => user?.role === 3,
    hasRole: (role) => user?.role === role,
    hasAnyRole: (roles = []) => roles.includes(user?.role),

    clearError: () => setError(null),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
