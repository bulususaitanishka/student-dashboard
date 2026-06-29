import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";
import { ROUTE_PATHS } from "./routePaths";

function ProtectedRoute({ children, allowedRoles }) {
  const location = useLocation();
  const { isAuthenticated, user, hasRole } = useAuth();

  if (!isAuthenticated) {
    return (
      <Navigate
        to={ROUTE_PATHS.auth.adminLogin}
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  if (user?.role === "admin") {
    return children;
  }

  if (!hasRole(allowedRoles)) {
    return <Navigate to={ROUTE_PATHS.system.unauthorized} replace />;
  }

  return children;
}

export default ProtectedRoute;