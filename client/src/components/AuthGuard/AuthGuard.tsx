import { useProfile } from "@/features/user/hooks/useProfile";
import type React from "react";
import { Spinner } from "../ui/spinner";
import { Navigate } from "react-router-dom";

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

export const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const { data, isLoading } = useProfile();
  if (isLoading) return <PageLoader />;

  if (!data?.success) return <Navigate to="/" replace />;
  return children;
};

export const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { data, isLoading } = useProfile();
  if (isLoading) return <PageLoader />;

  if (data?.success) {
    const role = data.user.role;
    if (role === "admin") return <Navigate to="/admin" replace />;
    if (role === "recruiter") return <Navigate to="/recruiter" replace />;
    return <Navigate to="/" replace />;
  }
  return children;
};

export const RecruiterRoute = ({ children }: { children: React.ReactNode }) => {
  const { data, isLoading } = useProfile();
  if (isLoading) return <PageLoader />;

  if (!data?.success) return <Navigate to="/" replace />;
  if (data.user.role !== "recruiter") return <Navigate to="/" replace />;

  return children;
};

export const StudentRoute = ({ children }: { children: React.ReactNode }) => {
  const { data, isLoading } = useProfile();
  if (isLoading) return <PageLoader />;

  if (!data?.success) return <Navigate to="/" replace />;
  if (data.user.role !== "student") return <Navigate to="/" replace />;

  return children;
};

export const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { data, isLoading } = useProfile();
  if (isLoading) return <PageLoader />;

  if (!data?.success) return <Navigate to="/" replace />;
  if (data.user.role !== "admin") return <Navigate to="/" replace />;

  return children;
};
