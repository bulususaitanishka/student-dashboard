export const studentProfile = {
  name: "Tanishka Sharma",
  rollNumber: "CSE-2023-001",
  branch: "Computer Science and Engineering",
  semester: "Semester 5",
  section: "A",
  email: "student@university.edu",
  phone: "+91 98765 43210",
  address: "B-204, University Residence, Pune, Maharashtra",
  guardianName: "Rajesh Sharma",
  guardianPhone: "+91 99887 77665",
  guardianEmail: "rajesh.sharma@example.com",
  bloodGroup: "B+",
  admissionYear: "2023",
  studentId: "UNI-CSE-23-001",
  mentor: "Prof. Karan Malhotra",
};

export const studentKpis = [
  {
    label: "Attendance",
    value: "92.4%",
    helper: "Eligible for exams",
    status: "success",
  },
  {
    label: "CGPA",
    value: "8.76",
    helper: "+0.24 from last semester",
    status: "success",
  },
  {
    label: "Fees Due",
    value: "₹0",
    helper: "No pending dues",
    status: "success",
  },
  {
    label: "Assignments",
    value: "3",
    helper: "Pending this week",
    status: "warning",
  },
];

export const todayClasses = [
  {
    time: "09:00 AM",
    subject: "Advanced Data Structures",
    faculty: "Prof. Karan Malhotra",
    room: "CSE Lab 3",
    type: "Lab",
  },
  {
    time: "11:00 AM",
    subject: "Database Management Systems",
    faculty: "Dr. Meera Iyer",
    room: "Academic Block 204",
    type: "Lecture",
  },
  {
    time: "02:00 PM",
    subject: "Operating Systems",
    faculty: "Prof. Rakesh Nair",
    room: "Seminar Hall B",
    type: "Tutorial",
  },
];

export const studentAnnouncements = [
  {
    id: "ann-1",
    title: "Mid-semester exam timetable published",
    category: "Examination",
    date: "29 Jun 2026",
    unread: true,
  },
  {
    id: "ann-2",
    title: "Placement readiness workshop scheduled",
    category: "Placements",
    date: "30 Jun 2026",
    unread: true,
  },
  {
    id: "ann-3",
    title: "Library system maintenance tonight",
    category: "Library",
    date: "28 Jun 2026",
    unread: false,
  },
];

export const attendanceSubjects = [
  {
    subject: "Advanced Data Structures",
    code: "CS501",
    present: 42,
    absent: 3,
    percentage: 93.3,
    status: "Good",
  },
  {
    subject: "Database Management Systems",
    code: "CS512",
    present: 39,
    absent: 5,
    percentage: 88.6,
    status: "Good",
  },
  {
    subject: "Operating Systems",
    code: "CS503",
    present: 34,
    absent: 8,
    percentage: 80.9,
    status: "Watch",
  },
  {
    subject: "Computer Networks",
    code: "CS507",
    present: 31,
    absent: 11,
    percentage: 73.8,
    status: "Low",
  },
];

export const attendanceMonthly = [
  { month: "Jan", value: 88 },
  { month: "Feb", value: 91 },
  { month: "Mar", value: 89 },
  { month: "Apr", value: 94 },
  { month: "May", value: 92 },
  { month: "Jun", value: 93 },
];

export const studentCourses = [
  {
    code: "CS501",
    title: "Advanced Data Structures",
    faculty: "Prof. Karan Malhotra",
    credits: 4,
    semester: 5,
    progress: 72,
    status: "Enrolled",
  },
  {
    code: "CS512",
    title: "Database Management Systems",
    faculty: "Dr. Meera Iyer",
    credits: 4,
    semester: 5,
    progress: 68,
    status: "Enrolled",
  },
  {
    code: "CS503",
    title: "Operating Systems",
    faculty: "Prof. Rakesh Nair",
    credits: 3,
    semester: 5,
    progress: 64,
    status: "Enrolled",
  },
  {
    code: "CS507",
    title: "Computer Networks",
    faculty: "Dr. Kavya Sinha",
    credits: 3,
    semester: 5,
    progress: 59,
    status: "Enrolled",
  },
];

export const pendingAssignments = [
  {
    id: "as-1",
    title: "AVL Tree Implementation",
    subject: "Advanced Data Structures",
    dueDate: "30 Jun 2026",
    priority: "High",
    status: "Pending",
  },
  {
    id: "as-2",
    title: "SQL Query Optimization Report",
    subject: "Database Management Systems",
    dueDate: "02 Jul 2026",
    priority: "Medium",
    status: "Pending",
  },
  {
    id: "as-3",
    title: "Process Scheduling Case Study",
    subject: "Operating Systems",
    dueDate: "05 Jul 2026",
    priority: "Low",
    status: "Pending",
  },
];

