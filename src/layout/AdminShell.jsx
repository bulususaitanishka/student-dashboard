import React from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import {
  FiActivity,
  FiBarChart2,
  FiBell,
  FiBookOpen,
  FiCalendar,
  FiCreditCard,
  FiGrid,
  FiHome,
  FiLogOut,
  FiSettings,
  FiTruck,
  FiUsers,
} from "react-icons/fi";
import { useAuth } from "../contexts/AuthContext.jsx";
import { ROUTE_PATHS } from "../routes/routePaths";
import ThemeSwitcher from "../components/theme/ThemeSwitcher.jsx";

const adminNavItems = [
  { label: "Dashboard", path: ROUTE_PATHS.admin.dashboard, icon: <FiHome /> },
  { label: "Students", path: ROUTE_PATHS.admin.students, icon: <FiUsers /> },
  { label: "Faculty", path: ROUTE_PATHS.admin.faculty, icon: <FiBookOpen /> },
  { label: "Departments", path: ROUTE_PATHS.admin.departments, icon: <FiGrid /> },
  { label: "Courses", path: ROUTE_PATHS.admin.courses, icon: <FiBookOpen /> },
  { label: "Attendance", path: ROUTE_PATHS.admin.attendance, icon: <FiActivity /> },
  { label: "Fees", path: ROUTE_PATHS.admin.fees, icon: <FiCreditCard /> },
  { label: "Transport", path: ROUTE_PATHS.admin.transport, icon: <FiTruck /> },
  { label: "Reports", path: ROUTE_PATHS.admin.reports, icon: <FiBarChart2 /> },
  { label: "Analytics", path: ROUTE_PATHS.admin.analytics, icon: <FiBarChart2 /> },
  { label: "Calendar", path: ROUTE_PATHS.admin.calendar, icon: <FiCalendar /> },
  { label: "Notifications", path: ROUTE_PATHS.admin.notifications, icon: <FiBell /> },
  { label: "Settings", path: ROUTE_PATHS.admin.settings, icon: <FiSettings /> },
];

function AdminShell() {
  const { user, logout } = useAuth();

  return (
    <main className="erpWorkspace">
      <aside className="erpSidebar">
        <Link className="brandMark brandLink" to={ROUTE_PATHS.admin.dashboard}>
          <span className="brandIcon">U</span>
          <span>
            <strong>University ERP</strong>
            <small>Admin Console</small>
          </span>
        </Link>

        <nav className="erpNav" aria-label="Admin navigation">
          {adminNavItems.map((item) => (
            <NavLink
              className={({ isActive }) => (isActive ? "active" : "")}
              to={item.path}
              key={item.path}
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <button className="secondaryButton logoutButton" type="button" onClick={logout}>
          <FiLogOut />
          Logout
        </button>
      </aside>

      <section className="erpMain">
        <header className="erpTopbar">
          <div>
            <span className="eyebrow">Admin Workspace</span>
            <h1>Institution Command Center</h1>
          </div>

          <div className="topbarActions">
            <ThemeSwitcher />

            <div className="profilePill">
              <span>{user?.avatar ?? "AD"}</span>
              <div>
                <strong>{user?.name ?? "Administrator"}</strong>
                <small>{user?.title ?? "ERP Administrator"}</small>
              </div>
            </div>
          </div>
        </header>

        <Outlet />
      </section>
    </main>
  );
}

export default AdminShell;