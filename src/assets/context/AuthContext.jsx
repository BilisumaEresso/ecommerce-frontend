import React, { createContext, useState, useContext, useEffect } from "react";
import { api } from "../../lib/api";
import { authService } from "../../services/auth";
import { profileService } from "../../services/profile";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize auth state
  useEffect(() => {
    const initAuth = async () => {
      try {
        const storedToken =
          localStorage.getItem("token") || sessionStorage.getItem("token");
        if (storedToken) {
          setToken(storedToken);
          api.setAuthToken(storedToken);
          await fetchUserProfile();
        }
      } catch (err) {
        console.error("Auth initialization error:", err);
        logout();
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  // Fetch user profile from API
  const fetchUserProfile = async () => {
    try {
      const response = await profileService.getUserProfile();
      if (response.user) {
        setUser(response.user);
        // Update storage
        const storage = localStorage.getItem("token")
          ? localStorage
          : sessionStorage;
        storage.setItem("user", JSON.stringify(response.user));
      }
    } catch (error) {
      console.error("Failed to fetch user profile:", error);
      // Don't logout on error - maybe token expired
    }
  };

  // Login
  const login = async (email, password, rememberMe = false) => {
    try {
      setLoading(true);
      setError(null);

      const response = await authService.login(email, password, rememberMe);

      if (response.token) {
        setToken(response.token);
        api.setAuthToken(response.token);

        // Fetch user profile after login
        await fetchUserProfile();

        return { success: true, message: response.message };
      }

      return { success: false, message: "No token received" };
    } catch (error) {
      setError(error.message || "Login failed");
      return { success: false, message: error.message };
    } finally {
      setLoading(false);
    }
  };

  // Signup
  const signup = async (userData) => {
    try {
      setLoading(true);
      setError(null);

      const response = await authService.signup(userData);

      if (response.token) {
        setToken(response.token);
        api.setAuthToken(response.token);

        if (response.user) {
          setUser(response.user);
        }

        return { success: true, message: response.message };
      }

      return { success: false, message: "No token received" };
    } catch (error) {
      setError(error.message || "Signup failed");
      return { success: false, message: error.message };
    } finally {
      setLoading(false);
    }
  };

  // Update user profile
  const updateProfile = async (profileData) => {
    try {
      setLoading(true);
      const response = await profileService.updateProfile(profileData);

      if (response.token) {
        // Update token if returned
        setToken(response.token);
        api.setAuthToken(response.token);

        // Fetch updated user data
        await fetchUserProfile();
      }

      return { success: true, message: response.message };
    } catch (error) {
      setError(error.message || "Failed to update profile");
      return { success: false, message: error.message };
    } finally {
      setLoading(false);
    }
  };

  // Change password
  const changePassword = async (oldPassword, newPassword) => {
    try {
      setLoading(true);
      const response = await profileService.changePassword(
        oldPassword,
        newPassword
      );
      return { success: true, message: response.message };
    } catch (error) {
      setError(error.message || "Failed to change password");
      return { success: false, message: error.message };
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = () => {
    authService.logout();
    setUser(null);
    setToken(null);
    setError(null);
  };

  // Check if authenticated
  const isAuthenticated = () => {
    return !!token;
  };

  // Add to the value object:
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
    // Role helper functions
    isBuyer: () => user?.role === 1,
    isSeller: () => user?.role === 2,
    isAdmin: () => user?.role === 3,

    // Check specific role
    hasRole: (role) => user?.role === role,

    // Check multiple roles
    hasAnyRole: (roles) => roles.includes(user?.role),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
