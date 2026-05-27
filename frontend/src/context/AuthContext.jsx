import { createContext, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { authApi } from "../api/authApi";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      const token = localStorage.getItem("studysync_token");
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await authApi.getProfile();
        setUser(data.user);
      } catch (_error) {
        localStorage.removeItem("studysync_token");
      } finally {
        setLoading(false);
      }
    };

    bootstrap();
  }, []);

  const setSession = (token, nextUser) => {
    localStorage.setItem("studysync_token", token);
    setUser(nextUser);
  };

  const login = async (payload) => {
    const { data } = await authApi.login(payload);
    setSession(data.token, data.user);
    toast.success("Welcome back");
  };

  const register = async (payload) => {
    const { data } = await authApi.register(payload);
    setSession(data.token, data.user);
    toast.success("Account created");
  };

  const logout = () => {
    localStorage.removeItem("studysync_token");
    setUser(null);
    toast.success("Logged out");
  };

  const refreshProfile = async () => {
    const { data } = await authApi.getProfile();
    setUser(data.user);
  };

  const updateProfile = async (payload) => {
    const { data } = await authApi.updateProfile(payload);
    setUser(data.user);
    toast.success("Profile updated");
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
      refreshProfile,
      updateProfile
    }),
    [loading, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