export const submittedAssignments = [
  {
    id: "sub-1",
    title: "Graph Traversal Lab",
    subject: "Advanced Data Structures",
    submittedOn: "24 Jun 2026",
    grade: "A",
    status: "Reviewed",
  },
  {
    id: "sub-2",
    title: "Normalization Worksheet",
    subject: "Database Management Systems",
    submittedOn: "20 Jun 2026",
    grade: "A-",
    status: "Reviewed",
  },
];

export const grades = [
  {
    subject: "Advanced Data Structures",
    code: "CS501",
    internal: 46,
    external: 42,
    total: 88,
    grade: "A",
  },
  {
    subject: "Database Management Systems",
    code: "CS512",
    internal: 44,
    external: 41,
    total: 85,
    grade: "A",
  },
  {
    subject: "Operating Systems",
    code: "CS503",
    internal: 39,
    external: 38,
    total: 77,
    grade: "B+",
  },
  {
    subject: "Computer Networks",
    code: "CS507",
    internal: 37,
    external: 36,
    total: 73,
    grade: "B",
  },
];

export const gradeTrend = [
  { label: "Sem 1", value: 8.1 },
  { label: "Sem 2", value: 8.3 },
  { label: "Sem 3", value: 8.42 },
  { label: "Sem 4", value: 8.52 },
  { label: "Sem 5", value: 8.76 },
];

export const feeSummary = {
  total: 148000,
  paid: 148000,
  pending: 0,
  dueDate: "No pending dues",
};

export const paymentHistory = [
  {
    id: "fee-1",
    receipt: "RCPT-2026-001",
    type: "Tuition Fee",
    amount: 92000,
    date: "05 Jun 2026",
    status: "Paid",
  },
  {
    id: "fee-2",
    receipt: "RCPT-2026-002",
    type: "Hostel Fee",
    amount: 42000,
    date: "08 Jun 2026",
    status: "Paid",
  },
  {
    id: "fee-3",
    receipt: "RCPT-2026-003",
    type: "Library and Lab Fee",
    amount: 14000,
    date: "10 Jun 2026",
    status: "Paid",
  },
];

export const issuedBooks = [
  {
    id: "book-1",
    title: "Introduction to Algorithms",
    author: "Cormen, Leiserson, Rivest, Stein",
    issueDate: "10 Jun 2026",
    dueDate: "01 Jul 2026",
    fine: 0,
  },
  {
    id: "book-2",
    title: "Database System Concepts",
    author: "Silberschatz, Korth, Sudarshan",
    issueDate: "12 Jun 2026",
    dueDate: "03 Jul 2026",
    fine: 0,
  },
];

export const digitalResources = [
  "IEEE Xplore Digital Library",
  "ACM Student Research Portal",
  "NPTEL Course Archive",
  "Springer Computer Science Collection",
];

export const calendarEvents = [
  {
    date: "30 Jun",
    title: "Placement readiness workshop",
    type: "Placement",
  },
  {
    date: "02 Jul",
    title: "DBMS assignment deadline",
    type: "Assignment",
  },
  {
    date: "08 Jul",
    title: "Mid-semester examinations begin",
    type: "Exam",
  },
  {
    date: "15 Jul",
    title: "Academic council interaction",
    type: "Event",
  },
];

export const downloads = [
  {
    title: "Hall Ticket",
    description: "Mid-semester examination hall ticket",
    type: "PDF",
  },
  {
    title: "Fee Receipt",
    description: "Latest semester payment receipt",
    type: "PDF",
  },
  {
    title: "Class Timetable",
    description: "Semester 5 weekly timetable",
    type: "PDF",
  },
  {
    title: "Course Syllabus",
    description: "All enrolled course syllabus files",
    type: "ZIP",
  },
  {
    title: "Student ID Card",
    description: "Digital student identification card",
    type: "PDF",
  },
];

export const messages = [
  {
    id: "msg-1",
    from: "Dr. Meera Iyer",
    subject: "DBMS project review",
    date: "29 Jun 2026",
    preview: "Please bring your ER diagram and schema draft for tomorrow's review.",
    body: "Please bring your ER diagram, relational schema, normalization notes, and implementation plan for tomorrow's review session.",
  },
  {
    id: "msg-2",
    from: "Placement Cell",
    subject: "Resume clinic invitation",
    date: "28 Jun 2026",
    preview: "You are invited to attend the resume clinic before the placement drive.",
    body: "The placement cell is conducting a resume clinic for shortlisted students this Friday. Carry an updated resume and portfolio links.",
  },
];

export const faqs = [
  {
    question: "How do I download my hall ticket?",
    answer: "Open Downloads, choose Hall Ticket, and use the download action.",
  },
  {
    question: "Where can I check low attendance?",
    answer: "Open Attendance to view subject-wise percentages and warning badges.",
  },
  {
    question: "How do I contact technical support?",
    answer: "Use the Help page and raise a ticket with your student ID.",
  },
];