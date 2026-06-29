import React from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiBarChart2, FiLock, FiShield } from "react-icons/fi";
import LoginForm from "../../forms/auth/LoginForm.jsx";

function AdminLoginPage() {
  return (
    <main className="premiumAuthPage adminAuth">
      <section className="premiumAuthBrowser">
        <div className="browserChrome">
          <div className="browserDots">
            <span />
            <span />
            <span />
          </div>
          <div className="browserAddress">university-erp.edu/admin</div>
        </div>

        <div className="premiumAuthStage">
          <aside className="premiumAuthVisual adminVisual">
            <div className="authBrand">
              <div className="authLogo">U</div>
              <strong>University ERP</strong>
            </div>

            <Link className="authBackLink" to="/">
              <FiArrowLeft /> Back to Website
            </Link>

            <div className="authVisualCopy">
              <p>Administrator Workspace</p>
              <h1>Control academic operations from one secure command center.</h1>
              <span>
                Manage students, faculty, fees, attendance, reports, transport, notifications,
                analytics, and institutional workflows.
              </span>
            </div>

            <div className="authVisualStats">
              <div>
                <FiShield />
                <strong>Role Protected</strong>
                <span>Admin-only workspace</span>
              </div>
              <div>
                <FiBarChart2 />
                <strong>Live Analytics</strong>
                <span>ERP dashboards</span>
              </div>
              <div>
                <FiLock />
                <strong>Local Session</strong>
                <span>Mock secure login</span>
              </div>
            </div>
          </aside>

          <section className="premiumAuthFormCard">
            <div className="authFormIcon">
              <FiLock />
            </div>

            <p className="eyebrow">Admin Login</p>
            <h2>Welcome Back!</h2>
            <p className="authFormSubtitle">
              Sign in to manage the university ERP workspace.
            </p>

            <LoginForm role="admin" />

            <div className="authDemoHint">
              <strong>Demo credentials</strong>
              <span>admin@university.edu</span>
              <span>Admin@123</span>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

export default AdminLoginPage;