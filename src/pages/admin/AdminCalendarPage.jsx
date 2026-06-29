import React from "react";
import { FiCalendar, FiClock, FiDownload, FiPlus } from "react-icons/fi";

const calendarStats = [
  { label: "Events This Month", value: "28", helper: "Academic and admin" },
  { label: "Exam Windows", value: "4", helper: "Scheduled" },
  { label: "Holidays", value: "6", helper: "Published" },
  { label: "Deadlines", value: "12", helper: "Upcoming" },
];

const calendarEvents = [
  { date: "30 Jun", title: "Placement readiness workshop", type: "Placement", time: "10:00 AM" },
  { date: "02 Jul", title: "Fee payment reminder cycle", type: "Finance", time: "09:30 AM" },
  { date: "05 Jul", title: "Department performance review", type: "Academic", time: "11:00 AM" },
  { date: "08 Jul", title: "Mid-semester examinations begin", type: "Exam", time: "08:30 AM" },
  { date: "15 Jul", title: "Academic council meeting", type: "Governance", time: "02:00 PM" },
];

const calendarGrid = [
  "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun",
  "1", "2", "3", "4", "5", "6", "7",
  "8", "9", "10", "11", "12", "13", "14",
  "15", "16", "17", "18", "19", "20", "21",
  "22", "23", "24", "25", "26", "27", "28",
];

function AdminCalendarPage() {
  return (
    <section className="adminContentPage">
      <div className="contentPageHeader">
        <div>
          <span className="eyebrow">Academic Calendar</span>
          <h1>Calendar</h1>
          <p>
            Coordinate exams, academic events, finance deadlines, department
            reviews, placement activities, holidays, and institutional schedules.
          </p>
        </div>

        <div className="contentPageActions">
          <button className="secondaryButton" type="button">
            <FiDownload />
            Export Calendar
          </button>
          <button className="primaryButton" type="button">
            <FiPlus />
            Add Event
          </button>
        </div>
      </div>

      <section className="adminKpiGrid">
        {calendarStats.map((item) => (
          <article className="adminKpiCard" key={item.label}>
            <span className="adminKpiIcon"><FiCalendar /></span>
            <div>
              <small>{item.label}</small>
              <strong>{item.value}</strong>
              <p>{item.helper}</p>
            </div>
          </article>
        ))}
      </section>

      <div className="calendarLayout">
        <article className="dashboardPanel">
          <div className="panelHeader compactPanelHeader">
            <div>
              <span className="eyebrow">July 2026</span>
              <h2>Institution calendar</h2>
            </div>
          </div>

          <div className="calendarGrid">
            {calendarGrid.map((day, index) => (
              <div
                className={`calendarCell ${index < 7 ? "calendarDay" : ""} ${
                  ["8", "15", "25"].includes(day) ? "calendarActive" : ""
                }`}
                key={`${day}-${index}`}
              >
                {day}
              </div>
            ))}
          </div>
        </article>

        <article className="dashboardPanel">
          <div className="panelHeader compactPanelHeader">
            <div>
              <span className="eyebrow">Timeline</span>
              <h2>Upcoming events</h2>
            </div>
          </div>

          <div className="eventTimeline">
            {calendarEvents.map((event) => (
              <div key={event.title}>
                <div className="eventDate">{event.date}</div>
                <div>
                  <strong>{event.title}</strong>
                  <span>{event.type}</span>
                </div>
                <em>
                  <FiClock />
                  {event.time}
                </em>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

export default AdminCalendarPage;