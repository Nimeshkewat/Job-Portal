import { Building2, Clock3, XCircle } from "lucide-react";
import { Link, Navigate, NavLink, Outlet, useMatch } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import { useCompany } from "../hooks/useCompany";

function RecruiterLayout() {
  const companyQuery = useCompany();
  const companySettingsMatch = useMatch("/recruiter/company");
  const company = companyQuery.data;

  if (companyQuery.isPending) {
    return (
      <main className="grid min-h-[calc(100vh-4.5rem)] place-items-center px-5">
        <div
          className="flex items-center gap-3 text-sm text-muted-foreground"
          role="status"
        >
          <Spinner label="Loading recruiter workspace" size="md" />
          Loading recruiter workspace…
        </div>
      </main>
    );
  }

  if (companyQuery.isError) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-12">
        <section
          className="rounded-2xl border border-danger/30 bg-danger-soft p-6 text-sm text-danger"
          role="alert"
        >
          <p>
            {getErrorMessage(
              companyQuery.error,
              "We couldn't load your recruiter workspace.",
            )}
          </p>
          <Button
            className="mt-4 rounded-xl"
            onClick={() => void companyQuery.refetch()}
            type="button"
            variant="outline"
          >
            Try again
          </Button>
        </section>
      </main>
    );
  }

  if (!company && !companySettingsMatch) {
    return <Navigate replace to="/recruiter/company" />;
  }

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `shrink-0 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
      isActive
        ? "bg-primary text-primary-foreground"
        : "text-muted-foreground hover:bg-muted hover:text-foreground"
    }`;

  return (
    <main className="min-h-[calc(100vh-4.5rem)] px-4 py-6 sm:px-6 sm:py-9">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-primary">
              RECRUITER WORKSPACE
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              {company?.name ?? "Set up your company"}
            </h1>
          </div>
          {company && (
            <Link
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
              to="/recruiter/company"
            >
              <Building2 aria-hidden="true" size={16} />
              Company settings
            </Link>
          )}
        </header>

        <nav
          aria-label="Recruiter workspace"
          className="mt-6 flex gap-2 overflow-x-auto border-b border-border pb-4"
        >
          <NavLink className={navClass} end to="/recruiter">
            Overview
          </NavLink>
          <NavLink className={navClass} to="/recruiter/jobs">
            Jobs
          </NavLink>
          <NavLink className={navClass} to="/recruiter/applications">
            Applications
          </NavLink>
          <NavLink className={navClass} to="/recruiter/company">
            Company
          </NavLink>
        </nav>

        {company && company.approvalStatus !== "approved" && (
          <section
            className={`mt-5 flex items-start gap-3 rounded-2xl border p-4 text-sm leading-6 ${
              company.approvalStatus === "rejected"
                ? "border-danger/30 bg-danger-soft text-danger"
                : "border-primary/30 bg-primary-soft text-primary"
            }`}
            role="status"
          >
            {company.approvalStatus === "rejected" ? (
              <XCircle aria-hidden="true" className="mt-1 shrink-0" size={18} />
            ) : (
              <Clock3 aria-hidden="true" className="mt-1 shrink-0" size={18} />
            )}
            <p>
              {company.approvalStatus === "rejected"
                ? "Your company profile needs changes before job listings can go live. Update your profile or contact support."
                : "Your company profile is awaiting review. New job postings will be available after approval."}
            </p>
          </section>
        )}

        <section className="mt-6">
          <Outlet />
        </section>
      </div>
    </main>
  );
}

export default RecruiterLayout;
