import React, { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AuthContext from "./context/AuthContext";
import Login from "./auth/Login";
import Home from "./pages/Home";
import AccountAnalysis from "./pages/AccountAnalysis";
import DatabaseAnalysis from "./pages/DatabaseAnalysis";
import "./styles/App.module.css";

function PrivateRoute({ children }){
  const { isAuthenticated } = useContext(AuthContext);
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

export default function App(){
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<PrivateRoute><Home /></PrivateRoute>} />
      <Route path="/account" element={<PrivateRoute><AccountAnalysis /></PrivateRoute>} />
      <Route path="/database" element={<PrivateRoute><DatabaseAnalysis /></PrivateRoute>} />
    </Routes>
  );
}
