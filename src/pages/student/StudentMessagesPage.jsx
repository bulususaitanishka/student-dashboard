import React, { memo, useMemo, useState } from "react";
import { FiMail, FiMessageCircle, FiSend, FiUser } from "react-icons/fi";

const messages = [
  {
    from: "Dr. Meera Iyer",
    role: "Academic Mentor",
    subject: "Attendance improvement plan",
    date: "Today",
    preview: "Please review your Computer Networks attendance before next week.",
    body:
      "Hi Tanishka, your overall attendance is strong, but Computer Networks is close to the minimum threshold. Please attend the next two lectures and meet me after class if you need support.",
    unread: true,
  },
  {
    from: "Examination Cell",
    role: "Admin Office",
    subject: "Mid-semester exam instructions",
    date: "Yesterday",
    preview: "Carry your hall ticket and ID card for all exams.",
    body:
      "The mid-semester exam timetable has been published. Students must carry their hall ticket and university ID card. Reporting time is 30 minutes before the exam.",
    unread: true,
  },
  {
    from: "Career Development Cell",
    role: "Placement Office",
    subject: "Placement orientation",
    date: "26 Jun",
    preview: "Orientation session is scheduled this Friday in the auditorium.",
    body:
      "All eligible students are required to attend the placement orientation session. Resume guidelines, company eligibility, and interview process will be discussed.",
    unread: false,
  },
];

function StudentMessagesPage() {
  const [selectedMessage, setSelectedMessage] = useState(messages[0]);

  const unreadCount = useMemo(() => messages.filter((message) => message.unread).length, []);

  return (
    <div className="studentMessagesPage">
      <section className="studentHeroPanel messagesHero">
        <div>
          <p className="eyebrow">Communication Center</p>
          <h1 className="pageTitle">Messages</h1>
          <p className="pageSubtitle">
            Read academic, administrative, placement, and faculty messages from your student inbox.
          </p>
        </div>

        <button className="primaryActionButton" type="button">
          <FiSend /> Compose Message
        </button>
      </section>

      <section className="assignmentSummaryGrid">
        <article className="profileStatCard">
          <FiMail />
          <span>Total Messages</span>
          <strong>{messages.length}</strong>
          <p>Inbox conversations</p>
        </article>
        <article className="profileStatCard">
          <FiMessageCircle />
          <span>Unread</span>
          <strong>{unreadCount}</strong>
          <p>Needs response</p>
        </article>
        <article className="profileStatCard">
          <FiUser />
          <span>Faculty Threads</span>
          <strong>01</strong>
          <p>Mentor follow-up</p>
        </article>
        <article className="profileStatCard">
          <FiSend />
          <span>Sent Items</span>
          <strong>04</strong>
          <p>This semester</p>
        </article>
      </section>

      <section className="messagesLayout">
        <article className="studentPanel messageInbox">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Inbox</p>
              <h2 className="sectionTitle">Recent messages</h2>
            </div>
          </div>

          <div className="messageList">
            {messages.map((message) => (
              <button
                className={`messageListItem ${
                  selectedMessage.subject === message.subject ? "active" : ""
                }`}
                key={message.subject}
                type="button"
                onClick={() => setSelectedMessage(message)}
              >
                <div className="messageAvatar">{message.from.charAt(0)}</div>
                <div>
                  <strong>{message.from}</strong>
                  <span>{message.subject}</span>
                  <p>{message.preview}</p>
                </div>
                {message.unread && <i />}
              </button>
            ))}
          </div>
        </article>

        <article className="studentPanel messageDetailPanel">
          <div className="messageDetailHeader">
            <div className="messageAvatar large">{selectedMessage.from.charAt(0)}</div>
            <div>
              <p className="eyebrow">{selectedMessage.role}</p>
              <h2 className="sectionTitle">{selectedMessage.subject}</h2>
              <span>
                From {selectedMessage.from} • {selectedMessage.date}
              </span>
            </div>
          </div>

          <p className="messageBody">{selectedMessage.body}</p>

          <div className="replyBox">
            <textarea placeholder="Write a reply..." rows="5" />
            <button className="primaryActionButton" type="button">
              <FiSend /> Send Reply
            </button>
          </div>
        </article>
      </section>
    </div>
  );
}

export default memo(StudentMessagesPage);