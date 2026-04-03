// src/context/AuthContext.jsx
import { createContext, useContext, useState } from "react";
import { setUserData } from "../../services/api";
import { authAPI } from "../../services/apiHelpers";
import toast from "react-hot-toast";

const AuthContext = createContext();

function normalizeUser(u) {
  if (!u) return null;
  return {
    id: u.id || u._id,
    name: u.name,
    email: u.email,
    role: u.role,
    createdAt: u.createdAt,
  };
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem("user");
      if (!stored || stored === "undefined") return null;
      return JSON.parse(stored);
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => {
    const t = localStorage.getItem("token");
    return t && t !== "undefined" ? t : null;
  });

  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("token")
  );

  const fetchUserProfile = async () => {
    try {
      const res = await authAPI.getProfile();
      if (res.data?.status && res.data.user) {
        const normalized = normalizeUser(res.data.user);
        setUser(normalized);
        setUserData(normalized);
        return { success: true, user: normalized };
      }
      return { success: false, message: res.data?.message || "Unknown error" };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || err.message,
      };
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);

      const res = await authAPI.login({ email, password });

      if (!res.data.status) {
        return { success: false, message: res.data.message };
      }

      const { token: nextToken, user: nextUser } = res.data;

      localStorage.setItem("token", nextToken);
      setToken(nextToken);

      const normalized = normalizeUser(nextUser);
      setUser(normalized);
      setUserData(normalized);

      setIsAuthenticated(true);

      return { success: true, message: res.data.message };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message,
      };
    } finally {
      setLoading(false);
    }
  };

  const signup = async (formData) => {
    try {
      setLoading(true);

      const res = await authAPI.signup(formData);

      if (!res.data.status) {
        return { success: false, message: res.data.message };
      }

      const { token: nextToken, user: nextUser } = res.data;

      localStorage.setItem("token", nextToken);
      setToken(nextToken);

      const normalized = normalizeUser(nextUser);
      setUser(normalized);
      setUserData(normalized);

      setIsAuthenticated(true);

      return { success: true, message: res.data.message };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message,
      };
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (profileData) => {
    try {
      const res = await authAPI.updateProfile(profileData);
      if (!res.data?.status) {
        return { success: false, message: res.data?.message || "Update failed" };
      }
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        setToken(res.data.token);
      }
      await fetchUserProfile();
      return { success: true, message: res.data.message };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || err.message,
      };
    }
  };

  const changePassword = async (oldPassword, newPassword) => {
    try {
      const res = await authAPI.changePassword({ oldPassword, newPassword });
      if (!res.data?.status) {
        return {
          success: false,
          message: res.data?.message || "Password change failed",
        };
      }
      return { success: true, message: res.data.message };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || err.message,
      };
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
    toast.success("Logged out successfully");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated,
        isSeller: user?.role === 2,
        isAdmin: user?.role === 3,
        login,
        signup,
        logout,
        updateProfile,
        changePassword,
        fetchUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
