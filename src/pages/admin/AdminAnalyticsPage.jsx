import React from "react";
import TrendChart from "../../charts/TrendChart.jsx";
import { attendanceTrend, revenueTrend } from "../../data/universityData";

function AdminAnalyticsPage() {
  return (
    <section className="adminContentPage">
      <div className="contentPageHeader">
        <div>
          <span className="eyebrow">Executive Analytics</span>
          <h1>Analytics</h1>
          <p>
            Monitor institutional trends across attendance, revenue, academic
            performance, admissions, placements, and operational health.
          </p>
        </div>
      </div>

      <div className="analyticsGrid">
        <TrendChart
          title="Attendance Trend"
          description="Monthly attendance percentage across university programs."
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
      </div>
    </section>
  );
}

export default AdminAnalyticsPage;