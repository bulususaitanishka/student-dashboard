export const ROUTE_PATHS = {
  landing: "/",

  auth: {
    studentLogin: "/login/student",
    adminLogin: "/login/admin",
    forgotPassword: "/forgot-password",
  },

  admin: {
    dashboard: "/admin/dashboard",
    students: "/admin/students",
    faculty: "/admin/faculty",
    departments: "/admin/departments",
    courses: "/admin/courses",
    attendance: "/admin/attendance",
    marks: "/admin/marks",
    assignments: "/admin/assignments",
    library: "/admin/library",
    fees: "/admin/fees",
    hostel: "/admin/hostel",
    transport: "/admin/transport",
    placements: "/admin/placements",
    reports: "/admin/reports",
    analytics: "/admin/analytics",
    calendar: "/admin/calendar",
    messages: "/admin/messages",
    notifications: "/admin/notifications",
    settings: "/admin/settings",
  },

  student: {
    dashboard: "/student/dashboard",
    profile: "/student/profile",
    attendance: "/student/attendance",
    courses: "/student/courses",
    assignments: "/student/assignments",
    grades: "/student/grades",
    transcript: "/student/transcript",
    results: "/student/results",
    cgpa: "/student/cgpa",
    calendar: "/student/calendar",
    timetable: "/student/timetable",
    exams: "/student/exams",
    fees: "/student/fees",
    library: "/student/library",
    certificates: "/student/certificates",
    achievements: "/student/achievements",
    internships: "/student/internships",
    placements: "/student/placements",
    downloads: "/student/downloads",
    notifications: "/student/notifications",
    messages: "/student/messages",
    settings: "/student/settings",
    help: "/student/help",
  },

  system: {
    unauthorized: "/unauthorized",
    notFound: "*",
  },
};

export const PUBLIC_ROUTES = [
  ROUTE_PATHS.landing,
  ROUTE_PATHS.auth.studentLogin,
  ROUTE_PATHS.auth.adminLogin,
  ROUTE_PATHS.auth.forgotPassword,
  ROUTE_PATHS.system.unauthorized,
];

export const ADMIN_ROUTES = Object.values(ROUTE_PATHS.admin);

export const STUDENT_ROUTES = Object.values(ROUTE_PATHS.student);