import React, { memo } from "react";
import {
  FiAlertTriangle,
  FiBarChart2,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiDownload,
} from "react-icons/fi";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const attendanceSummary = [
  {
    label: "Overall Attendance",
    value: "91.8%",
    helper: "Minimum required: 75%",
    icon: FiCheckCircle,
    tone: "success",
  },
  {
    label: "Classes Attended",
    value: "248",
    helper: "Out of 270 scheduled",
    icon: FiCalendar,
    tone: "primary",
  },
  {
    label: "Absences",
    value: "22",
    helper: "4 medical leaves approved",
    icon: FiClock,
    tone: "warning",
  },
  {
    label: "Risk Subjects",
    value: "01",
    helper: "Computer Networks needs attention",
    icon: FiAlertTriangle,
    tone: "danger",
  },
];

const subjects = [
  {
    subject: "Data Structures and Algorithms",
    code: "CS301",
    faculty: "Dr. Meera Iyer",
    attended: 42,
    total: 45,
    percentage: 93,
    status: "Safe",
  },
  {
    subject: "Database Management Systems",
    code: "CS302",
    faculty: "Prof. Karan Malhotra",
    attended: 39,
    total: 42,
    percentage: 92,
    status: "Safe",
  },
  {
    subject: "Operating Systems",
    code: "CS303",
    faculty: "Dr. Arvind Menon",
    attended: 37,
    total: 41,
    percentage: 90,
    status: "Safe",
  },
  {
    subject: "Computer Networks",
    code: "CS304",
    faculty: "Prof. Nandita Sen",
    attended: 31,
    total: 40,
    percentage: 77,
    status: "Warning",
  },
  {
    subject: "Software Engineering",
    code: "CS305",
    faculty: "Dr. Ananya Rao",
    attended: 44,
    total: 46,
    percentage: 96,
    status: "Excellent",
  },
];

const monthlyTrend = [
  { month: "Jan", attendance: 88 },
  { month: "Feb", attendance: 90 },
  { month: "Mar", attendance: 87 },
  { month: "Apr", attendance: 92 },
  { month: "May", attendance: 91 },
  { month: "Jun", attendance: 94 },
];

const weeklyBreakdown = [
  { day: "Mon", present: 5, absent: 0 },
  { day: "Tue", present: 4, absent: 1 },
  { day: "Wed", present: 5, absent: 0 },
  { day: "Thu", present: 4, absent: 1 },
  { day: "Fri", present: 5, absent: 0 },
  { day: "Sat", present: 3, absent: 0 },
];

function getStatusClass(status) {
  if (status === "Excellent") return "success";
  if (status === "Warning") return "high";
  return "info";
}

function StudentAttendancePage() {
  return (
    <div className="studentAttendancePage">
      <section className="studentHeroPanel attendanceHero">
        <div>
          <p className="eyebrow">Attendance Center</p>
          <h1 className="pageTitle">Attendance overview</h1>
          <p className="pageSubtitle">
            Monitor subject-wise attendance, monthly trends, and shortage risks before they become
            academic blockers.
          </p>
        </div>

        <button className="primaryActionButton" type="button">
          <FiDownload /> Download Attendance Report
        </button>
      </section>

      <section className="studentKpiGrid">
        {attendanceSummary.map((item) => {
          const Icon = item.icon;

          return (
            <article className={`studentKpiCard ${item.tone}`} key={item.label}>
              <div className="studentKpiIcon">
                <Icon />
              </div>
              <div>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
                <p>{item.helper}</p>
              </div>
            </article>
          );
        })}
      </section>

      <section className="studentDashboardGrid">
        <article className="studentPanel largePanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Monthly Trend</p>
              <h2 className="sectionTitle">Attendance movement</h2>
            </div>
            <FiBarChart2 className="panelIcon" />
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis domain={[70, 100]} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="attendance"
                stroke="#2563eb"
                strokeWidth={3}
                dot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </article>

        <article className="studentPanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">This Week</p>
              <h2 className="sectionTitle">Present vs absent</h2>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyBreakdown}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="present" fill="#16a34a" radius={[10, 10, 0, 0]} />
              <Bar dataKey="absent" fill="#f97316" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </article>
      </section>

      <section className="studentPanel">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Subject Register</p>
            <h2 className="sectionTitle">Subject-wise attendance</h2>
          </div>
          <span className="statusBadge success">5 active courses</span>
        </div>

        <div className="responsiveTableWrap">
          <table className="enterpriseTable">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Faculty</th>
                <th>Present</th>
                <th>Absent</th>
                <th>Attendance</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((subject) => (
                <tr key={subject.code}>
                  <td>
                    <strong>{subject.subject}</strong>
                    <span>{subject.code}</span>
                  </td>
                  <td>{subject.faculty}</td>
                  <td>{subject.attended}</td>
                  <td>{subject.total - subject.attended}</td>
                  <td>
                    <div className="attendanceProgress">
                      <div>
                        <span style={{ width: `${subject.percentage}%` }} />
                      </div>
                      <strong>{subject.percentage}%</strong>
                    </div>
                  </td>
                  <td>
                    <span className={`statusBadge ${getStatusClass(subject.status)}`}>
                      {subject.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default memo(StudentAttendancePage);