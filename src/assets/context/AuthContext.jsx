// src/context/AuthContext.jsx
import { createContext, useContext, useState } from "react";
import { setUserData } from "../../services/api";
import { authAPI } from "../../services/apiHelpers";
import toast from "react-hot-toast";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(!!token);

  const login = async (email, password) => {
    try {
      setLoading(true);

      const res = await authAPI.login({ email, password });

      if (!res.data.status) {
        return { success: false, message: res.data.message };
      }

      const { token, user } = res.data;

      // store token
      localStorage.setItem("token", token);
      setToken(token);

      // store user
      setUser(user);
      setUserData(user);

      setIsAuthenticated(true);

      return { success: true, message: res.data.message };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message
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

      const { token, user } = res.data;

      // store token
      localStorage.setItem("token", token);
      setToken(token);

      // store user
      setUser(user);
      setUserData(user);

      setIsAuthenticated(true);

      return { success: true,message:res.data.message };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message,
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
    toast.success("Logged out successfully")
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
