import React, { memo, useMemo } from "react";
import {
  FiAward,
  FiBell,
  FiBookOpen,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiCreditCard,
  FiDownload,
  FiFileText,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const kpiCards = [
  {
    label: "Attendance",
    value: "91.8%",
    helper: "Safe above 75% requirement",
    icon: FiCheckCircle,
    tone: "success",
  },
  {
    label: "Current CGPA",
    value: "8.72",
    helper: "+0.18 from previous semester",
    icon: FiAward,
    tone: "primary",
  },
  {
    label: "Fees Due",
    value: "₹12,400",
    helper: "Due before 10 July",
    icon: FiCreditCard,
    tone: "warning",
  },
  {
    label: "Assignments",
    value: "04",
    helper: "2 high priority submissions",
    icon: FiFileText,
    tone: "danger",
  },
];

const todayClasses = [
  {
    time: "09:00 AM",
    course: "Data Structures",
    faculty: "Dr. Meera Iyer",
    room: "CS-204",
    status: "Ongoing",
  },
  {
    time: "11:00 AM",
    course: "Database Systems",
    faculty: "Prof. Karan Malhotra",
    room: "Lab-3",
    status: "Upcoming",
  },
  {
    time: "02:00 PM",
    course: "Operating Systems",
    faculty: "Dr. Arvind Menon",
    room: "LT-2",
    status: "Upcoming",
  },
];

const assignments = [
  {
    title: "Database normalization case study",
    course: "Database Systems",
    due: "Today, 11:59 PM",
    status: "Pending",
    priority: "High",
  },
  {
    title: "CPU scheduling simulation",
    course: "Operating Systems",
    due: "Tomorrow",
    status: "Draft saved",
    priority: "Medium",
  },
  {
    title: "Linked list lab record",
    course: "Data Structures",
    due: "03 Jul",
    status: "Submitted",
    priority: "Low",
  },
];

const announcements = [
  {
    title: "Mid-semester exam timetable published",
    meta: "Examination Cell • 20 minutes ago",
  },
  {
    title: "Library digital access renewed for all students",
    meta: "Library Office • 2 hours ago",
  },
  {
    title: "Placement orientation scheduled this Friday",
    meta: "Career Development Cell • Yesterday",
  },
];

const attendanceTrend = [
  { month: "Jan", attendance: 88 },
  { month: "Feb", attendance: 90 },
  { month: "Mar", attendance: 87 },
  { month: "Apr", attendance: 92 },
  { month: "May", attendance: 91 },
  { month: "Jun", attendance: 94 },
];

const performanceTrend = [
  { subject: "DSA", score: 86 },
  { subject: "DBMS", score: 91 },
  { subject: "OS", score: 82 },
  { subject: "CN", score: 88 },
  { subject: "Maths", score: 93 },
];

const feeData = [
  { name: "Paid", value: 78, color: "#16a34a" },
  { name: "Pending", value: 22, color: "#f59e0b" },
];

const quickActions = [
  {
    label: "Download Hall Ticket",
    icon: FiDownload,
    path: "/student/downloads",
  },
  {
    label: "View Timetable",
    icon: FiCalendar,
    path: "/student/calendar",
  },
  {
    label: "Open Courses",
    icon: FiBookOpen,
    path: "/student/courses",
  },
  {
    label: "Contact Mentor",
    icon: FiUsers,
    path: "/student/messages",
  },
];

function StudentDashboardPage() {
  const studentName = useMemo(() => {
    const session = JSON.parse(localStorage.getItem("university_erp_session") || "null");
    return session?.name || "Tanishka";
  }, []);

  return (
    <div className="studentDashboardPage">
      <section className="studentHeroPanel">
        <div>
          <p className="eyebrow">Student Workspace</p>
          <h1 className="pageTitle">Good Afternoon, {studentName}</h1>
          <p className="pageSubtitle">
            Track your academics, attendance, fees, assignments, events, and campus updates from one
            ERP dashboard.
          </p>
        </div>

        <div className="studentHeroMeta">
          <div>
            <span>Roll No.</span>
            <strong>CS23-1042</strong>
          </div>
          <div>
            <span>Semester</span>
            <strong>VI</strong>
          </div>
          <div>
            <span>Branch</span>
            <strong>CSE</strong>
          </div>
        </div>
      </section>

      <section className="studentKpiGrid">
        {kpiCards.map((card) => {
          const Icon = card.icon;

          return (
            <article className={`studentKpiCard ${card.tone}`} key={card.label}>
              <div className="studentKpiIcon">
                <Icon />
              </div>
              <div>
                <span>{card.label}</span>
                <strong>{card.value}</strong>
                <p>{card.helper}</p>
              </div>
            </article>
          );
        })}
      </section>

      <section className="studentDashboardGrid">
        <article className="studentPanel largePanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Performance</p>
              <h2 className="sectionTitle">Academic snapshot</h2>
            </div>
            <button className="ghostButton" type="button">
              <FiTrendingUp /> View grades
            </button>
          </div>

          <div className="studentChartGrid">
            <div className="miniChartCard">
              <h3>Attendance trend</h3>
              <ResponsiveContainer width="100%" height={230}>
                <LineChart data={attendanceTrend}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" />
                  <YAxis domain={[70, 100]} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="attendance"
                    stroke="#2563eb"
                    strokeWidth={3}
                    dot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="miniChartCard">
              <h3>Subject performance</h3>
              <ResponsiveContainer width="100%" height={230}>
                <BarChart data={performanceTrend}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="subject" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="score" radius={[12, 12, 0, 0]} fill="#0f766e" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </article>

        <article className="studentPanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Today</p>
              <h2 className="sectionTitle">Class schedule</h2>
            </div>
            <FiClock className="panelIcon" />
          </div>

          <div className="timelineList">
            {todayClasses.map((item) => (
              <div className="timelineItem" key={`${item.time}-${item.course}`}>
                <div className="timelineTime">{item.time}</div>
                <div>
                  <strong>{item.course}</strong>
                  <span>
                    {item.faculty} • {item.room}
                  </span>
                </div>
                <span className={`statusBadge ${item.status === "Ongoing" ? "success" : "info"}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="studentDashboardGrid bottomGrid">
        <article className="studentPanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Assignments</p>
              <h2 className="sectionTitle">Submission queue</h2>
            </div>
            <button className="ghostButton" type="button">
              View all
            </button>
          </div>

          <div className="assignmentList">
            {assignments.map((assignment) => (
              <div className="assignmentItem" key={assignment.title}>
                <div>
                  <strong>{assignment.title}</strong>
                  <span>
                    {assignment.course} • Due {assignment.due}
                  </span>
                </div>
                <div className="assignmentBadges">
                  <span className={`statusBadge ${assignment.priority.toLowerCase()}`}>
                    {assignment.priority}
                  </span>
                  <span className="statusBadge neutral">{assignment.status}</span>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="studentPanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Finance</p>
              <h2 className="sectionTitle">Fee status</h2>
            </div>
            <FiCreditCard className="panelIcon" />
          </div>

          <div className="feeStatusGrid">
            <ResponsiveContainer width="100%" height={190}>
              <PieChart>
                <Pie data={feeData} dataKey="value" innerRadius={52} outerRadius={78} paddingAngle={5}>
                  {feeData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="feeSummary">
              <span>Total Fee</span>
              <strong>₹56,000</strong>
              <span>Paid</span>
              <strong className="successText">₹43,600</strong>
              <span>Pending</span>
              <strong className="warningText">₹12,400</strong>
            </div>
          </div>
        </article>

        <article className="studentPanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Campus Updates</p>
              <h2 className="sectionTitle">Announcements</h2>
            </div>
            <FiBell className="panelIcon" />
          </div>

          <div className="announcementList">
            {announcements.map((notice) => (
              <div className="announcementItem" key={notice.title}>
                <span className="noticeDot" />
                <div>
                  <strong>{notice.title}</strong>
                  <span>{notice.meta}</span>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="studentPanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Quick Access</p>
              <h2 className="sectionTitle">Student tools</h2>
            </div>
          </div>

          <div className="quickActionGrid">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <a className="quickActionTile" href={action.path} key={action.label}>
                  <Icon />
                  <span>{action.label}</span>
                </a>
              );
            })}
          </div>
        </article>
      </section>
    </div>
  );
}

export default memo(StudentDashboardPage);