import React from "react";
import { Navigate } from "react-router-dom";

// children = the component/page to protect
const ProtectedRoutes = ({ children }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    // user is not logged in, redirect to login
    return <Navigate to="/login" replace />;
  }

  // user is logged in, allow access
  return children;
};

export default ProtectedRoutes;
