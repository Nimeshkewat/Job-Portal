import { ArrowRight, BriefcaseBusiness, Building2, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { useCompanyApplications } from "@/features/application/hooks/useCompanyApplications";
import { Spinner } from "@/components/ui/spinner";
import { useCompany } from "../hooks/useCompany";
import { useRecruiterJobs } from "../hooks/useRecruiterJobs";

function RecruiterDashboard() {
  const companyQuery = useCompany();
  const jobsQuery = useRecruiterJobs();
  const applicationsQuery = useCompanyApplications(1, 1);
  const company = companyQuery.data;

  const shortcuts = [
    {
      label: "Manage jobs",
      description: "Edit listings, post roles, and open candidate lists.",
      to: "/recruiter/jobs",
      icon: BriefcaseBusiness,
    },
    {
      label: "Review applications",
      description: "See candidates across your company’s job listings.",
      to: "/recruiter/applications",
      icon: Users,
    },
    {
      label: "Company profile",
      description: "Update company details, website, and logo.",
      to: "/recruiter/company",
      icon: Building2,
    },
  ];

  return (
    <div className="grid gap-6">
      <header>
        <h2 className="text-2xl font-bold tracking-tight">
          Welcome{company ? `, ${company.name}` : ""}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Manage your hiring activity from one workspace.
        </p>
      </header>

      <section
        aria-label="Recruiter activity"
        className="grid gap-4 sm:grid-cols-2"
      >
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Job listings</p>
            <BriefcaseBusiness
              aria-hidden="true"
              className="text-primary"
              size={18}
            />
          </div>
          <p className="mt-3 text-3xl font-bold">
            {jobsQuery.isPending ? (
              <Spinner label="Loading job count" size="sm" />
            ) : jobsQuery.isError ? (
              "—"
            ) : (
              jobsQuery.data.length
            )}
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Applications</p>
            <Users aria-hidden="true" className="text-primary" size={18} />
          </div>
          <p className="mt-3 text-3xl font-bold">
            {applicationsQuery.isPending ? (
              <Spinner label="Loading application count" size="sm" />
            ) : applicationsQuery.isError ? (
              "—"
            ) : (
              applicationsQuery.data.pagination.total
            )}
          </p>
        </div>
      </section>

      <section>
        <h3 className="mb-3 text-lg font-bold">Quick access</h3>
        <div className="grid gap-3 md:grid-cols-3">
          {shortcuts.map(({ label, description, to, icon: Icon }) => (
            <Link
              className="group rounded-2xl border border-border bg-card p-5 transition hover:border-primary/40 hover:shadow-md"
              key={to}
              to={to}
            >
              <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary">
                  <Icon aria-hidden="true" size={19} />
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary"
                  size={17}
                />
              </div>
              <h3 className="mt-4 font-semibold">{label}</h3>
              <p className="mt-1 text-sm leading-5 text-muted-foreground">
                {description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default RecruiterDashboard;
