import React from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import {
  FiAward,
  FiBell,
  FiBookOpen,
  FiCalendar,
  FiCreditCard,
  FiDownload,
  FiHelpCircle,
  FiHome,
  FiLogOut,
  FiMessageSquare,
  FiSettings,
  FiUser,
} from "react-icons/fi";
import ThemeSwitcher from "../components/theme/ThemeSwitcher.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";
import { ROUTE_PATHS } from "../routes/routePaths";

const studentNavItems = [
  { label: "Dashboard", path: ROUTE_PATHS.student.dashboard, icon: <FiHome /> },
  { label: "Profile", path: ROUTE_PATHS.student.profile, icon: <FiUser /> },
  { label: "Attendance", path: ROUTE_PATHS.student.attendance, icon: <FiCalendar /> },
  { label: "Courses", path: ROUTE_PATHS.student.courses, icon: <FiBookOpen /> },
  { label: "Assignments", path: ROUTE_PATHS.student.assignments, icon: <FiBookOpen /> },
  { label: "Grades", path: ROUTE_PATHS.student.grades, icon: <FiAward /> },
  { label: "Fees", path: ROUTE_PATHS.student.fees, icon: <FiCreditCard /> },
  { label: "Library", path: ROUTE_PATHS.student.library, icon: <FiBookOpen /> },
  { label: "Downloads", path: ROUTE_PATHS.student.downloads, icon: <FiDownload /> },
  { label: "Notifications", path: ROUTE_PATHS.student.notifications, icon: <FiBell /> },
  { label: "Messages", path: ROUTE_PATHS.student.messages, icon: <FiMessageSquare /> },
  { label: "Settings", path: ROUTE_PATHS.student.settings, icon: <FiSettings /> },
  { label: "Help", path: ROUTE_PATHS.student.help, icon: <FiHelpCircle /> },
];

function StudentShell() {
  const { user, logout } = useAuth();

  return (
    <main className="erpWorkspace studentWorkspace">
      <aside className="erpSidebar">
        <Link className="brandMark brandLink" to={ROUTE_PATHS.student.dashboard}>
          <span className="brandIcon">U</span>
          <span>
            <strong>University ERP</strong>
            <small>Student Portal</small>
          </span>
        </Link>

        <nav className="erpNav" aria-label="Student navigation">
          {studentNavItems.map((item) => (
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
            <span className="eyebrow">Student Workspace</span>
            <h1>Academic Portal</h1>
          </div>

          <div className="topbarActions">
            <ThemeSwitcher />

            <div className="profilePill">
              <span>{user?.avatar ?? "ST"}</span>
              <div>
                <strong>{user?.name ?? "Student"}</strong>
                <small>{user?.title ?? "Student Portal"}</small>
              </div>
            </div>
          </div>
        </header>

        <Outlet />
      </section>
    </main>
  );
}

export default StudentShell;