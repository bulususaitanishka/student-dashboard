import React, { memo } from "react";
import { FiCalendar, FiClock, FiFlag, FiMapPin } from "react-icons/fi";

const events = [
  {
    date: "29 Jun",
    title: "Database lab internal evaluation",
    type: "Exam",
    location: "Lab 3",
    time: "10:00 AM",
  },
  {
    date: "02 Jul",
    title: "Operating Systems assignment deadline",
    type: "Assignment",
    location: "ERP Submission",
    time: "11:59 PM",
  },
  {
    date: "05 Jul",
    title: "Library book return deadline",
    type: "Library",
    location: "Central Library",
    time: "04:00 PM",
  },
  {
    date: "08 Jul",
    title: "Mid-semester examinations begin",
    type: "Exam",
    location: "Academic Block",
    time: "09:00 AM",
  },
  {
    date: "12 Jul",
    title: "Placement orientation session",
    type: "Placement",
    location: "Auditorium",
    time: "02:00 PM",
  },
];

const calendarDays = [
  ["Mon", "29", "active"],
  ["Tue", "30", ""],
  ["Wed", "01", ""],
  ["Thu", "02", "deadline"],
  ["Fri", "03", ""],
  ["Sat", "04", ""],
  ["Sun", "05", "library"],
];

function StudentCalendarPage() {
  return (
    <div className="studentCalendarPage">
      <section className="studentHeroPanel calendarHero">
        <div>
          <p className="eyebrow">Academic Calendar</p>
          <h1 className="pageTitle">Calendar and academic events</h1>
          <p className="pageSubtitle">
            Keep track of classes, deadlines, exams, holidays, library dates, and placement events.
          </p>
        </div>

        <button className="primaryActionButton" type="button">
          <FiCalendar /> Add Reminder
        </button>
      </section>

      <section className="studentDashboardGrid">
        <article className="studentPanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">This Week</p>
              <h2 className="sectionTitle">Calendar preview</h2>
            </div>
            <FiCalendar className="panelIcon" />
          </div>

          <div className="weekCalendarGrid">
            {calendarDays.map(([day, date, tone]) => (
              <div className={`calendarDayCard ${tone}`} key={`${day}-${date}`}>
                <span>{day}</span>
                <strong>{date}</strong>
              </div>
            ))}
          </div>

          <div className="calendarLegend">
            <span>
              <i className="activeDot" /> Exam / class event
            </span>
            <span>
              <i className="deadlineDot" /> Assignment deadline
            </span>
            <span>
              <i className="libraryDot" /> Library due date
            </span>
          </div>
        </article>

        <article className="studentPanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Academic Alerts</p>
              <h2 className="sectionTitle">Upcoming priorities</h2>
            </div>
            <FiFlag className="panelIcon" />
          </div>

          <div className="priorityStack">
            <div>
              <strong>Mid-semester exams</strong>
              <span>Starts 08 July 2026</span>
            </div>
            <div>
              <strong>2 assignments due</strong>
              <span>OS and DBMS submission pending</span>
            </div>
            <div>
              <strong>Placement orientation</strong>
              <span>Mandatory for eligible students</span>
            </div>
          </div>
        </article>
      </section>

      <section className="studentPanel">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Timeline</p>
            <h2 className="sectionTitle">Upcoming academic events</h2>
          </div>
          <span className="statusBadge info">{events.length} scheduled events</span>
        </div>

        <div className="eventTimeline">
          {events.map((event) => (
            <article className="eventTimelineItem" key={event.title}>
              <div className="eventDateBadge">{event.date}</div>
              <div>
                <strong>{event.title}</strong>
                <span className="statusBadge neutral">{event.type}</span>
              </div>
              <div>
                <FiClock />
                <span>{event.time}</span>
              </div>
              <div>
                <FiMapPin />
                <span>{event.location}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default memo(StudentCalendarPage);