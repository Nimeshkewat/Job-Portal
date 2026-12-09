import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./components/theme/ThemeProvider";

import SiteHeader from "./components/SiteHeader";
import { Toaster } from "./components/ui/sonner";
import { Spinner } from "./components/ui/spinner";
import { PrivateRoute } from "./components/AuthGuard/AuthGuard";

const Home = lazy(() => import("./features/home/pages/Home"));
const Login = lazy(() => import("./features/auth/pages/Login"));
const Register = lazy(() => import("./features/auth/pages/Register"));
const VerifyEmail = lazy(() => import("./features/auth/pages/VerifyEmail"));
const ForgotPassword = lazy(
  () => import("./features/auth/pages/ForgotPassword"),
);
const ResetPassword = lazy(() => import("./features/auth/pages/ResetPassword"));
const Profile = lazy(() => import("./features/user/pages/Profile"));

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
      <ThemeProvider>
        <div className="min-h-screen bg-background text-foreground transition-colors">
          <SiteHeader />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              }
            />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/verify-email" element={<VerifyEmail />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route
                path="/reset-password/:token"
                element={<ResetPassword />}
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
          <Toaster closeButton position="top-right" richColors />
        </div>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
