import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import SiteHeader from "./components/SiteHeader";
import { Toaster } from "./components/ui/sonner";
import { Spinner } from "./components/ui/spinner";
import {
  PrivateRoute,
  PublicRoute,
  RecruiterRoute,
  StudentRoute,
  AdminRoute,
} from "./components/AuthGuard/AuthGuard";

const Home = lazy(() => import("./features/home/pages/Home"));
const Login = lazy(() => import("./features/auth/pages/Login"));
const Register = lazy(() => import("./features/auth/pages/Register"));
const VerifyEmail = lazy(() => import("./features/auth/pages/VerifyEmail"));
const ForgotPassword = lazy(
  () => import("./features/auth/pages/ForgotPassword"),
);
const ResetPassword = lazy(() => import("./features/auth/pages/ResetPassword"));
const Profile = lazy(() => import("./features/user/pages/Profile"));
const Jobs = lazy(() => import("./features/jobs/pages/Jobs"));
const JobDetails = lazy(() => import("./features/jobs/pages/JobDetails"));
const Applications = lazy(() => import("./features/user/pages/Applications"));
const RecruiterDashboard = lazy(
  () => import("./features/recruiter/pages/RecruiterDashboard"),
);
const RecruiterLayout = lazy(
  () => import("./features/recruiter/components/RecruiterLayout"),
);
const RecruiterJobsPage = lazy(
  () => import("./features/recruiter/pages/RecruiterJobsPage"),
);
const CreateJobPage = lazy(
  () => import("./features/recruiter/pages/CreateJobPage"),
);
const EditJobPage = lazy(
  () => import("./features/recruiter/pages/EditJobPage"),
);
const RecruiterApplicationsPage = lazy(
  () => import("./features/recruiter/pages/RecruiterApplicationsPage"),
);
const RecruiterJobApplicantsPage = lazy(
  () => import("./features/recruiter/pages/RecruiterJobApplicantsPage"),
);
const CompanySettings = lazy(
  () => import("./features/recruiter/pages/CompanySettings"),
);
const AdminDashboard = lazy(
  () => import("./features/admin/pages/AdminDashboard"),
);
const AdminLayout = lazy(
  () => import("./features/admin/components/AdminLayout"),
);
const AdminUsersPage = lazy(
  () => import("./features/admin/pages/AdminUsersPage"),
);
const AdminCompaniesPage = lazy(
  () => import("./features/admin/pages/AdminCompaniesPage"),
);
const AdminJobsPage = lazy(
  () => import("./features/admin/pages/AdminJobsPage"),
);

function PageLoader() {
  return (
    <div
      className="grid min-h-[calc(100vh-4rem)] place-items-center px-4"
      role="status"
    >
      <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 text-sm text-muted-foreground shadow-lg">
        <Spinner size="lg" className="text-primary" />
        <span>Loading page…</span>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background text-foreground transition-colors">
        <SiteHeader />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/jobs/:jobId" element={<JobDetails />} />
            <Route
              path="/applications"
              element={
                <StudentRoute>
                  <Applications />
                </StudentRoute>
              }
            />
            <Route
              path="/recruiter"
              element={
                <RecruiterRoute>
                  <RecruiterLayout />
                </RecruiterRoute>
              }
            >
              <Route index element={<RecruiterDashboard />} />
              <Route path="jobs" element={<RecruiterJobsPage />} />
              <Route path="jobs/new" element={<CreateJobPage />} />
              <Route path="jobs/:jobId/edit" element={<EditJobPage />} />
              <Route
                path="jobs/:jobId/applicants"
                element={<RecruiterJobApplicantsPage />}
              />
              <Route
                path="applications"
                element={<RecruiterApplicationsPage />}
              />
              <Route path="company" element={<CompanySettings />} />
              <Route path="*" element={<Navigate to="/recruiter" replace />} />
            </Route>
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <AdminLayout />
                </AdminRoute>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="users" element={<AdminUsersPage />} />
              <Route path="companies" element={<AdminCompaniesPage />} />
              <Route path="jobs" element={<AdminJobsPage />} />
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Route>
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              }
            />
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              }
            />
            <Route
              path="/register"
              element={
                <PublicRoute>
                  <Register />
                </PublicRoute>
              }
            />
            <Route
              path="/verify-email"
              element={
                <PublicRoute>
                  <VerifyEmail />
                </PublicRoute>
              }
            />
            <Route
              path="/forgot-password"
              element={
                <PublicRoute>
                  <ForgotPassword />
                </PublicRoute>
              }
            />
            <Route
              path="/reset-password/:token"
              element={
                <PublicRoute>
                  <ResetPassword />
                </PublicRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
        <Toaster closeButton position="top-right" richColors />
      </div>
    </BrowserRouter>
  );
}

export default App;
