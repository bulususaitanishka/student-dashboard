import React, { useState } from "react";
import { FiBell, FiCheckCircle, FiPlus, FiSend } from "react-icons/fi";

const initialNotifications = [
  {
    id: "not-1",
    title: "Mid-semester timetable published",
    audience: "Students",
    category: "Exam",
    time: "10 minutes ago",
    unread: true,
  },
  {
    id: "not-2",
    title: "Fee reminder sent to pending accounts",
    audience: "Students and Parents",
    category: "Finance",
    time: "26 minutes ago",
    unread: true,
  },
  {
    id: "not-3",
    title: "Faculty meeting rescheduled",
    audience: "Faculty",
    category: "Administration",
    time: "1 hour ago",
    unread: false,
  },
  {
    id: "not-4",
    title: "Library maintenance window announced",
    audience: "All Users",
    category: "Library",
    time: "2 hours ago",
    unread: false,
  },
];

const notificationStats = [
  { label: "Published", value: "1,248", helper: "This semester" },
  { label: "Unread", value: "312", helper: "Across users" },
  { label: "Scheduled", value: "18", helper: "Queued notices" },
  { label: "Channels", value: "5", helper: "Portal, email, SMS" },
];

function AdminNotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);

  function markAllRead() {
    setNotifications((items) => items.map((item) => ({ ...item, unread: false })));
  }

  return (
    <section className="adminContentPage">
      <div className="contentPageHeader">
        <div>
          <span className="eyebrow">Communication Center</span>
          <h1>Notifications</h1>
          <p>
            Publish ERP alerts, academic announcements, fee reminders, faculty
            notices, placement updates, and institutional communication.
          </p>
        </div>

        <div className="contentPageActions">
          <button className="secondaryButton" type="button" onClick={markAllRead}>
            <FiCheckCircle />
            Mark All Read
          </button>
          <button className="primaryButton" type="button">
            <FiPlus />
            New Notice
          </button>
        </div>
      </div>

      <section className="adminKpiGrid">
        {notificationStats.map((item) => (
          <article className="adminKpiCard" key={item.label}>
            <span className="adminKpiIcon"><FiBell /></span>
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
              <span className="eyebrow">Inbox</span>
              <h2>Published notices</h2>
            </div>
          </div>

          <div className="notificationList">
            {notifications.map((notice) => (
              <button
                className={notice.unread ? "unreadNotice" : ""}
                type="button"
                key={notice.id}
              >
                <span><FiBell /></span>
                <div>
                  <strong>{notice.title}</strong>
                  <small>{notice.category} · {notice.audience} · {notice.time}</small>
                </div>
                <em>{notice.unread ? "Unread" : "Read"}</em>
              </button>
            ))}
          </div>
        </article>

        <article className="dashboardPanel">
          <div className="panelHeader compactPanelHeader">
            <div>
              <span className="eyebrow">Compose</span>
              <h2>Quick broadcast</h2>
            </div>
          </div>

          <form className="broadcastForm">
            <label>
              <span>Audience</span>
              <select defaultValue="All Users">
                <option>All Users</option>
                <option>Students</option>
                <option>Faculty</option>
                <option>Parents</option>
              </select>
            </label>

            <label>
              <span>Message</span>
              <textarea defaultValue="Important university update will appear here." />
            </label>

            <button className="primaryButton" type="button">
              <FiSend />
              Send Broadcast
            </button>
          </form>
        </article>
      </div>
    </section>
  );
}

export default AdminNotificationsPage;