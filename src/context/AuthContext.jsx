import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

const isTokenExpired = (token) => {
  if (!token) return true;

  try {
    const parts = token.split(".");
    if (parts.length !== 3) return true;

    const payload = JSON.parse(atob(parts[1]));

    if (!payload.exp) return false;

    const now = Math.floor(Date.now() / 1000);
    return payload.exp <= now + 30;
  } catch {
    return true;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      console.log("Auth loading timeout reached");
      setLoading(false);
    }, 3000);

    const initAuth = () => {
      try {
        const savedToken = localStorage.getItem("accessToken");
        const savedUser = localStorage.getItem("user");

        if (savedToken && savedUser) {
          try {
            if (isTokenExpired(savedToken)) {
              console.log("Token expired, clearing auth");
              localStorage.removeItem("accessToken");
              localStorage.removeItem("user");
              setUser(null);
              setToken(null);
              setLoading(false);
              return;
            }

            const parsedUser = JSON.parse(savedUser);
            setToken(savedToken);
            setUser(parsedUser);
          } catch (error) {
            console.error("Error parsing saved user data:", error);
            localStorage.removeItem("accessToken");
            localStorage.removeItem("user");
          }
        }
      } catch (error) {
        console.error("Auth initialization error:", error);
      } finally {
        setLoading(false);
        clearTimeout(timeoutId);
      }
    };

    initAuth();

    return () => clearTimeout(timeoutId);
  }, []);

  const login = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    localStorage.setItem("accessToken", authToken);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  const isAuthenticated = () => {
    if (!token || !user) return false;
    return !isTokenExpired(token);
  };

  const value = {
    user,
    token,
    loading,
    login,
    logout,
    isAuthenticated,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
