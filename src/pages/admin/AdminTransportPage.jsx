import React, { useMemo } from "react";
import {
  FiAlertTriangle,
  FiCheckCircle,
  FiDownload,
  FiMapPin,
  FiRefreshCw,
  FiTruck,
  FiUsers,
} from "react-icons/fi";
import DataTable from "../../tables/DataTable.jsx";
import { downloadCsv } from "../../utils/exportUtils.js";

const transportRows = [
  {
    id: "bus-1",
    route: "Route A1",
    vehicle: "MH-12-ERP-1042",
    driver: "Suresh Patil",
    stops: 18,
    students: 142,
    status: "On Time",
  },
  {
    id: "bus-2",
    route: "Route B4",
    vehicle: "MH-12-ERP-1188",
    driver: "Mahesh Jadhav",
    stops: 22,
    students: 176,
    status: "Delayed",
  },
  {
    id: "bus-3",
    route: "Route C2",
    vehicle: "MH-12-ERP-1220",
    driver: "Imran Shaikh",
    stops: 15,
    students: 119,
    status: "On Time",
  },
  {
    id: "bus-4",
    route: "Route D7",
    vehicle: "MH-12-ERP-1314",
    driver: "Prakash More",
    stops: 20,
    students: 164,
    status: "Maintenance",
  },
];

const transportStats = [
  {
    label: "Active Routes",
    value: "42",
    helper: "Across city zones",
    icon: <FiMapPin />,
  },
  {
    label: "Vehicles",
    value: "58",
    helper: "52 active today",
    icon: <FiTruck />,
  },
  {
    label: "Students",
    value: "4,820",
    helper: "Using transport",
    icon: <FiUsers />,
  },
  {
    label: "Delayed",
    value: "3",
    helper: "Needs attention",
    icon: <FiAlertTriangle />,
  },
];

const routeAlerts = [
  {
    title: "Route B4 delayed by 18 minutes",
    owner: "Transport Desk",
    priority: "High",
    icon: <FiAlertTriangle />,
  },
  {
    title: "Route D7 vehicle in maintenance",
    owner: "Fleet Office",
    priority: "Medium",
    icon: <FiTruck />,
  },
  {
    title: "Route A1 completed morning trip",
    owner: "GPS System",
    priority: "Done",
    icon: <FiCheckCircle />,
  },
];

function getStatusClass(status) {
  if (status === "On Time") return "success";
  if (status === "Delayed") return "warning";
  return "danger";
}

function AdminTransportPage() {
  const columns = useMemo(
    () => [
      { key: "route", header: "Route", sortable: true },
      { key: "vehicle", header: "Vehicle", sortable: true },
      { key: "driver", header: "Driver", sortable: true },
      { key: "stops", header: "Stops", sortable: true },
      { key: "students", header: "Students", sortable: true },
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
    downloadCsv("transport-routes", transportRows, columns);
  }

  return (
    <section className="adminContentPage">
      <div className="contentPageHeader">
        <div>
          <span className="eyebrow">Transport Operations</span>
          <h1>Transport</h1>
          <p>
            Manage routes, buses, drivers, stops, vehicle status, student
            allocation, trip alerts, and campus transport operations.
          </p>
        </div>

        <div className="contentPageActions">
          <button className="secondaryButton" type="button">
            <FiRefreshCw />
            Sync GPS
          </button>

          <button className="primaryButton" type="button" onClick={handleExport}>
            <FiDownload />
            Export Routes
          </button>
        </div>
      </div>

      <section className="adminKpiGrid">
        {transportStats.map((item) => (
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
              <span className="eyebrow">Live Route Monitor</span>
              <h2>Fleet status</h2>
            </div>
          </div>

          <div className="routeMapMock">
            <div className="routeLine" />
            <span className="routeStop stopOne">A1</span>
            <span className="routeStop stopTwo">B4</span>
            <span className="routeStop stopThree">C2</span>
            <span className="routeStop stopFour">D7</span>
          </div>
        </article>

        <article className="dashboardPanel">
          <div className="panelHeader compactPanelHeader">
            <div>
              <span className="eyebrow">Alerts</span>
              <h2>Transport queue</h2>
            </div>
          </div>

          <div className="queueList">
            {routeAlerts.map((item) => (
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
      </div>

      <DataTable
        title="Transport Routes"
        description="Search, sort, paginate, and export transport route records."
        columns={columns}
        rows={transportRows}
        searchableKeys={["route", "vehicle", "driver", "status"]}
        pageSize={5}
        onExport={handleExport}
      />
    </section>
  );
}

export default AdminTransportPage;