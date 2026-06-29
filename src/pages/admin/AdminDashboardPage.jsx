import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiActivity,
  FiAlertTriangle,
  FiBookOpen,
  FiCheckCircle,
  FiClock,
  FiDollarSign,
  FiDownload,
  FiRefreshCw,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";
import TrendChart from "../../charts/TrendChart.jsx";
import {
  attendanceTrend,
  dashboardSummary,
  recentActivities,
  revenueTrend,
} from "../../data/universityData";
import { ROUTE_PATHS } from "../../routes/routePaths";

const adminKpis = [
  {
    key: "students",
    label: "Total Students",
    value: "18,420",
    change: "+8.4%",
    helper: "1,240 new admissions",
    icon: <FiUsers />,
    route: ROUTE_PATHS.admin.students,
  },
  {
    key: "faculty",
    label: "Faculty",
    value: "1,284",
    change: "+3.1%",
    helper: "42 departments covered",
    icon: <FiBookOpen />,
    route: ROUTE_PATHS.admin.faculty,
  },
  {
    key: "attendance",
    label: "Attendance",
    value: "91.8%",
    change: "+2.7%",
    helper: "Today across campus",
    icon: <FiActivity />,
    route: ROUTE_PATHS.admin.attendance,
  },
  {
    key: "revenue",
    label: "Revenue",
    value: "₹8.42Cr",
    change: "+12.6%",
    helper: "Semester collection",
    icon: <FiDollarSign />,
    route: ROUTE_PATHS.admin.fees,
  },
];

const quickActions = [
  {
    label: "Add Student",
    description: "Open student management",
    route: ROUTE_PATHS.admin.students,
  },
  {
    label: "Generate Report",
    description: "Prepare admin reports",
    route: ROUTE_PATHS.admin.reports,
  },
  {
    label: "Mark Attendance",
    description: "Open attendance operations",
    route: ROUTE_PATHS.admin.attendance,
  },
  {
    label: "Review Fees",
    description: "View finance dashboard",
    route: ROUTE_PATHS.admin.fees,
  },
];

const operationalQueue = [
  {
    title: "286 fee reminders pending",
    owner: "Finance Office",
    priority: "High",
    icon: <FiAlertTriangle />,
  },
  {
    title: "42 attendance shortage cases",
    owner: "Academic Office",
    priority: "Medium",
    icon: <FiClock />,
  },
  {
    title: "18 placement profiles incomplete",
    owner: "Placement Cell",
    priority: "Medium",
    icon: <FiUsers />,
  },
];

function AdminDashboardPage() {
  const navigate = useNavigate();
  const [activeInsight, setActiveInsight] = useState("students");
  const [lastUpdated, setLastUpdated] = useState("Just now");

  const selectedKpi = useMemo(
    () => adminKpis.find((item) => item.key === activeInsight) ?? adminKpis[0],
    [activeInsight]
  );

  function handleRefresh() {
    setLastUpdated(
      new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    );
  }

  return (
    <section className="premiumDashboard">
      <section className="dashboardHero compactDashboardHero">
        <div>
          <span className="eyebrow">Live ERP Overview</span>
          <h2>University operations command board</h2>
          <p>
            Monitor academic, finance, attendance, faculty, and student services
            from one executive workspace.
          </p>
        </div>

        <div className="dashboardHeroMeta">
          <span>Last updated</span>
          <strong>{lastUpdated}</strong>
          <button className="secondaryButton" type="button" onClick={handleRefresh}>
            <FiRefreshCw />
            Refresh
          </button>
        </div>
      </section>

      <section className="adminKpiGrid dashboardKpiGrid" aria-label="Admin KPI overview">
        {adminKpis.map((kpi) => (
          <button
            className={`adminKpiCard dashboardKpiButton ${
              activeInsight === kpi.key ? "activeDashboardKpi" : ""
            }`}
            type="button"
            key={kpi.key}
            onClick={() => setActiveInsight(kpi.key)}
          >
            <span className="adminKpiIcon">{kpi.icon}</span>
            <div>
              <small>{kpi.label}</small>
              <strong>{kpi.value}</strong>
              <em>
                <FiTrendingUp />
                {kpi.change}
              </em>
              <p>{kpi.helper}</p>
            </div>
          </button>
        ))}
      </section>

      <section className="dashboardOverviewGrid">
        <article className="dashboardPanel selectedInsightCard">
          <div>
            <span className="eyebrow">Selected Insight</span>
            <h2>{selectedKpi.label}</h2>
            <p>{selectedKpi.helper}</p>
          </div>

          <button
            className="primaryButton"
            type="button"
            onClick={() => navigate(selectedKpi.route)}
          >
            Open Module
          </button>
        </article>

        <article className="dashboardPanel summaryStripCard">
          <div>
            <span>Active Students</span>
            <strong>{dashboardSummary.activeStudents.toLocaleString("en-IN")}</strong>
          </div>
          <div>
            <span>Courses</span>
            <strong>{dashboardSummary.courses}</strong>
          </div>
          <div>
            <span>Pending Fees</span>
            <strong>{dashboardSummary.pendingFees}</strong>
          </div>
          <div>
            <span>Placements</span>
            <strong>{dashboardSummary.placementPercentage}%</strong>
          </div>
        </article>
      </section>

      <section className="dashboardWorkGrid">
        <article className="dashboardPanel">
          <div className="panelHeader compactPanelHeader">
            <div>
              <span className="eyebrow">Quick Actions</span>
              <h2>Admin tools</h2>
            </div>
          </div>

          <div className="quickActionList richQuickActions">
            {quickActions.map((action) => (
              <button type="button" key={action.label} onClick={() => navigate(action.route)}>
                <strong>{action.label}</strong>
                <span>{action.description}</span>
              </button>
            ))}
          </div>
        </article>

        <article className="dashboardPanel">
          <div className="panelHeader compactPanelHeader">
            <div>
              <span className="eyebrow">Operational Queue</span>
              <h2>Needs attention</h2>
            </div>
          </div>

          <div className="queueList">
            {operationalQueue.map((item) => (
              <div key={item.title}>
                <span>{item.icon}</span>
                <div>
                  <strong>{item.title}</strong>
                  <small>{item.owner}</small>
                </div>
                <em>{item.priority}</em>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="dashboardChartsGrid">
        <TrendChart
          title="Attendance Trend"
          description="Monthly institutional attendance movement."
          labels={attendanceTrend.map((item) => item.month)}
          values={attendanceTrend.map((item) => item.attendance)}
          datasetLabel="Attendance %"
          color="#2563eb"
        />

        <TrendChart
          title="Revenue Trend"
          description="Monthly collected revenue in crores."
          labels={revenueTrend.map((item) => item.month)}
          values={revenueTrend.map((item) => item.revenue)}
          datasetLabel="Revenue Cr"
          type="bar"
          color="#059669"
        />
      </section>

      <section className="dashboardPanel">
        <div className="panelHeader compactPanelHeader">
          <div>
            <span className="eyebrow">Recent Activity</span>
            <h2>ERP timeline</h2>
          </div>

          <button className="secondaryButton" type="button">
            <FiDownload />
            Export
          </button>
        </div>

        <div className="activityTimeline compactActivityTimeline">
          {recentActivities.map((activity) => (
            <div key={activity.id}>
              <span>
                <FiCheckCircle />
              </span>
              <div>
                <strong>{activity.title}</strong>
                <small>
                  {activity.type} · {activity.time}
                </small>
              </div>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}

export default AdminDashboardPage;