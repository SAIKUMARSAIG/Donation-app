import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
        // Here you would typically validate the token with the backend
        // For now, we'll just assume it's valid if present
        // You can decode the JWT to get user info if needed
    }
  }, [token]);

  const login = async (email, password) => {
    try {
      const response = await fetch("http://localhost:8081/api/v1/auth/authenticate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      
      if (!response.ok) throw new Error("Login failed");
      
      const data = await response.json();
      setToken(data.token);
      localStorage.setItem("token", data.token);
      setUser({ email }); // simplistic user setting
      navigate("/");
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const register = async (firstname, lastname, email, password) => {
    try {
      const response = await fetch("http://localhost:8081/api/v1/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstname, lastname, email, password }),
      });

      if (!response.ok) throw new Error("Registration failed");
      
      const data = await response.json();
      setToken(data.token);
      localStorage.setItem("token", data.token);
      setUser({ email, firstname, lastname });
      navigate("/");
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
