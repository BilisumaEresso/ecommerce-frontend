import React, { createContext, useState, useContext, useEffect } from "react";
import { authAPI } from "../../services/apiHelpers";
import {
  setAuthToken,
  setUserData,
  getUserData,
  getAuthToken,
  logout as apiLogout,
} from "../../services/api";

const AuthContext = createContext();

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

  // Initialize auth state
  useEffect(() => {
    const initAuth = async () => {
      try {
        const storedToken = getAuthToken();
        if (storedToken) {
          setToken(storedToken);
          await fetchUserProfile();
        }
      } catch (err) {
        console.error("Auth initialization error:", err);
        apiLogout();
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  // Fetch user profile
  const fetchUserProfile = async () => {
    try {
      const response = await authAPI.getProfile();
      if (response.data.status) {
        setUser(response.data.data);
        setUserData(response.data.data);
      }
    } catch (error) {
      console.error("Failed to fetch user profile:", error);
    }
  };

  // Login
  // Login function in AuthContext.jsx - Update this part:
  const login = async (email, password, rememberMe = false) => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiHelper.login({ email, password });
      const responseData = response.data; // This is the response from your API

      if (responseData.status) {
        const { token, user } = responseData; // Token is directly in responseData

        // If user object is separate or in data field
        const userData = responseData.user ||
          responseData.data || {
            email,
            role: 3, // Default role from your token
          };

        // Set token
        setAuthToken(token);
        setToken(token);

        // Set user data
        setUser(userData);
        setUserData(userData);

        // Handle remember me
        if (rememberMe) {
          localStorage.setItem("rememberMe", "true");
        }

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
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Login failed";
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage,
      };
    } finally {
      setLoading(false);
    }
  };

  // Also update signup function similarly:
  const signup = async (userData) => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiHelper.signup(userData);
      const responseData = response.data;

      if (responseData.status) {
        const { token, user } = responseData;

        const userDataObj = responseData.user ||
          responseData.data || {
            email: userData.email,
            name: userData.name,
            role: userData.role || 1,
          };

        setAuthToken(token);
        setToken(token);
        setUser(userDataObj);
        setUserData(userDataObj);

        return {
          success: true,
          message: responseData.message || "Signup successful",
          data: responseData,
        };
      }

      return {
        success: false,
        message: responseData.message || "Signup failed",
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

  // Update profile
  const updateProfile = async (profileData) => {
    try {
      setLoading(true);
      const response = await authAPI.updateProfile(profileData);
      const responseData = response.data;

      if (responseData.status) {
        setUser(responseData.data);
        setUserData(responseData.data);
        return {
          success: true,
          message: responseData.message,
          data: responseData.data,
        };
      }

      return {
        success: false,
        message: responseData.message || "Update failed",
      };
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Update failed";
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Change password
  const changePassword = async (currentPassword, newPassword) => {
    try {
      setLoading(true);
      const response = await authAPI.changePassword({
        currentPassword,
        newPassword,
      });
      const responseData = response.data;

      if (responseData.status) {
        return { success: true, message: responseData.message };
      }

      return {
        success: false,
        message: responseData.message || "Password change failed",
      };
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Password change failed";
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = () => {
    apiLogout();
    setUser(null);
    setToken(null);
    setError(null);
  };

  // Check if authenticated
  const isAuthenticated = () => {
    return !!token && !!user;
  };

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
    isAuthenticated: isAuthenticated(),

    // Role helpers
    isBuyer: () => user?.role === 1,
    isSeller: () => user?.role === 2,
    isAdmin: () => user?.role === 3,
    hasRole: (role) => user?.role === role,
    hasAnyRole: (roles) => roles.includes(user?.role),

    // Clear error
    clearError: () => setError(null),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
