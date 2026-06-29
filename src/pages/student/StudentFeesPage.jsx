import React, { memo } from "react";
import { FiAlertCircle, FiCreditCard, FiDownload, FiPieChart, FiShield } from "react-icons/fi";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const feeStats = [
  ["Total Fee", "₹56,000", "Semester VI academic fee"],
  ["Paid Fee", "₹43,600", "78% completed"],
  ["Pending Fee", "₹12,400", "Due before 10 July"],
  ["Scholarship", "₹8,000", "Merit support applied"],
];

const feeBreakdown = [
  { name: "Tuition", value: 32000, color: "#2563eb" },
  { name: "Library", value: 4500, color: "#0f766e" },
  { name: "Lab", value: 7000, color: "#f59e0b" },
  { name: "Hostel", value: 12500, color: "#7c3aed" },
];

const paymentHistory = [
  {
    receipt: "RCPT-2026-1082",
    date: "12 Jun 2026",
    mode: "UPI",
    amount: "₹21,800",
    status: "Paid",
  },
  {
    receipt: "RCPT-2026-0954",
    date: "04 Apr 2026",
    mode: "Net Banking",
    amount: "₹14,000",
    status: "Paid",
  },
  {
    receipt: "RCPT-2026-0711",
    date: "15 Feb 2026",
    mode: "Card",
    amount: "₹7,800",
    status: "Paid",
  },
];

function StudentFeesPage() {
  return (
    <div className="studentFeesPage">
      <section className="studentHeroPanel feesHero">
        <div>
          <p className="eyebrow">Finance Center</p>
          <h1 className="pageTitle">Fees and payments</h1>
          <p className="pageSubtitle">
            Review fee dues, payment history, receipt downloads, scholarship credits, and semester
            financial status.
          </p>
        </div>

        <button className="primaryActionButton" type="button">
          <FiCreditCard /> Pay Pending Fee
        </button>
      </section>

      <section className="assignmentSummaryGrid">
        {feeStats.map(([label, value, helper]) => (
          <article className="profileStatCard" key={label}>
            <FiShield />
            <span>{label}</span>
            <strong>{value}</strong>
            <p>{helper}</p>
          </article>
        ))}
      </section>

      <section className="studentDashboardGrid">
        <article className="studentPanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Breakdown</p>
              <h2 className="sectionTitle">Fee components</h2>
            </div>
            <FiPieChart className="panelIcon" />
          </div>

          <div className="feeStatusGrid">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={feeBreakdown}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={70}
                  outerRadius={105}
                  paddingAngle={5}
                >
                  {feeBreakdown.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="feeLegendList">
              {feeBreakdown.map((item) => (
                <div key={item.name}>
                  <span style={{ background: item.color }} />
                  <strong>{item.name}</strong>
                  <em>₹{item.value.toLocaleString("en-IN")}</em>
                </div>
              ))}
            </div>
          </div>
        </article>

        <article className="studentPanel dueAlertCard">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Due Alert</p>
              <h2 className="sectionTitle">Payment required</h2>
            </div>
            <FiAlertCircle className="panelIcon warningText" />
          </div>

          <div className="dueAmountBlock">
            <span>Pending amount</span>
            <strong>₹12,400</strong>
            <p>
              Please clear the pending fee before <b>10 July 2026</b> to avoid late payment charges
              and exam form restrictions.
            </p>
          </div>

          <div className="courseActions">
            <button type="button">
              <FiCreditCard /> Pay Now
            </button>
            <button type="button">
              <FiDownload /> Download Challan
            </button>
          </div>
        </article>
      </section>

      <section className="studentPanel">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Receipts</p>
            <h2 className="sectionTitle">Payment history</h2>
          </div>
          <span className="statusBadge success">3 receipts available</span>
        </div>

        <div className="responsiveTableWrap">
          <table className="enterpriseTable">
            <thead>
              <tr>
                <th>Receipt</th>
                <th>Date</th>
                <th>Payment Mode</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Receipt</th>
              </tr>
            </thead>
            <tbody>
              {paymentHistory.map((payment) => (
                <tr key={payment.receipt}>
                  <td>
                    <strong>{payment.receipt}</strong>
                    <span>Semester VI</span>
                  </td>
                  <td>{payment.date}</td>
                  <td>{payment.mode}</td>
                  <td>{payment.amount}</td>
                  <td>
                    <span className="statusBadge success">{payment.status}</span>
                  </td>
                  <td>
                    <button className="tableActionButton" type="button">
                      Download
                    </button>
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

export default memo(StudentFeesPage);