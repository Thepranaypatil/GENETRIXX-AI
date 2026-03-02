import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../configs/api";
import toast from "react-hot-toast";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  /* ---------------- SIGN UP ---------------- */
  const signUp = async ({ name, email, password }) => {
    try {
      const { data } = await api.post("/api/auth/register", {
        name,
        email,
        password,
      });

      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      if (data.user) {
        setUser(data.user);
        setIsLoggedIn(true);
      }

      toast.success(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Signup failed");
    }
  };

  /* ---------------- LOGIN ---------------- */
  const login = async ({ email, password }) => {
    try {
      const { data } = await api.post("/api/auth/login", {
        email,
        password,
      });

      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      if (data.user) {
        setUser(data.user);
        setIsLoggedIn(true);
      }

      toast.success(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Invalid email or password");
    }
  };

  /* ---------------- LOGOUT ---------------- */
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setIsLoggedIn(false);
    toast.success("Logged out successfully");
  };

  /* ---------------- VERIFY USER ---------------- */
  const fetchUser = async () => {
    try {
      const { data } = await api.get("/api/auth/verify");

      if (data.user) {
        setUser(data.user);
        setIsLoggedIn(true);
      }
    } catch {
      logout();
    }
  };

  /* ---------------- ON APP LOAD ---------------- */
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      fetchUser();
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn,
        login,
        signUp,
        logout,
        fetchUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
