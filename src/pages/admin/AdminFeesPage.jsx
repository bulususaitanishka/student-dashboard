import React, { useMemo } from "react";
import { FiAlertTriangle, FiCheckCircle, FiCreditCard, FiDownload, FiRefreshCw } from "react-icons/fi";
import TrendChart from "../../charts/TrendChart.jsx";
import { revenueTrend } from "../../data/universityData";
import DataTable from "../../tables/DataTable.jsx";
import { downloadCsv } from "../../utils/exportUtils.js";

const feeRows = [
  {
    id: "fee-1",
    invoice: "INV-2026-1001",
    student: "Aarav Mehta",
    department: "Computer Science and Engineering",
    total: 148000,
    paid: 135500,
    pending: 12500,
    dueDate: "05 Jul 2026",
    status: "Pending",
  },
  {
    id: "fee-2",
    invoice: "INV-2026-1002",
    student: "Nisha Verma",
    department: "Electronics and Communication",
    total: 142000,
    paid: 142000,
    pending: 0,
    dueDate: "Paid",
    status: "Paid",
  },
  {
    id: "fee-3",
    invoice: "INV-2026-1003",
    student: "Rohan Nair",
    department: "Mechanical Engineering",
    total: 138000,
    paid: 94800,
    pending: 43200,
    dueDate: "30 Jun 2026",
    status: "Overdue",
  },
  {
    id: "fee-4",
    invoice: "INV-2026-1004",
    student: "Sara Thomas",
    department: "School of Management",
    total: 162000,
    paid: 143500,
    pending: 18500,
    dueDate: "12 Jul 2026",
    status: "Pending",
  },
];

const feeStats = [
  {
    label: "Total Demand",
    value: "₹8.42Cr",
    helper: "Current semester",
    icon: <FiCreditCard />,
  },
  {
    label: "Collected",
    value: "₹7.86Cr",
    helper: "93.3% collection",
    icon: <FiCheckCircle />,
  },
  {
    label: "Pending",
    value: "₹56L",
    helper: "286 students",
    icon: <FiAlertTriangle />,
  },
  {
    label: "Overdue",
    value: "₹12.4L",
    helper: "38 invoices",
    icon: <FiAlertTriangle />,
  },
];

function formatCurrency(value) {
  return `₹${Number(value).toLocaleString("en-IN")}`;
}

function getStatusClass(status) {
  if (status === "Paid") {
    return "success";
  }

  if (status === "Overdue") {
    return "danger";
  }

  return "warning";
}

function AdminFeesPage() {
  const columns = useMemo(
    () => [
      { key: "invoice", header: "Invoice", sortable: true },
      { key: "student", header: "Student", sortable: true },
      { key: "department", header: "Department", sortable: true },
      {
        key: "total",
        header: "Total",
        sortable: true,
        render: formatCurrency,
      },
      {
        key: "paid",
        header: "Paid",
        sortable: true,
        render: formatCurrency,
      },
      {
        key: "pending",
        header: "Pending",
        sortable: true,
        render: formatCurrency,
      },
      { key: "dueDate", header: "Due Date", sortable: true },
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
    downloadCsv("fees-report", feeRows, columns);
  }

  return (
    <section className="adminContentPage">
      <div className="contentPageHeader">
        <div>
          <span className="eyebrow">Finance Management</span>
          <h1>Fees</h1>
          <p>
            Track invoices, paid fees, pending dues, overdue payments, receipts,
            and semester-wise financial collection.
          </p>
        </div>

        <div className="contentPageActions">
          <button className="secondaryButton" type="button">
            <FiRefreshCw />
            Sync Payments
          </button>

          <button className="primaryButton" type="button" onClick={handleExport}>
            <FiDownload />
            Export Fees
          </button>
        </div>
      </div>

      <section className="adminKpiGrid">
        {feeStats.map((item) => (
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
          title="Revenue Collection"
          description="Monthly collected revenue in crores."
          labels={revenueTrend.map((item) => item.month)}
          values={revenueTrend.map((item) => item.revenue)}
          datasetLabel="Revenue Cr"
          type="bar"
          color="#059669"
        />

        <article className="dashboardPanel">
          <div className="panelHeader compactPanelHeader">
            <div>
              <span className="eyebrow">Due Alerts</span>
              <h2>Collection risk</h2>
            </div>
          </div>

          <div className="queueList">
            <div>
              <span><FiAlertTriangle /></span>
              <div>
                <strong>38 overdue invoices</strong>
                <small>Immediate reminders recommended</small>
              </div>
              <em>High</em>
            </div>

            <div>
              <span><FiCreditCard /></span>
              <div>
                <strong>₹56L pending collection</strong>
                <small>Across 286 student accounts</small>
              </div>
              <em>Medium</em>
            </div>

            <div>
              <span><FiCheckCircle /></span>
              <div>
                <strong>93.3% fee collection complete</strong>
                <small>Finance target on track</small>
              </div>
              <em>Good</em>
            </div>
          </div>
        </article>
      </div>

      <DataTable
        title="Fee Records"
        description="Search, sort, paginate, and export student fee invoices."
        columns={columns}
        rows={feeRows}
        searchableKeys={["invoice", "student", "department", "status"]}
        pageSize={5}
        onExport={handleExport}
      />
    </section>
  );
}

export default AdminFeesPage;