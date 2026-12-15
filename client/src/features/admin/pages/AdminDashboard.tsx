import {
  BriefcaseBusiness,
  Building2,
  ClipboardList,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import { useAdminDashboard } from "../hooks/useAdminDashboard";

const dateFormatter = new Intl.DateTimeFormat(undefined, {
  dateStyle: "medium",
});

function AdminDashboard() {
  const dashboardQuery = useAdminDashboard();
  const dashboard = dashboardQuery.data;

  if (dashboardQuery.isPending) {
    return (
      <div
        className="flex min-h-64 items-center justify-center gap-3 text-sm text-muted-foreground"
        role="status"
      >
        <Spinner label="Loading admin dashboard" size="md" />
        Loading admin dashboard…
      </div>
    );
  }

  if (dashboardQuery.isError || !dashboard) {
    return (
      <section
        className="rounded-2xl border border-danger/30 bg-danger-soft p-6 text-sm text-danger"
        role="alert"
      >
        <p>
          {getErrorMessage(
            dashboardQuery.error,
            "We couldn't load the admin dashboard.",
          )}
        </p>
        <Button
          className="mt-4 rounded-xl"
          onClick={() => void dashboardQuery.refetch()}
          type="button"
          variant="outline"
        >
          Try again
        </Button>
      </section>
    );
  }

  const metrics = [
    {
      label: "Total users",
      value: dashboard.users.total,
      detail: `${dashboard.users.students} candidates · ${dashboard.users.recruiters} recruiters`,
      icon: Users,
    },
    {
      label: "Companies",
      value: dashboard.companies.total,
      detail: `${dashboard.companies.pending} awaiting review`,
      icon: Building2,
    },
    {
      label: "Job listings",
      value: dashboard.jobs.total,
      detail: "Across all companies",
      icon: BriefcaseBusiness,
    },
    {
      label: "Applications",
      value: dashboard.applications.total,
      detail: "Submitted by candidates",
      icon: ClipboardList,
    },
  ];

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-8 md:px-8">
      <header>
        <p className="text-xs font-bold tracking-[0.14em] text-primary">
          ADMINISTRATION
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Admin dashboard
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Overview of users, company reviews, job listings, and applications.
        </p>
      </header>

      <section
        aria-label="Platform overview"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {metrics.map(({ label, value, detail, icon: Icon }) => (
          <article
            className="rounded-2xl border border-border bg-card p-5 shadow-sm"
            key={label}
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{label}</p>
              <Icon aria-hidden="true" className="text-primary" size={19} />
            </div>
            <p className="mt-3 text-3xl font-bold">{value.toLocaleString()}</p>
            <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-bold">Company reviews</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Current approval status breakdown
              </p>
            </div>
            <span className="rounded-full bg-primary-soft px-3 py-1 text-sm font-semibold text-primary">
              {dashboard.companies.pending} pending
            </span>
          </div>
          <dl className="mt-5 grid grid-cols-3 gap-3">
            {[
              ["Pending", dashboard.companies.pending],
              ["Approved", dashboard.companies.approved],
              ["Rejected", dashboard.companies.rejected],
            ].map(([label, count]) => (
              <div className="rounded-xl bg-muted/50 p-3" key={label}>
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="mt-1 text-xl font-bold">{count}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-muted-foreground">
            {dashboard.users.blocked.toLocaleString()} blocked{" "}
            {dashboard.users.blocked === 1 ? "user" : "users"}
          </p>
        </article>

        <article className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <h2 className="font-bold">Recent companies</h2>
          {dashboard.recentCompanies.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">
              No company profiles yet.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-border">
              {dashboard.recentCompanies.map((company) => (
                <li
                  className="flex items-center justify-between gap-4 py-3"
                  key={company.id}
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      {company.name}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {dateFormatter.format(new Date(company.createdAt))}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-xs capitalize text-muted-foreground">
                    {company.approvalStatus}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </article>

        <article className="rounded-2xl border border-border bg-card p-5 sm:p-6 lg:col-span-2">
          <h2 className="font-bold">Recent job listings</h2>
          {dashboard.recentJobs.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">
              No job listings yet.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-border">
              {dashboard.recentJobs.map((job) => (
                <li
                  className="flex flex-wrap items-center justify-between gap-2 py-3"
                  key={job.id}
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{job.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {job.company.name}
                    </p>
                  </div>
                  <time
                    className="text-xs text-muted-foreground"
                    dateTime={job.createdAt}
                  >
                    {dateFormatter.format(new Date(job.createdAt))}
                  </time>
                </li>
              ))}
            </ul>
          )}
        </article>
      </section>
    </div>
  );
}

export default AdminDashboard;
