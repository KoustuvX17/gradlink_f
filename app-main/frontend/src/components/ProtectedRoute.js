import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, requiredRole = null }) => {
  const user = localStorage.getItem("user");
  const token = localStorage.getItem("token");

  // Check if user is logged in
  if (!user || !token) {
    return <Navigate to="/login" replace />;
  }

  const userData = JSON.parse(user);

  // Check if specific role is required
  if (requiredRole && userData.role !== requiredRole) {
    // Redirect to appropriate dashboard based on user's role
    if (userData.role === "student") {
      return <Navigate to="/student-dashboard" replace />;
    } else if (userData.role === "alumni") {
      return <Navigate to="/alumni-dashboard" replace />;
    } else if (userData.role === "admin") {
      return <Navigate to="/admin-dashboard" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
