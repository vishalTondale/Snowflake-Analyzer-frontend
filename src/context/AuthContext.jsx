import React, { createContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }){
  const [token, setToken] = useState(() => localStorage.getItem("sf_token"));
  const [isAuthenticated, setAuthenticated] = useState(!!token);

  useEffect(() => {
    localStorage.setItem("sf_token", token || "");
    setAuthenticated(!!token);
  }, [token]);

  const login = (tkn) => setToken(tkn);
  const logout = () => { setToken(null); localStorage.removeItem("sf_token"); };

  return (
    <AuthContext.Provider value={{ token, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
