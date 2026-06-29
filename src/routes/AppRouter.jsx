import React, { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AdminShell from "../layout/AdminShell.jsx";
import StudentShell from "../layout/StudentShell.jsx";
import { ROUTE_PATHS } from "./routePaths";
import ProtectedRoute from "./ProtectedRoute.jsx";

const LandingPage = lazy(() => import("../pages/public/LandingPage.jsx"));
const AdminLoginPage = lazy(() => import("../pages/auth/AdminLoginPage.jsx"));
const StudentLoginPage = lazy(() => import("../pages/auth/StudentLoginPage.jsx"));
const ForgotPasswordPage = lazy(() => import("../pages/auth/ForgotPasswordPage.jsx"));
const UnauthorizedPage = lazy(() => import("../pages/system/UnauthorizedPage.jsx"));
const NotFoundPage = lazy(() => import("../pages/system/NotFoundPage.jsx"));
const AdminDashboardPage = lazy(() => import("../pages/admin/AdminDashboardPage.jsx"));
const AdminStudentsPage = lazy(() => import("../pages/admin/AdminStudentsPage.jsx"));
const AdminFacultyPage = lazy(() => import("../pages/admin/AdminFacultyPage.jsx"));
const AdminDepartmentsPage = lazy(() => import("../pages/admin/AdminDepartmentsPage.jsx"));
const AdminCoursesPage = lazy(() => import("../pages/admin/AdminCoursesPage.jsx"));
const AdminAnalyticsPage = lazy(() => import("../pages/admin/AdminAnalyticsPage.jsx"));
const AdminPlaceholderPage = lazy(() => import("../pages/admin/AdminPlaceholderPage.jsx"));
const StudentDashboardPage = lazy(() => import("../pages/student/StudentDashboardPage.jsx"));
const AdminAttendancePage = lazy(() => import("../pages/admin/AdminAttendancePage.jsx"));
const AdminFeesPage = lazy(() => import("../pages/admin/AdminFeesPage.jsx"));
const AdminReportsPage = lazy(() => import("../pages/admin/AdminReportsPage.jsx"));
const AdminTransportPage = lazy(() => import("../pages/admin/AdminTransportPage.jsx"));
const AdminCalendarPage = lazy(() => import("../pages/admin/AdminCalendarPage.jsx"));
const AdminNotificationsPage = lazy(() => import("../pages/admin/AdminNotificationsPage.jsx"));
const AdminSettingsPage = lazy(() => import("../pages/admin/AdminSettingsPage.jsx"));
const StudentProfilePage = lazy(() => import("../pages/student/StudentProfilePage.jsx"));
const StudentAttendancePage = lazy(() => import("../pages/student/StudentAttendancePage.jsx"));
const StudentCoursesPage = lazy(() => import("../pages/student/StudentCoursesPage.jsx"));
const StudentAssignmentsPage = lazy(() => import("../pages/student/StudentAssignmentsPage.jsx"));
const StudentGradesPage = lazy(() => import("../pages/student/StudentGradesPage.jsx"));
const StudentFeesPage = lazy(() => import("../pages/student/StudentFeesPage.jsx"));
const StudentLibraryPage = lazy(() => import("../pages/student/StudentLibraryPage.jsx"));
const StudentCalendarPage = lazy(() => import("../pages/student/StudentCalendarPage.jsx"));
const StudentDownloadsPage = lazy(() => import("../pages/student/StudentDownloadsPage.jsx"));
const StudentNotificationsPage = lazy(() => import("../pages/student/StudentNotificationsPage.jsx"));
const StudentMessagesPage = lazy(() => import("../pages/student/StudentMessagesPage.jsx"));
const StudentSettingsPage = lazy(() => import("../pages/student/StudentSettingsPage.jsx"));
const StudentHelpPage = lazy(() => import("../pages/student/StudentHelpPage.jsx"));

function RouteLoadingScreen() {
  return (
    <main className="routeLoadingScreen" aria-live="polite">
      <div className="loadingMark">U</div>
      <div>
        <strong>Loading University ERP</strong>
        <span>Preparing secure workspace...</span>
      </div>
    </main>
  );
}

function AppRouter() {
  return (
    <Suspense fallback={<RouteLoadingScreen />}>
      <Routes>
        <Route path={ROUTE_PATHS.landing} element={<LandingPage />} />
        <Route path={ROUTE_PATHS.auth.adminLogin} element={<AdminLoginPage />} />
        <Route path={ROUTE_PATHS.auth.studentLogin} element={<StudentLoginPage />} />
        <Route path={ROUTE_PATHS.auth.forgotPassword} element={<ForgotPasswordPage />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminShell />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to={ROUTE_PATHS.admin.dashboard} replace />} />
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="students" element={<AdminStudentsPage />} />
          <Route path="faculty" element={<AdminFacultyPage />} />
          <Route path="departments" element={<AdminDepartmentsPage />} />
          <Route path="courses" element={<AdminCoursesPage />} />
          <Route path="analytics" element={<AdminAnalyticsPage />} />
          <Route path="attendance" element={<AdminAttendancePage />} />
          <Route path="fees" element={<AdminFeesPage />} />
          <Route path="reports" element={<AdminReportsPage />} />
          <Route path="transport" element={<AdminTransportPage />} />
          <Route path="calendar" element={<AdminCalendarPage />} />
          <Route path="notifications" element={<AdminNotificationsPage />} />
          <Route path="settings" element={<AdminSettingsPage />} /> 
          </Route>  

        <Route
          path="/student"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentShell />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to={ROUTE_PATHS.student.dashboard} replace />} />
          <Route path="dashboard" element={<StudentDashboardPage />} />
          <Route path="profile" element={<StudentProfilePage />} />
          <Route path="attendance" element={<StudentAttendancePage />} />
          <Route path="courses" element={<StudentCoursesPage />} />
          <Route path="assignments" element={<StudentAssignmentsPage />} />
          <Route path="grades" element={<StudentGradesPage />} />
          <Route path="fees" element={<StudentFeesPage />} />
          <Route path="library" element={<StudentLibraryPage />} />
          <Route path="calendar" element={<StudentCalendarPage />} />
          <Route path="downloads" element={<StudentDownloadsPage />} />
          <Route path="notifications" element={<StudentNotificationsPage />} />
          <Route path="messages" element={<StudentMessagesPage />} />
          <Route path="settings" element={<StudentSettingsPage />} />
          <Route path="help" element={<StudentHelpPage />} />
        </Route>

        <Route path={ROUTE_PATHS.system.unauthorized} element={<UnauthorizedPage />} />
        <Route path={ROUTE_PATHS.system.notFound} element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}

export default AppRouter;