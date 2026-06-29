import React, { useMemo } from "react";
import {
  FiBarChart2,
  FiCheckCircle,
  FiDownload,
  FiFileText,
  FiPieChart,
  FiPrinter,
} from "react-icons/fi";
import DataTable from "../../tables/DataTable.jsx";
import { downloadCsv } from "../../utils/exportUtils.js";

const reportRows = [
  {
    id: "rep-1",
    report: "Monthly Attendance Compliance",
    category: "Attendance",
    owner: "Academic Office",
    period: "June 2026",
    status: "Ready",
    generated: "29 Jun 2026",
  },
  {
    id: "rep-2",
    report: "Fee Collection Summary",
    category: "Finance",
    owner: "Accounts Office",
    period: "Semester 5",
    status: "Ready",
    generated: "28 Jun 2026",
  },
  {
    id: "rep-3",
    report: "Department Performance Review",
    category: "Academics",
    owner: "Dean Office",
    period: "Q2 2026",
    status: "Draft",
    generated: "27 Jun 2026",
  },
  {
    id: "rep-4",
    report: "Placement Readiness Audit",
    category: "Placements",
    owner: "Placement Cell",
    period: "July Drive",
    status: "Review",
    generated: "26 Jun 2026",
  },
];

const reportCards = [
  {
    label: "Generated Reports",
    value: "128",
    helper: "This semester",
    icon: <FiFileText />,
  },
  {
    label: "Scheduled",
    value: "24",
    helper: "Auto-generated",
    icon: <FiBarChart2 />,
  },
  {
    label: "Pending Review",
    value: "9",
    helper: "Needs approval",
    icon: <FiPieChart />,
  },
  {
    label: "Ready",
    value: "86%",
    helper: "Export-ready reports",
    icon: <FiCheckCircle />,
  },
];

const reportTemplates = [
  "Attendance shortage report",
  "Fee pending report",
  "Student result sheet",
  "Faculty workload report",
  "Department analytics report",
  "Placement eligibility report",
];

function getStatusClass(status) {
  if (status === "Ready") return "success";
  if (status === "Review") return "warning";
  return "danger";
}

function AdminReportsPage() {
  const columns = useMemo(
    () => [
      { key: "report", header: "Report", sortable: true },
      { key: "category", header: "Category", sortable: true },
      { key: "owner", header: "Owner", sortable: true },
      { key: "period", header: "Period", sortable: true },
      { key: "generated", header: "Generated", sortable: true },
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
    downloadCsv("university-reports", reportRows, columns);
  }

  return (
    <section className="adminContentPage">
      <div className="contentPageHeader">
        <div>
          <span className="eyebrow">Institution Reports</span>
          <h1>Reports</h1>
          <p>
            Generate, review, export, and print academic, finance, attendance,
            placement, faculty, and compliance reports.
          </p>
        </div>

        <div className="contentPageActions">
          <button className="secondaryButton" type="button">
            <FiPrinter />
            Print Preview
          </button>

          <button className="primaryButton" type="button" onClick={handleExport}>
            <FiDownload />
            Export Reports
          </button>
        </div>
      </div>

      <section className="adminKpiGrid">
        {reportCards.map((item) => (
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

      <div className="dashboardWorkGrid">
        <article className="dashboardPanel">
          <div className="panelHeader compactPanelHeader">
            <div>
              <span className="eyebrow">Report Templates</span>
              <h2>Quick generate</h2>
            </div>
          </div>

          <div className="quickActionList richQuickActions">
            {reportTemplates.map((template) => (
              <button type="button" key={template}>
                <strong>{template}</strong>
                <span>Generate and export report</span>
              </button>
            ))}
          </div>
        </article>

        <article className="dashboardPanel">
          <div className="panelHeader compactPanelHeader">
            <div>
              <span className="eyebrow">Compliance</span>
              <h2>Report health</h2>
            </div>
          </div>

          <div className="queueList">
            <div>
              <span><FiCheckCircle /></span>
              <div>
                <strong>86% reports export-ready</strong>
                <small>Reviewed by department owners</small>
              </div>
              <em>Good</em>
            </div>

            <div>
              <span><FiFileText /></span>
              <div>
                <strong>9 reports pending review</strong>
                <small>Dean office approval required</small>
              </div>
              <em>Review</em>
            </div>

            <div>
              <span><FiBarChart2 /></span>
              <div>
                <strong>24 reports scheduled</strong>
                <small>Monthly automation queue</small>
              </div>
              <em>Auto</em>
            </div>
          </div>
        </article>
      </div>

      <DataTable
        title="Generated Reports"
        description="Search, sort, paginate, and export institution report records."
        columns={columns}
        rows={reportRows}
        searchableKeys={["report", "category", "owner", "period", "status"]}
        pageSize={5}
        onExport={handleExport}
      />
    </section>
  );
}

export default AdminReportsPage;