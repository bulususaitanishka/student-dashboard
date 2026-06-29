import React, { memo, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiBarChart2,
  FiBell,
  FiBookOpen,
  FiCalendar,
  FiCommand,
  FiCreditCard,
  FiFileText,
  FiGrid,
  FiHelpCircle,
  FiHome,
  FiLogOut,
  FiMessageCircle,
  FiMoon,
  FiSearch,
  FiSettings,
  FiShield,
  FiUser,
  FiUsers,
} from "react-icons/fi";

const RECENT_COMMANDS_KEY = "university_erp_recent_commands";
const SESSION_KEY = "university_erp_session";

const commandGroups = [
  {
    title: "Navigation",
    commands: [
      {
        id: "home",
        label: "Open Landing Page",
        description: "Go to public university ERP homepage",
        path: "/",
        icon: FiHome,
        keywords: "home landing public",
      },
      {
        id: "admin-dashboard",
        label: "Open Admin Dashboard",
        description: "Institution command center and ERP analytics",
        path: "/admin/dashboard",
        icon: FiShield,
        keywords: "admin dashboard analytics command center",
      },
      {
        id: "student-dashboard",
        label: "Open Student Dashboard",
        description: "Student academic dashboard and overview",
        path: "/student/dashboard",
        icon: FiGrid,
        keywords: "student dashboard portal",
      },
      {
        id: "admin-login",
        label: "Admin Login",
        description: "Open administrator login page",
        path: "/login/admin",
        icon: FiShield,
        keywords: "admin login sign in",
      },
      {
        id: "student-login",
        label: "Student Login",
        description: "Open student login page",
        path: "/login/student",
        icon: FiUser,
        keywords: "student login sign in",
      },
    ],
  },
  {
    title: "Admin ERP",
    commands: [
      {
        id: "admin-students",
        label: "Manage Students",
        description: "Open student records and enrollment management",
        path: "/admin/students",
        icon: FiUsers,
        keywords: "students records enrollment admin",
      },
      {
        id: "admin-faculty",
        label: "Manage Faculty",
        description: "Open faculty records and teaching staff",
        path: "/admin/faculty",
        icon: FiUsers,
        keywords: "faculty teachers staff admin",
      },
      {
        id: "admin-attendance",
        label: "Open Attendance Admin",
        description: "Manage institution attendance operations",
        path: "/admin/attendance",
        icon: FiBarChart2,
        keywords: "attendance admin",
      },
      {
        id: "admin-fees",
        label: "Open Fee Analytics",
        description: "Open finance and fee collection dashboard",
        path: "/admin/fees",
        icon: FiCreditCard,
        keywords: "fees finance revenue admin",
      },
      {
        id: "admin-reports",
        label: "Generate Reports",
        description: "Open institutional reports and exports",
        path: "/admin/reports",
        icon: FiFileText,
        keywords: "reports export pdf csv excel admin",
      },
      {
        id: "admin-settings",
        label: "Open Admin Settings",
        description: "Configure institution preferences",
        path: "/admin/settings",
        icon: FiSettings,
        keywords: "settings admin configuration",
      },
    ],
  },
  {
    title: "Student Portal",
    commands: [
      {
        id: "student-profile",
        label: "View Student Profile",
        description: "Open student profile and academic ID",
        path: "/student/profile",
        icon: FiUser,
        keywords: "profile student id",
      },
      {
        id: "student-attendance",
        label: "View My Attendance",
        description: "Open subject-wise attendance tracking",
        path: "/student/attendance",
        icon: FiBarChart2,
        keywords: "attendance student",
      },
      {
        id: "student-courses",
        label: "View My Courses",
        description: "Open enrolled courses and syllabus",
        path: "/student/courses",
        icon: FiBookOpen,
        keywords: "courses syllabus subjects student",
      },
      {
        id: "student-assignments",
        label: "Open Assignments",
        description: "Track pending and submitted assignments",
        path: "/student/assignments",
        icon: FiFileText,
        keywords: "assignments submissions pending",
      },
      {
        id: "student-grades",
        label: "View Grades",
        description: "Open GPA, CGPA, marks, and transcript",
        path: "/student/grades",
        icon: FiBarChart2,
        keywords: "grades marks cgpa gpa transcript",
      },
      {
        id: "student-fees",
        label: "View Fees",
        description: "Open fee dues, payments, and receipts",
        path: "/student/fees",
        icon: FiCreditCard,
        keywords: "fees payment receipt",
      },
      {
        id: "student-calendar",
        label: "Open Calendar",
        description: "View exams, deadlines, and academic events",
        path: "/student/calendar",
        icon: FiCalendar,
        keywords: "calendar events exams timetable",
      },
      {
        id: "student-notifications",
        label: "View Notifications",
        description: "Open alerts, reminders, and announcements",
        path: "/student/notifications",
        icon: FiBell,
        keywords: "notifications alerts announcements",
      },
      {
        id: "student-messages",
        label: "Open Messages",
        description: "Read faculty and admin messages",
        path: "/student/messages",
        icon: FiMessageCircle,
        keywords: "messages inbox faculty admin",
      },
      {
        id: "student-help",
        label: "Open Help Center",
        description: "FAQs, support contacts, and student tickets",
        path: "/student/help",
        icon: FiHelpCircle,
        keywords: "help support ticket faq",
      },
    ],
  },
  {
    title: "Quick Actions",
    commands: [
      {
        id: "theme-settings",
        label: "Theme Settings",
        description: "Open student settings to switch theme",
        path: "/student/settings",
        icon: FiMoon,
        keywords: "theme dark light midnight settings",
      },
      {
        id: "downloads",
        label: "Download Documents",
        description: "Open hall ticket, ID card, receipts, and certificates",
        path: "/student/downloads",
        icon: FiFileText,
        keywords: "downloads hall ticket receipt id certificate",
      },
      {
        id: "logout",
        label: "Logout",
        description: "Clear current ERP session and return home",
        action: "logout",
        icon: FiLogOut,
        keywords: "logout sign out session",
      },
    ],
  },
];

