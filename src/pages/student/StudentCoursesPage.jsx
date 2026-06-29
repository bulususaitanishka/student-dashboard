import React, { memo } from "react";
import {
  FiBookOpen,
  FiDownload,
  FiFileText,
  FiLayers,
  FiPlayCircle,
  FiUser,
} from "react-icons/fi";

const courses = [
  {
    code: "CS301",
    title: "Data Structures and Algorithms",
    faculty: "Dr. Meera Iyer",
    credits: 4,
    semester: "VI",
    progress: 78,
    status: "Enrolled",
    modules: 12,
    completed: 9,
  },
  {
    code: "CS302",
    title: "Database Management Systems",
    faculty: "Prof. Karan Malhotra",
    credits: 4,
    semester: "VI",
    progress: 84,
    status: "Enrolled",
    modules: 10,
    completed: 8,
  },
  {
    code: "CS303",
    title: "Operating Systems",
    faculty: "Dr. Arvind Menon",
    credits: 3,
    semester: "VI",
    progress: 68,
    status: "Enrolled",
    modules: 11,
    completed: 7,
  },
  {
    code: "CS304",
    title: "Computer Networks",
    faculty: "Prof. Nandita Sen",
    credits: 3,
    semester: "VI",
    progress: 61,
    status: "Attention",
    modules: 9,
    completed: 5,
  },
  {
    code: "CS305",
    title: "Software Engineering",
    faculty: "Dr. Ananya Rao",
    credits: 4,
    semester: "VI",
    progress: 92,
    status: "Enrolled",
    modules: 8,
    completed: 7,
  },
  {
    code: "CS306",
    title: "Cloud Computing Lab",
    faculty: "Dr. Vikram Sethi",
    credits: 2,
    semester: "VI",
    progress: 74,
    status: "Lab Active",
    modules: 6,
    completed: 4,
  },
];

const courseStats = [
  ["Active Courses", "06"],
  ["Total Credits", "20"],
  ["Completed Modules", "40"],
  ["Average Progress", "76%"],
];

function StudentCoursesPage() {
  return (
    <div className="studentCoursesPage">
      <section className="studentHeroPanel coursesHero">
        <div>
          <p className="eyebrow">Academic Courses</p>
          <h1 className="pageTitle">My courses</h1>
          <p className="pageSubtitle">
            View enrolled subjects, faculty ownership, course progress, credits, materials, and
            syllabus access from one academic workspace.
          </p>
        </div>

        <button className="primaryActionButton" type="button">
          <FiDownload /> Download Semester Syllabus
        </button>
      </section>

      <section className="courseStatsGrid">
        {courseStats.map(([label, value]) => (
          <article className="profileStatCard" key={label}>
            <FiLayers />
            <span>{label}</span>
            <strong>{value}</strong>
          </article>
        ))}
      </section>

      <section className="courseCardGrid">
        {courses.map((course) => (
          <article className="courseCard" key={course.code}>
            <div className="courseCardTop">
              <div className="courseCode">{course.code}</div>
              <span className={`statusBadge ${course.status === "Attention" ? "high" : "success"}`}>
                {course.status}
              </span>
            </div>

            <h2>{course.title}</h2>

            <div className="courseMetaGrid">
              <div>
                <FiUser />
                <span>Faculty</span>
                <strong>{course.faculty}</strong>
              </div>
              <div>
                <FiBookOpen />
                <span>Credits</span>
                <strong>{course.credits}</strong>
              </div>
              <div>
                <FiLayers />
                <span>Semester</span>
                <strong>{course.semester}</strong>
              </div>
              <div>
                <FiPlayCircle />
                <span>Modules</span>
                <strong>
                  {course.completed}/{course.modules}
                </strong>
              </div>
            </div>

            <div className="courseProgressBlock">
              <div>
                <span>Course completion</span>
                <strong>{course.progress}%</strong>
              </div>
              <div className="attendanceProgress">
                <div>
                  <span style={{ width: `${course.progress}%` }} />
                </div>
              </div>
            </div>

            <div className="courseActions">
              <button type="button">
                <FiFileText /> Syllabus
              </button>
              <button type="button">
                <FiDownload /> Materials
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default memo(StudentCoursesPage);