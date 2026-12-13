import { Building2, CircleCheck, Clock3, XCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import CompanyForm from "../components/CompanyForm";
import JobForm from "../components/JobForm";
import MyJobsPanel from "../components/MyJobsPanel";
import CompanyApplicationsPanel from "../components/CompanyApplicationsPanel";
import { useCompany, useCreateCompany } from "../hooks/useCompany";
import { usePostJob } from "../hooks/usePostJob";
import type { JobFormValues } from "../schemas";
import { toJobPayload } from "../utils";

function RecruiterDashboard() {
  const companyQuery = useCompany();
  const createCompany = useCreateCompany();
  const postJob = usePostJob();
  const company = companyQuery.data;

  const handlePostJob = (values: JobFormValues) => {
    postJob.mutate(toJobPayload(values));
  };

  return (
    <main className="min-h-[calc(100vh-4.5rem)] px-5 py-10 md:px-8 md:py-14">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8">
          <p className="text-xs font-bold tracking-[0.14em] text-primary">
            RECRUITER WORKSPACE
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Hire your next great teammate
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
            Set up your company profile, then publish roles for candidates to
            discover.
          </p>
        </header>

        {companyQuery.isPending && (
          <div
            className="flex min-h-40 items-center justify-center gap-3 rounded-2xl border border-border bg-card text-sm text-muted-foreground"
            role="status"
          >
            <Spinner label="Loading company profile" size="md" />
            Loading your company profile…
          </div>
        )}

        {companyQuery.isError && (
          <section
            className="rounded-2xl border border-danger/30 bg-danger-soft p-6 text-sm text-danger"
            role="alert"
          >
            <p>
              {getErrorMessage(
                companyQuery.error,
                "We couldn't load your company profile.",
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
        )}

        {!companyQuery.isPending && !companyQuery.isError && !company && (
          <CompanyForm
            error={createCompany.error}
            isSaving={createCompany.isPending}
            onSubmit={(values) => createCompany.mutate(values)}
          />
        )}

        {!companyQuery.isPending && !companyQuery.isError && company && (
          <div className="grid gap-6">
            <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8">
              <div className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary">
                  <Building2 aria-hidden="true" size={23} />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-xl font-bold">{company.name}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {company.location}
                  </p>
                </div>
                <span
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                    company.approvalStatus === "approved"
                      ? "bg-success-soft text-success"
                      : company.approvalStatus === "rejected"
                        ? "bg-danger-soft text-danger"
                        : "bg-primary-soft text-primary"
                  }`}
                >
                  {company.approvalStatus === "approved" ? (
                    <CircleCheck aria-hidden="true" size={14} />
                  ) : company.approvalStatus === "rejected" ? (
                    <XCircle aria-hidden="true" size={14} />
                  ) : (
                    <Clock3 aria-hidden="true" size={14} />
                  )}
                  {company.approvalStatus}
                </span>
              </div>
              {company.approvalStatus === "pending" && (
                <p className="mt-5 rounded-xl border border-primary/30 bg-primary-soft p-4 text-sm leading-6 text-primary">
                  Your company profile is waiting for review. Job posting will
                  be available as soon as it is approved.
                </p>
              )}
              {company.approvalStatus === "rejected" && (
                <p className="mt-5 rounded-xl border border-danger/30 bg-danger-soft p-4 text-sm leading-6 text-danger">
                  Your company profile was not approved. Please contact the
                  administrator for next steps.
                </p>
              )}
            </section>

            <MyJobsPanel />
            <CompanyApplicationsPanel />

            {company.approvalStatus === "approved" && (
              <>
                {postJob.isSuccess && (
                  <p
                    className="rounded-xl border border-success/30 bg-success-soft p-4 text-sm text-success"
                    role="status"
                  >
                    {postJob.data.message || "Your job has been posted."}{" "}
                    <Link className="font-semibold underline" to="/jobs">
                      View jobs
                    </Link>
                  </p>
                )}
                <JobForm
                  error={postJob.error}
                  isSaving={postJob.isPending}
                  onSubmit={handlePostJob}
                />
              </>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

export default RecruiterDashboard;
