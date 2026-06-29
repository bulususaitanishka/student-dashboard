import React, { useMemo } from "react";
import { FiAlertTriangle, FiCheckCircle, FiDownload, FiRefreshCw, FiUsers } from "react-icons/fi";
import TrendChart from "../../charts/TrendChart.jsx";
import { attendanceTrend } from "../../data/universityData.js";
import DataTable from "../../tables/DataTable.jsx";
import { downloadCsv } from "../../utils/exportUtils.js";

const attendanceRows = [
  {
    id: "att-1",
    department: "Computer Science and Engineering",
    present: 2634,
    absent: 206,
    percentage: 92.7,
    shortage: 42,
    status: "Healthy",
  },
  {
    id: "att-2",
    department: "Electronics and Communication",
    present: 1962,
    absent: 228,
    percentage: 89.5,
    shortage: 36,
    status: "Watch",
  },
  {
    id: "att-3",
    department: "Mechanical Engineering",
    present: 1598,
    absent: 282,
    percentage: 85,
    shortage: 64,
    status: "Watch",
  },
  {
    id: "att-4",
    department: "School of Management",
    present: 1158,
    absent: 82,
    percentage: 93.4,
    shortage: 18,
    status: "Healthy",
  },
];

const attendanceStats = [
  {
    label: "Today Present",
    value: "7,352",
    helper: "Across all departments",
    icon: <FiCheckCircle />,
  },
  {
    label: "Absent",
    value: "798",
    helper: "Marked till 11:30 AM",
    icon: <FiUsers />,
  },
  {
    label: "Shortage Cases",
    value: "160",
    helper: "Below 75%",
    icon: <FiAlertTriangle />,
  },
  {
    label: "Average",
    value: "91.8%",
    helper: "Institution attendance",
    icon: <FiCheckCircle />,
  },
];

function getStatusClass(status) {
  return status === "Healthy" ? "success" : "warning";
}

function AdminAttendancePage() {
  const columns = useMemo(
    () => [
      { key: "department", header: "Department", sortable: true },
      { key: "present", header: "Present", sortable: true },
      { key: "absent", header: "Absent", sortable: true },
      {
        key: "percentage",
        header: "Attendance",
        sortable: true,
        render: (value) => `${value}%`,
      },
      { key: "shortage", header: "Shortage Cases", sortable: true },
      {
        key: "status",
        header: "Status",
        sortable: true,
        render: (value) => <span className={`statusBadge ${getStatusClass(value)}`}>{value}</span>,
      },
    ],
    []
  );

  function handleExport() {
    downloadCsv("attendance-report", attendanceRows, columns);
  }

  return (
    <section className="adminContentPage">
      <div className="contentPageHeader">
        <div>
          <span className="eyebrow">Attendance Operations</span>
          <h1>Attendance</h1>
          <p>
            Monitor daily attendance, department-wise shortages, present/absent
            counts, and compliance alerts across the university.
          </p>
        </div>

        <div className="contentPageActions">
          <button className="secondaryButton" type="button">
            <FiRefreshCw />
            Sync Devices
          </button>

          <button className="primaryButton" type="button" onClick={handleExport}>
            <FiDownload />
            Export Report
          </button>
        </div>
      </div>

      <section className="adminKpiGrid">
        {attendanceStats.map((item) => (
          <article className="adminKpiCard" key={item.label}>
            <span className="adminKpiIcon">{item.icon}</span>
            <div>
              <small>{item.label}</small>
              <strong>{item.value}</strong>
              <p>{item.helper}</p>
            </div>
          </article>
        ))}
      </section>

      <div className="analyticsGrid">
        <TrendChart
          title="Monthly Attendance"
          description="Attendance percentage trend for the current semester."
          labels={attendanceTrend.map((item) => item.month)}
          values={attendanceTrend.map((item) => item.attendance)}
          datasetLabel="Attendance %"
          color="#2563eb"
        />

        <article className="dashboardPanel">
          <div className="panelHeader compactPanelHeader">
            <div>
              <span className="eyebrow">Alerts</span>
              <h2>Attendance Risk</h2>
            </div>
          </div>

          <div className="queueList">
            <div>
              <span><FiAlertTriangle /></span>
              <div>
                <strong>64 mechanical students below 75%</strong>
                <small>Mentor intervention required</small>
              </div>
              <em>High</em>
            </div>

            <div>
              <span><FiAlertTriangle /></span>
              <div>
                <strong>36 ECE shortage cases</strong>
                <small>Notify department coordinator</small>
              </div>
              <em>Medium</em>
            </div>

            <div>
              <span><FiCheckCircle /></span>
              <div>
                <strong>CSE biometric sync completed</strong>
                <small>Last sync 8 minutes ago</small>
              </div>
              <em>Done</em>
            </div>
          </div>
        </article>
      </div>

      <DataTable
        title="Department Attendance"
        description="Search, sort, paginate, and export department-wise attendance records."
        columns={columns}
        rows={attendanceRows}
        searchableKeys={["department", "status"]}
        pageSize={5}
        onExport={handleExport}
      />
    </section>
  );
}

export default AdminAttendancePage;