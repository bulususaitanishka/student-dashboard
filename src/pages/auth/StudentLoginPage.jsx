import React from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiAward, FiBookOpen, FiCalendar, FiUser } from "react-icons/fi";
import LoginForm from "../../forms/auth/LoginForm.jsx";

function StudentLoginPage() {
  return (
    <main className="premiumAuthPage studentAuth">
      <section className="premiumAuthBrowser">
        <div className="browserChrome">
          <div className="browserDots">
            <span />
            <span />
            <span />
          </div>
          <div className="browserAddress">university-erp.edu/student</div>
        </div>

        <div className="premiumAuthStage">
          <aside className="premiumAuthVisual studentVisual">
            <div className="authBrand">
              <div className="authLogo">U</div>
              <strong>University ERP</strong>
            </div>

            <Link className="authBackLink" to="/">
              <FiArrowLeft /> Back to Website
            </Link>

            <div className="authVisualCopy">
              <p>Student Portal</p>
              <h1>Your academic life, organized in one secure workspace.</h1>
              <span>
                Access courses, attendance, grades, assignments, fees, library, downloads,
                notifications, messages, and academic support.
              </span>
            </div>

            <div className="authVisualStats">
              <div>
                <FiBookOpen />
                <strong>Courses</strong>
                <span>Subjects and syllabus</span>
              </div>
              <div>
                <FiCalendar />
                <strong>Schedule</strong>
                <span>Events and exams</span>
              </div>
              <div>
                <FiAward />
                <strong>Results</strong>
                <span>Grades and CGPA</span>
              </div>
            </div>
          </aside>

          <section className="premiumAuthFormCard">
            <div className="authFormIcon">
              <FiUser />
            </div>

            <p className="eyebrow">Student Login</p>
            <h2>Welcome Back!</h2>
            <p className="authFormSubtitle">
              Sign in to continue to your student portal.
            </p>

            <LoginForm role="student" />

            <div className="authDemoHint">
              <strong>Demo credentials</strong>
              <span>student@university.edu</span>
              <span>Student@123</span>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

export default StudentLoginPage;