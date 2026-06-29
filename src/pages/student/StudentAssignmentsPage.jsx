import React, { memo, useMemo, useState } from "react";
import { FiClock, FiFileText, FiFilter, FiPaperclip, FiUploadCloud } from "react-icons/fi";

const assignments = [
  {
    title: "Database normalization case study",
    course: "Database Management Systems",
    faculty: "Prof. Karan Malhotra",
    due: "Today, 11:59 PM",
    status: "Pending",
    priority: "High",
    marks: "-",
  },
  {
    title: "CPU scheduling simulation",
    course: "Operating Systems",
    faculty: "Dr. Arvind Menon",
    due: "Tomorrow",
    status: "Pending",
    priority: "Medium",
    marks: "-",
  },
  {
    title: "Linked list lab record",
    course: "Data Structures",
    faculty: "Dr. Meera Iyer",
    due: "03 Jul",
    status: "Submitted",
    priority: "Low",
    marks: "18/20",
  },
  {
    title: "Network topology design",
    course: "Computer Networks",
    faculty: "Prof. Nandita Sen",
    due: "05 Jul",
    status: "Draft",
    priority: "Medium",
    marks: "-",
  },
  {
    title: "Agile sprint documentation",
    course: "Software Engineering",
    faculty: "Dr. Ananya Rao",
    due: "Submitted on 24 Jun",
    status: "Submitted",
    priority: "Low",
    marks: "19/20",
  },
];

const filters = ["All", "Pending", "Submitted", "Draft"];

function getPriorityClass(priority) {
  if (priority === "High") return "high";
  if (priority === "Medium") return "medium";
  return "low";
}

function getStatusClass(status) {
  if (status === "Submitted") return "success";
  if (status === "Draft") return "neutral";
  return "high";
}

function StudentAssignmentsPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleAssignments = useMemo(() => {
    if (activeFilter === "All") return assignments;
    return assignments.filter((assignment) => assignment.status === activeFilter);
  }, [activeFilter]);

  const pendingCount = assignments.filter((item) => item.status === "Pending").length;
  const submittedCount = assignments.filter((item) => item.status === "Submitted").length;

  return (
    <div className="studentAssignmentsPage">
      <section className="studentHeroPanel assignmentsHero">
        <div>
          <p className="eyebrow">Assignment Center</p>
          <h1 className="pageTitle">Assignments and submissions</h1>
          <p className="pageSubtitle">
            Track pending work, submission status, faculty feedback, due dates, and upload actions.
          </p>
        </div>

        <button className="primaryActionButton" type="button">
          <FiUploadCloud /> Upload Assignment
        </button>
      </section>

      <section className="assignmentSummaryGrid">
        <article className="profileStatCard">
          <FiFileText />
          <span>Total Assignments</span>
          <strong>{assignments.length}</strong>
        </article>
        <article className="profileStatCard">
          <FiClock />
          <span>Pending</span>
          <strong>{pendingCount}</strong>
        </article>
        <article className="profileStatCard">
          <FiPaperclip />
          <span>Submitted</span>
          <strong>{submittedCount}</strong>
        </article>
        <article className="profileStatCard">
          <FiFilter />
          <span>Active Filter</span>
          <strong>{activeFilter}</strong>
        </article>
      </section>

      <section className="studentPanel">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Submission Queue</p>
            <h2 className="sectionTitle">Assignment records</h2>
          </div>

          <div className="assignmentFilterGroup">
            {filters.map((filter) => (
              <button
                className={activeFilter === filter ? "active" : ""}
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="responsiveTableWrap">
          <table className="enterpriseTable">
            <thead>
              <tr>
                <th>Assignment</th>
                <th>Course</th>
                <th>Faculty</th>
                <th>Due Date</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Marks</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {visibleAssignments.map((assignment) => (
                <tr key={assignment.title}>
                  <td>
                    <strong>{assignment.title}</strong>
                    <span>PDF / DOCX submission allowed</span>
                  </td>
                  <td>{assignment.course}</td>
                  <td>{assignment.faculty}</td>
                  <td>{assignment.due}</td>
                  <td>
                    <span className={`statusBadge ${getPriorityClass(assignment.priority)}`}>
                      {assignment.priority}
                    </span>
                  </td>
                  <td>
                    <span className={`statusBadge ${getStatusClass(assignment.status)}`}>
                      {assignment.status}
                    </span>
                  </td>
                  <td>{assignment.marks}</td>
                  <td>
                    <button className="tableActionButton" type="button">
                      {assignment.status === "Submitted" ? "View" : "Upload"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default memo(StudentAssignmentsPage);