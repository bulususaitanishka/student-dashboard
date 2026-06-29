import React, { memo } from "react";
import { FiHelpCircle, FiMail, FiMapPin, FiMessageCircle, FiPhone, FiSend } from "react-icons/fi";

const faqs = [
  {
    question: "How do I download my hall ticket?",
    answer: "Open Downloads, select Semester VI Hall Ticket, and click Download.",
  },
  {
    question: "Where can I check attendance shortage?",
    answer: "Open Attendance and review subject-wise attendance status and warning badges.",
  },
  {
    question: "How do I submit assignments?",
    answer: "Open Assignments, choose a pending assignment, and use the Upload action.",
  },
  {
    question: "Where can I see fee receipts?",
    answer: "Open Fees and download receipts from the payment history table.",
  },
];

const supportCards = [
  {
    title: "Academic Office",
    detail: "Room A-102, Main Academic Block",
    contact: "academic.office@university.edu",
    icon: FiMapPin,
  },
  {
    title: "Technical Support",
    detail: "+91 1800 100 2026",
    contact: "erp.support@university.edu",
    icon: FiPhone,
  },
  {
    title: "Examination Cell",
    detail: "exam.cell@university.edu",
    contact: "Hall ticket, results, timetable",
    icon: FiMail,
  },
];

function StudentHelpPage() {
  return (
    <div className="studentHelpPage">
      <section className="studentHeroPanel helpHero">
        <div>
          <p className="eyebrow">Help Desk</p>
          <h1 className="pageTitle">Support and help center</h1>
          <p className="pageSubtitle">
            Find answers, contact academic offices, request ERP support, and raise student service
            tickets.
          </p>
        </div>

        <button className="primaryActionButton" type="button">
          <FiSend /> Raise Ticket
        </button>
      </section>

      <section className="studentDashboardGrid">
        <article className="studentPanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">FAQs</p>
              <h2 className="sectionTitle">Common questions</h2>
            </div>
            <FiHelpCircle className="panelIcon" />
          </div>

          <div className="faqList">
            {faqs.map((faq) => (
              <article className="faqCard" key={faq.question}>
                <strong>{faq.question}</strong>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </article>

        <article className="studentPanel ticketPanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Raise Ticket</p>
              <h2 className="sectionTitle">Student support request</h2>
            </div>
            <FiMessageCircle className="panelIcon" />
          </div>

          <form className="settingsForm">
            <label>
              Category
              <input type="text" placeholder="Attendance, Fees, Exam, ERP Access..." />
            </label>
            <label>
              Subject
              <input type="text" placeholder="Short issue title" />
            </label>
            <label>
              Message
              <textarea placeholder="Describe your issue..." rows="5" />
            </label>

            <button className="primaryActionButton" type="button">
              <FiSend /> Submit Ticket
            </button>
          </form>
        </article>
      </section>

      <section className="supportGrid">
        {supportCards.map((card) => {
          const Icon = card.icon;

          return (
            <article className="supportCard" key={card.title}>
              <Icon />
              <strong>{card.title}</strong>
              <p>{card.detail}</p>
              <span>{card.contact}</span>
            </article>
          );
        })}
      </section>
    </div>
  );
}

export default memo(StudentHelpPage);