function getRecentCommands() {
  try {
    return JSON.parse(localStorage.getItem(RECENT_COMMANDS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveRecentCommand(command) {
  const current = getRecentCommands().filter((item) => item.id !== command.id);
  const next = [
    {
      id: command.id,
      label: command.label,
      description: command.description,
      path: command.path,
      action: command.action,
    },
    ...current,
  ].slice(0, 6);

  localStorage.setItem(RECENT_COMMANDS_KEY, JSON.stringify(next));
}

function CommandPalette() {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [recentCommands, setRecentCommands] = useState(getRecentCommands);

  const allCommands = useMemo(
    () =>
      commandGroups.flatMap((group) =>
        group.commands.map((command) => ({
          ...command,
          group: group.title,
        }))
      ),
    []
  );

  const filteredCommands = useMemo(() => {
    const search = query.trim().toLowerCase();

    if (!search) return allCommands;

    return allCommands.filter((command) => {
      const searchable = `${command.label} ${command.description} ${command.group} ${
        command.keywords || ""
      }`.toLowerCase();

      return searchable.includes(search);
    });
  }, [allCommands, query]);

  useEffect(() => {
    function handleKeyDown(event) {
      const isCommandShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";

      if (isCommandShortcut) {
        event.preventDefault();
        setIsOpen((current) => !current);
      }

      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    setTimeout(() => inputRef.current?.focus(), 40);
    setActiveIndex(0);
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  function closePalette() {
    setIsOpen(false);
    setQuery("");
  }

  function runCommand(command) {
    saveRecentCommand(command);
    setRecentCommands(getRecentCommands());

    if (command.action === "logout") {
      localStorage.removeItem(SESSION_KEY);
      closePalette();
      navigate("/");
      return;
    }

    if (command.path) {
      closePalette();
      navigate(command.path);
    }
  }

  function handleInputKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => Math.min(current + 1, filteredCommands.length - 1));
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) => Math.max(current - 1, 0));
    }

    if (event.key === "Enter" && filteredCommands[activeIndex]) {
      event.preventDefault();
      runCommand(filteredCommands[activeIndex]);
    }
  }

  return (
    <>
      <button
        className="commandFloatingButton"
        type="button"
        aria-label="Open command palette"
        onClick={() => setIsOpen(true)}
      >
        <FiCommand />
        <span>Ctrl K</span>
      </button>

      {isOpen && (
        <div className="commandOverlay" role="presentation" onMouseDown={closePalette}>
          <section
            className="commandPalette"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="commandSearchRow">
              <FiSearch />
              <input
                ref={inputRef}
                value={query}
                type="search"
                placeholder="Search pages, students, faculty, reports, settings..."
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleInputKeyDown}
              />
              <kbd>Esc</kbd>
            </div>

            {!query && recentCommands.length > 0 && (
              <div className="commandRecentBlock">
                <p>Recent</p>
                <div>
                  {recentCommands.map((recent) => (
                    <button
                      key={recent.id}
                      type="button"
                      onClick={() => runCommand(recent)}
                    >
                      {recent.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="commandList">
              {filteredCommands.length === 0 && (
                <div className="commandEmptyState">
                  <FiSearch />
                  <strong>No command found</strong>
                  <span>Try searching dashboard, attendance, fees, reports, or settings.</span>
                </div>
              )}

              {filteredCommands.map((command, index) => {
                const Icon = command.icon || FiCommand;

                return (
                  <button
                    className={`commandItem ${activeIndex === index ? "active" : ""}`}
                    key={command.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => runCommand(command)}
                  >
                    <div className="commandItemIcon">
                      <Icon />
                    </div>

                    <div>
                      <strong>{command.label}</strong>
                      <span>{command.description}</span>
                    </div>

                    <em>{command.group}</em>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </>
  );
}

export default memo(CommandPalette);