import React from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiBarChart2,
  FiBookOpen,
  FiCalendar,
  FiCheckCircle,
  FiCreditCard,
  FiGrid,
  FiLayers,
  FiUsers,
} from "react-icons/fi";
import ThemeSwitcher from "../../components/theme/ThemeSwitcher.jsx";

const modules = [
  { label: "Student Records", icon: FiUsers },
  { label: "Academics", icon: FiBookOpen },
  { label: "Attendance", icon: FiCheckCircle },
  { label: "Fees", icon: FiCreditCard },
  { label: "Analytics", icon: FiBarChart2 },
  { label: "Calendar", icon: FiCalendar },
];

const previewRows = [
  ["CSE-1042", "Tanishka Sharma", "91.8%", "₹12,400", "Active"],
  ["ECE-0921", "Arjun Menon", "88.4%", "₹0", "Active"],
  ["ME-0837", "Riya Kapoor", "94.1%", "₹6,800", "Review"],
];

function LandingPage() {
  return (
    <main className="saasHomePage">
      <section className="saasMonitor">
        <div className="saasTopNav">
          <Link className="saasBrand" to="/">
            <span>U</span>
            <strong>University ERP</strong>
          </Link>

          <nav className="saasNavLinks" aria-label="Landing navigation">
            <a href="#modules">Modules</a>
            <a href="#preview">Preview</a>
            <a href="#analytics">Analytics</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="saasNavActions">
            <ThemeSwitcher />
            <Link to="/login/student">Student</Link>
            <Link to="/login/admin">Admin</Link>
          </div>
        </div>

        <div className="saasHeroContent">
          <div className="floatingTag floatingTagLeft">Smart ERP</div>
          <div className="floatingTag floatingTagRight">AI Assistant</div>

          <p className="saasEyebrow">Enterprise University Platform</p>
          <h1>Make your university systematic and easy to manage.</h1>
          <p>
            A premium React ERP portal for academic operations, student
            services, finance, attendance, reports, communication, and
            institutional analytics.
          </p>

          <div className="saasHeroActions">
            <Link className="saasPrimaryButton" to="/login/admin">
              Request a Demo <FiArrowRight />
            </Link>
            <Link className="saasSecondaryButton" to="/login/student">
              Open Student Portal
            </Link>
          </div>

          <div className="saasModuleTabs" id="modules">
            {modules.map((module) => {
              const Icon = module.icon;

              return (
                <div key={module.label}>
                  <Icon />
                  <span>{module.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        <section className="saasDashboardPreview publicPreview" id="preview">
          <div className="saasPreviewToolbar">
            <div>
              <span />
              <span />
              <span />
            </div>
            <strong>University ERP Module Preview</strong>
            <em>Public View</em>
          </div>

          <div className="publicModulePreviewGrid">
            <article>
              <FiUsers />
              <strong>Student Lifecycle</strong>
              <span>
                Admissions, profiles, enrollment, academic records, and student
                services.
              </span>
            </article>
            <article>
              <FiBookOpen />
              <strong>Academic Management</strong>
              <span>
                Departments, courses, faculty allocation, timetables, and exams.
              </span>
            </article>
            <article>
              <FiCreditCard />
              <strong>Finance Operations</strong>
              <span>
                Fee workflows, receipts, reminders, concessions, and payment
                tracking.
              </span>
            </article>
            <article>
              <FiBarChart2 />
              <strong>Institution Analytics</strong>
              <span>
                Executive dashboards, trends, operational reports, and
                export-ready insights.
              </span>
            </article>
          </div>

          <div className="publicWorkflowPreview">
            <div>
              <span>01</span>
              <strong>Authenticate</strong>
            </div>
            <i />
            <div>
              <span>02</span>
              <strong>Select Role</strong>
            </div>
            <i />
            <div>
              <span>03</span>
              <strong>Access Modules</strong>
            </div>
            <i />
            <div>
              <span>04</span>
              <strong>Generate Reports</strong>
            </div>
          </div>
        </section>
      </section>

      <div className="saasMonitorStand" />

      <section className="saasFeatureStrip" id="analytics">
        <article>
          <FiGrid />
          <strong>ERP Modules</strong>
          <span>
            Admin, student, academic, finance, reports, library, and
            communication workflows.
          </span>
        </article>
        <article>
          <FiBarChart2 />
          <strong>Live Analytics</strong>
          <span>
            KPI cards, charts, dashboard insights, command palette, and
            export-ready reports.
          </span>
        </article>
        <article>
          <FiLayers />
          <strong>Theme System</strong>
          <span>
            Light, dark, university, midnight, emerald, royal, minimal, and
            accessibility themes.
          </span>
        </article>
      </section>
    </main>
  );
}

export default LandingPage;
