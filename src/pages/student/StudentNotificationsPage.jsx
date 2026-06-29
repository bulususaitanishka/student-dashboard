import React, { memo, useMemo, useState } from "react";
import { FiBell, FiBookOpen, FiCalendar, FiCheckCircle, FiCreditCard } from "react-icons/fi";

const notifications = [
  {
    title: "Mid-semester exam timetable published",
    category: "Exams",
    message: "Your Semester VI mid-semester timetable is now available in the downloads section.",
    time: "20 minutes ago",
    unread: true,
    icon: FiCalendar,
  },
  {
    title: "Fee reminder",
    category: "Finance",
    message: "₹12,400 is pending. Please complete payment before 10 July 2026.",
    time: "2 hours ago",
    unread: true,
    icon: FiCreditCard,
  },
  {
    title: "Assignment deadline today",
    category: "Assignments",
    message: "Database normalization case study is due tonight at 11:59 PM.",
    time: "Today",
    unread: true,
    icon: FiBookOpen,
  },
  {
    title: "Library access renewed",
    category: "Library",
    message: "Digital library and journal access has been renewed for your account.",
    time: "Yesterday",
    unread: false,
    icon: FiCheckCircle,
  },
  {
    title: "Placement orientation scheduled",
    category: "Placements",
    message: "Career Development Cell has scheduled an orientation session this Friday.",
    time: "2 days ago",
    unread: false,
    icon: FiBell,
  },
];

function StudentNotificationsPage() {
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  const visibleNotifications = useMemo(() => {
    if (!showUnreadOnly) return notifications;
    return notifications.filter((item) => item.unread);
  }, [showUnreadOnly]);

  const unreadCount = notifications.filter((item) => item.unread).length;

  return (
    <div className="studentNotificationsPage">
      <section className="studentHeroPanel notificationsHero">
        <div>
          <p className="eyebrow">Notification Center</p>
          <h1 className="pageTitle">Notifications and alerts</h1>
          <p className="pageSubtitle">
            View announcements, exam alerts, fee reminders, timetable changes, and academic updates.
          </p>
        </div>

        <button
          className="primaryActionButton"
          type="button"
          onClick={() => setShowUnreadOnly((current) => !current)}
        >
          <FiBell /> {showUnreadOnly ? "Show All" : "Show Unread"}
        </button>
      </section>

      <section className="assignmentSummaryGrid">
        <article className="profileStatCard">
          <FiBell />
          <span>Total Notifications</span>
          <strong>{notifications.length}</strong>
          <p>Across academics and campus</p>
        </article>
        <article className="profileStatCard">
          <FiBell />
          <span>Unread</span>
          <strong>{unreadCount}</strong>
          <p>Needs your attention</p>
        </article>
        <article className="profileStatCard">
          <FiCalendar />
          <span>Exam Alerts</span>
          <strong>01</strong>
          <p>New timetable available</p>
        </article>
        <article className="profileStatCard">
          <FiCreditCard />
          <span>Fee Alerts</span>
          <strong>01</strong>
          <p>Payment due soon</p>
        </article>
      </section>

      <section className="studentPanel">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Inbox</p>
            <h2 className="sectionTitle">
              {showUnreadOnly ? "Unread notifications" : "All notifications"}
            </h2>
          </div>
          <span className="statusBadge info">{visibleNotifications.length} visible</span>
        </div>

        <div className="notificationFeed">
          {visibleNotifications.map((item) => {
            const Icon = item.icon;

            return (
              <article className={`notificationCard ${item.unread ? "unread" : ""}`} key={item.title}>
                <div className="notificationIcon">
                  <Icon />
                </div>

                <div>
                  <div className="notificationTitleRow">
                    <strong>{item.title}</strong>
                    {item.unread && <span className="statusBadge high">Unread</span>}
                  </div>
                  <p>{item.message}</p>
                  <span>
                    {item.category} • {item.time}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default memo(StudentNotificationsPage);