import { createContext, useState, useEffect } from "react";
import * as authApi from "../api/authApi";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) authApi.getMe().then((res) => setUser(res.data)).catch(() => localStorage.removeItem("token"));
  }, []);

  const login = async (data) => {
    const res = await authApi.login(data);
    localStorage.setItem("token", res.data.token);
    setUser(res.data);
  };

  const register = async (data) => {
    const res = await authApi.register(data);
    localStorage.setItem("token", res.data.token);
    setUser(res.data);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
};