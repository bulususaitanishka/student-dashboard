# University ERP Portal

A production-style React University ERP Portal built for managing academic, administrative, student, finance, attendance, reports, notifications, and institutional workflows through a modern enterprise dashboard experience.

## Project Overview

University ERP Portal is a complete frontend application designed to look and feel like a real ERP system used by universities and institutions. It includes separate admin and student portals, protected authentication flows, theme customization, dashboards, reports, records management, charts, tables, command palette navigation, and responsive layouts.

The project uses Local Storage to simulate backend persistence, making it fully runnable without Node backend, Firebase, MongoDB, or Express.

## Features

- Professional landing page
- Admin login and student login
- Role-based authentication
- Protected admin and student routes
- Admin dashboard
- Student dashboard
- Student records management
- Faculty management
- Departments and courses
- Attendance dashboard
- Fees dashboard
- Transport management
- Reports and analytics
- Calendar, notifications, and settings pages
- Student profile, grades, assignments, library, downloads, messages, and help pages
- Global command palette with `Ctrl + K`
- Theme switcher with multiple themes
- Local Storage based mock data
- Responsive layout for desktop, tablet, and mobile
- Export-ready tables
- Polished enterprise UI with modern typography, spacing, cards, and dashboard components

## Tech Stack

- React
- React Hooks
- React Router DOM
- Context API
- CSS
- CSS Variables
- React Icons
- Chart.js / Recharts
- Framer Motion
- React Hook Form
- UUID
- Local Storage
- Vite

## User Roles

### Admin

Admin can access the complete ERP workspace including:

- Dashboard
- Students
- Faculty
- Departments
- Courses
- Attendance
- Fees
- Transport
- Reports
- Analytics
- Calendar
- Notifications
- Settings

### Student

Student can access only the student portal including:

- Dashboard
- Profile
- Attendance
- Courses
- Assignments
- Grades
- Fees
- Library
- Calendar
- Downloads
- Notifications
- Messages
- Settings
- Help

## Demo Credentials

### Admin Login

Email:
```txt
admin@university.edu
Pwd:
```txt
Admin@123

### Student Login

Email:
```txt
student@university.edu
Pwd:
Student@123

### Key Concepts Used
React Router :
 The app uses React Router DOM for public, authentication, admin, and student routes.

Protected Routes :
 Routes are protected based on user role. Admin users can access admin pages, while student users can access only student  pages.

Context API : 
 Context API is used for authentication state and theme state so the data can be shared across the application without passing props manually.

Local Storage :
Local Storage is used to save:
Logged-in user session
Selected theme
Mock ERP records
Demo data
Theme System
The app includes multiple themes and stores the selected theme in Local Storage.

Command Palette :
 Press Ctrl + K to open a command palette for quick navigation across pages and modules.

### Project Highlights
Enterprise-style UI
Clean dashboard layouts
Realistic university ERP data
Reusable components
Role-based access control
Responsive design
Production build support
No backend required
Future Enhancements
Backend API integration
Real database support
PDF and Excel exports
Real-time notifications
Advanced analytics
Admin audit logs
Student document upload
Payment gateway integration

### Author
Created by Sai Tanishka as a complete React University ERP Portal project.
