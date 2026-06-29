import React from "react";
import { Link } from "react-router-dom";
import { FiAlertTriangle, FiArrowLeft, FiHome, FiLock } from "react-icons/fi";
import { useAuth } from "../../contexts/AuthContext.jsx";
import { ROUTE_PATHS } from "../../routes/routePaths";

function UnauthorizedPage() {
  const { user } = useAuth();

  return (
    <main className="authShell">
      <section className="authPanel">
        <Link className="backLink" to={ROUTE_PATHS.landing}>
          <FiArrowLeft />
          Back to home
        </Link>

        <div className="authCard systemStateCard">
          <div className="authIcon warningIcon">
            <FiAlertTriangle />
          </div>

          <span className="eyebrow">Access Restricted</span>

          <h1>Unauthorized access.</h1>

          <p>
            This workspace is protected by role-based access control. Your current
            session does not have permission to open this area of the University
            ERP Portal.
          </p>

          {user ? (
            <div className="systemStateMeta">
              <FiLock />
              <span>
                Signed in as <strong>{user.name}</strong> with role{" "}
                <strong>{user.role}</strong>.
              </span>
            </div>
          ) : (
            <div className="systemStateMeta">
              <FiLock />
              <span>You are not currently signed in.</span>
            </div>
          )}

          <div className="recoveryActions">
            <Link className="primaryButton largeButton linkButton" to={ROUTE_PATHS.landing}>
              <FiHome />
              Return Home
            </Link>

            <Link className="secondaryButton largeButton linkButton" to={ROUTE_PATHS.auth.adminLogin}>
              Admin Login
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default UnauthorizedPage;