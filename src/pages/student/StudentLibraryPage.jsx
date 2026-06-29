import React, { memo } from "react";
import { FiBook, FiBookOpen, FiClock, FiDownload, FiSearch, FiTablet } from "react-icons/fi";

const libraryStats = [
  ["Issued Books", "03", "Currently borrowed"],
  ["Digital Resources", "128", "E-books and journals"],
  ["Fine Amount", "₹0", "No pending fine"],
  ["Library Visits", "18", "This semester"],
];

const issuedBooks = [
  {
    title: "Introduction to Algorithms",
    author: "Cormen, Leiserson, Rivest, Stein",
    issueDate: "10 Jun 2026",
    dueDate: "02 Jul 2026",
    status: "Active",
  },
  {
    title: "Database System Concepts",
    author: "Silberschatz, Korth, Sudarshan",
    issueDate: "14 Jun 2026",
    dueDate: "05 Jul 2026",
    status: "Active",
  },
  {
    title: "Operating System Concepts",
    author: "Abraham Silberschatz",
    issueDate: "18 Jun 2026",
    dueDate: "09 Jul 2026",
    status: "Active",
  },
];

const digitalResources = [
  "IEEE Xplore Student Access",
  "Springer Computer Science Library",
  "NPTEL Course Archive",
  "University Research Repository",
];

function StudentLibraryPage() {
  return (
    <div className="studentLibraryPage">
      <section className="studentHeroPanel libraryHero">
        <div>
          <p className="eyebrow">Library Services</p>
          <h1 className="pageTitle">Library and digital resources</h1>
          <p className="pageSubtitle">
            Track issued books, due dates, fines, digital resources, and academic reading material
            access.
          </p>
        </div>

        <div className="librarySearchBox">
          <FiSearch />
          <input type="search" placeholder="Search books, authors, journals..." />
        </div>
      </section>

      <section className="assignmentSummaryGrid">
        {libraryStats.map(([label, value, helper]) => (
          <article className="profileStatCard" key={label}>
            <FiBookOpen />
            <span>{label}</span>
            <strong>{value}</strong>
            <p>{helper}</p>
          </article>
        ))}
      </section>

      <section className="studentDashboardGrid">
        <article className="studentPanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Borrowed Books</p>
              <h2 className="sectionTitle">Issued book register</h2>
            </div>
            <FiBook className="panelIcon" />
          </div>

          <div className="responsiveTableWrap">
            <table className="enterpriseTable">
              <thead>
                <tr>
                  <th>Book</th>
                  <th>Issue Date</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>Fine</th>
                </tr>
              </thead>
              <tbody>
                {issuedBooks.map((book) => (
                  <tr key={book.title}>
                    <td>
                      <strong>{book.title}</strong>
                      <span>{book.author}</span>
                    </td>
                    <td>{book.issueDate}</td>
                    <td>{book.dueDate}</td>
                    <td>
                      <span className="statusBadge success">{book.status}</span>
                    </td>
                    <td>₹0</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="studentPanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Library Card</p>
              <h2 className="sectionTitle">Membership details</h2>
            </div>
            <FiTablet className="panelIcon" />
          </div>

          <div className="libraryCard">
            <div className="idCardTop">
              <div className="idLogo">L</div>
              <div>
                <strong>Central Library</strong>
                <span>Digital Access Card</span>
              </div>
            </div>

            <div>
              <span>Library ID</span>
              <strong>LIB-CS-1042</strong>
            </div>

            <div>
              <span>Valid Till</span>
              <strong>30 June 2027</strong>
            </div>

            <div>
              <span>Access Level</span>
              <strong>UG Research + Digital Journals</strong>
            </div>
          </div>
        </article>
      </section>

      <section className="studentPanel">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Digital Library</p>
            <h2 className="sectionTitle">Available resources</h2>
          </div>
          <span className="statusBadge info">Online access active</span>
        </div>

        <div className="resourceGrid">
          {digitalResources.map((resource) => (
            <article className="resourceCard" key={resource}>
              <FiDownload />
              <strong>{resource}</strong>
              <span>Open resource</span>
            </article>
          ))}
        </div>
      </section>

      <section className="studentPanel libraryReminder">
        <FiClock />
        <div>
          <strong>Upcoming due date</strong>
          <p>Database System Concepts is due on 05 July 2026. Return or renew before the due date.</p>
        </div>
      </section>
    </div>
  );
}

export default memo(StudentLibraryPage);