import React, { memo } from "react";
import { FiAward, FiBarChart2, FiDownload, FiStar, FiTrendingUp } from "react-icons/fi";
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

const gradeStats = [
  ["Current GPA", "8.84", "Semester VI performance"],
  ["CGPA", "8.72", "+0.18 from last semester"],
  ["Top Subject", "DBMS", "91 marks"],
  ["Credits Earned", "124", "Out of 180 credits"],
];

const marks = [
  { subject: "Data Structures", code: "CS301", internal: 28, external: 58, total: 86, grade: "A" },
  { subject: "Database Systems", code: "CS302", internal: 30, external: 61, total: 91, grade: "A+" },
  { subject: "Operating Systems", code: "CS303", internal: 27, external: 55, total: 82, grade: "A" },
  { subject: "Computer Networks", code: "CS304", internal: 25, external: 57, total: 82, grade: "A" },
  { subject: "Software Engineering", code: "CS305", internal: 29, external: 64, total: 93, grade: "A+" },
];

const semesterTrend = [
  { semester: "I", gpa: 8.1 },
  { semester: "II", gpa: 8.3 },
  { semester: "III", gpa: 8.5 },
  { semester: "IV", gpa: 8.54 },
  { semester: "V", gpa: 8.66 },
  { semester: "VI", gpa: 8.84 },
];

function StudentGradesPage() {
  return (
    <div className="studentGradesPage">
      <section className="studentHeroPanel gradesHero">
        <div>
          <p className="eyebrow">Academic Results</p>
          <h1 className="pageTitle">Grades and semester results</h1>
          <p className="pageSubtitle">
            Review GPA, CGPA, marks distribution, subject grades, semester progress, and transcript
            readiness.
          </p>
        </div>

        <button className="primaryActionButton" type="button">
          <FiDownload /> Download Transcript
        </button>
      </section>

      <section className="assignmentSummaryGrid">
        {gradeStats.map(([label, value, helper]) => (
          <article className="profileStatCard" key={label}>
            <FiAward />
            <span>{label}</span>
            <strong>{value}</strong>
            <p>{helper}</p>
          </article>
        ))}
      </section>

      <section className="studentDashboardGrid">
        <article className="studentPanel largePanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Semester Trend</p>
              <h2 className="sectionTitle">GPA growth</h2>
            </div>
            <FiTrendingUp className="panelIcon" />
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={semesterTrend}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="semester" />
              <YAxis domain={[7, 10]} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="gpa"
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
              <p className="eyebrow">Marks Distribution</p>
              <h2 className="sectionTitle">Subject scores</h2>
            </div>
            <FiBarChart2 className="panelIcon" />
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={marks}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="code" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="total" fill="#0f766e" radius={[12, 12, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </article>
      </section>

      <section className="studentPanel">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Result Sheet</p>
            <h2 className="sectionTitle">Subject-wise marks</h2>
          </div>
          <span className="statusBadge success">Result published</span>
        </div>

        <div className="responsiveTableWrap">
          <table className="enterpriseTable">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Internal</th>
                <th>External</th>
                <th>Total</th>
                <th>Grade</th>
                <th>Remark</th>
              </tr>
            </thead>
            <tbody>
              {marks.map((item) => (
                <tr key={item.code}>
                  <td>
                    <strong>{item.subject}</strong>
                    <span>{item.code}</span>
                  </td>
                  <td>{item.internal}/30</td>
                  <td>{item.external}/70</td>
                  <td>{item.total}/100</td>
                  <td>
                    <span className="gradeBadge">
                      <FiStar /> {item.grade}
                    </span>
                  </td>
                  <td>{item.total >= 90 ? "Outstanding" : "Strong performance"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default memo(StudentGradesPage);