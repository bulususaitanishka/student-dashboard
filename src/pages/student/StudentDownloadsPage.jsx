import React, { memo } from "react";
import { FiAward, FiCreditCard, FiDownload, FiFileText, FiGrid, FiUserCheck } from "react-icons/fi";

const downloads = [
  {
    title: "Semester VI Hall Ticket",
    description: "Official exam admit card for mid-semester examination.",
    type: "PDF",
    icon: FiUserCheck,
    status: "Ready",
  },
  {
    title: "Fee Receipt",
    description: "Latest semester fee payment receipt and transaction record.",
    type: "PDF",
    icon: FiCreditCard,
    status: "Ready",
  },
  {
    title: "Class Timetable",
    description: "Current weekly timetable with room and faculty allocation.",
    type: "PDF",
    icon: FiGrid,
    status: "Ready",
  },
  {
    title: "Course Syllabus",
    description: "Detailed syllabus for all Semester VI enrolled courses.",
    type: "PDF",
    icon: FiFileText,
    status: "Ready",
  },
  {
    title: "Digital ID Card",
    description: "Student identity card for library and campus access.",
    type: "PNG",
    icon: FiUserCheck,
    status: "Ready",
  },
  {
    title: "Achievement Certificate",
    description: "Smart Campus Hackathon participation and winning certificate.",
    type: "PDF",
    icon: FiAward,
    status: "Ready",
  },
];

function StudentDownloadsPage() {
  return (
    <div className="studentDownloadsPage">
      <section className="studentHeroPanel downloadsHero">
        <div>
          <p className="eyebrow">Document Center</p>
          <h1 className="pageTitle">Downloads and certificates</h1>
          <p className="pageSubtitle">
            Access academic documents, ID cards, receipts, hall tickets, certificates, timetables,
            and syllabus files.
          </p>
        </div>

        <button className="primaryActionButton" type="button">
          <FiDownload /> Download All
        </button>
      </section>

      <section className="downloadsGrid">
        {downloads.map((item) => {
          const Icon = item.icon;

          return (
            <article className="downloadCard" key={item.title}>
              <div className="downloadIcon">
                <Icon />
              </div>

              <div>
                <span className="statusBadge success">{item.status}</span>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>

              <div className="downloadCardFooter">
                <span>{item.type}</span>
                <button type="button">
                  <FiDownload /> Download
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}

export default memo(StudentDownloadsPage);