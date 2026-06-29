import React from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiCompass, FiHome, FiSearch } from "react-icons/fi";
import { ROUTE_PATHS } from "../../routes/routePaths";

const usefulRoutes = [
  {
    label: "Home",
    path: ROUTE_PATHS.landing,
  },
  {
    label: "Admin Login",
    path: ROUTE_PATHS.auth.adminLogin,
  },
  {
    label: "Student Login",
    path: ROUTE_PATHS.auth.studentLogin,
  },
  {
    label: "Forgot Password",
    path: ROUTE_PATHS.auth.forgotPassword,
  },
];

function NotFoundPage() {
  return (
    <main className="authShell">
      <section className="authPanel">
        <Link className="backLink" to={ROUTE_PATHS.landing}>
          <FiArrowLeft />
          Back to home
        </Link>

        <div className="authCard systemStateCard">
          <div className="authIcon">
            <FiCompass />
          </div>

          <span className="eyebrow">404 Error</span>

          <h1>Page not found.</h1>

          <p>
            The page you are looking for does not exist in this University ERP
            Portal. Use one of the verified navigation options below.
          </p>

          <div className="systemRouteList">
            {usefulRoutes.map((route) => (
              <Link to={route.path} key={route.path}>
                <FiSearch />
                <span>{route.label}</span>
              </Link>
            ))}
          </div>

          <Link className="primaryButton largeButton linkButton" to={ROUTE_PATHS.landing}>
            <FiHome />
            Return Home
          </Link>
        </div>
      </section>
    </main>
  );
}

export default NotFoundPage;