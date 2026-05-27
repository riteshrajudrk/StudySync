import { createContext, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { authApi } from "../api/authApi";

const AuthContext = createContext(null);

const getErrorMessage = (error, fallbackMessage) => error?.response?.data?.message || fallbackMessage;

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
    try {
      const { data } = await authApi.login(payload);
      setSession(data.token, data.user);
      toast.success("Welcome back");
      return data;
    } catch (error) {
      const message = getErrorMessage(error, "Unable to log in");
      toast.error(message);
      throw new Error(message);
    }
  };

  const register = async (payload) => {
    try {
      const { data } = await authApi.register(payload);
      setSession(data.token, data.user);
      toast.success("Account created");
      return data;
    } catch (error) {
      const message = getErrorMessage(error, "Unable to create account");
      toast.error(message);
      throw new Error(message);
    }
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
    try {
      const { data } = await authApi.updateProfile(payload);
      setUser(data.user);
      toast.success("Profile updated");
      return data;
    } catch (error) {
      const message = getErrorMessage(error, "Unable to update profile");
      toast.error(message);
      throw new Error(message);
    }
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
