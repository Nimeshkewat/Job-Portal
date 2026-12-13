import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  MapPin,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useAppliedApplications } from "@/features/application/hooks/useAppliedApplications";
import type { ApplicationStatus } from "@/features/application/types";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";

const PAGE_SIZE = 10;

function getPage(value: string | null) {
  const page = Number(value);
  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

function statusStyle(status: ApplicationStatus) {
  if (status === "ACCEPTED") return "bg-success-soft text-success";
  if (status === "REJECTED") return "bg-danger-soft text-danger";
  return "bg-primary-soft text-primary";
}

function Applications() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = getPage(searchParams.get("page"));
  const applicationsQuery = useAppliedApplications(page, PAGE_SIZE);
  const data = applicationsQuery.data;
  const applications = data?.applications ?? [];
  const pagination = data?.pagination;

  const changePage = (nextPage: number) => {
    const params = new URLSearchParams(searchParams);
    if (nextPage === 1) params.delete("page");
    else params.set("page", String(nextPage));
    setSearchParams(params);
  };

  return (
    <main className="min-h-[calc(100vh-4.5rem)] px-5 py-10 md:px-8 md:py-14">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <p className="text-xs font-bold tracking-[0.14em] text-primary">
            CANDIDATE WORKSPACE
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            My applications
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Keep track of the roles you have applied for and their latest
            status.
          </p>
        </header>

        {applicationsQuery.isPending && (
          <div className="flex min-h-48 items-center justify-center gap-3 rounded-2xl border border-border bg-card text-sm text-muted-foreground" role="status">
            <Spinner label="Loading applications" size="md" />
            Loading your applications…
          </div>
        )}

        {applicationsQuery.isError && (
          <section className="rounded-2xl border border-danger/30 bg-danger-soft p-6 text-sm text-danger">
            <p role="alert">
              {getErrorMessage(
                applicationsQuery.error,
                "We couldn't load your applications.",
              )}
            </p>
            <Button
              className="mt-4 rounded-xl"
              onClick={() => void applicationsQuery.refetch()}
              type="button"
              variant="outline"
            >
              Try again
            </Button>
          </section>
        )}

        {applicationsQuery.isSuccess && applications.length === 0 && (
          <section className="rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary-soft text-primary">
              <BriefcaseBusiness aria-hidden="true" size={24} />
            </span>
            <h2 className="mt-5 text-lg font-semibold">No applications yet</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              When you apply for a role, you can follow its progress here.
            </p>
            <Button className="mt-5 rounded-xl" render={<Link to="/jobs" />}>
              Browse jobs
            </Button>
          </section>
        )}

        {applicationsQuery.isSuccess && applications.length > 0 && (
          <ul className="grid gap-4">
            {applications.map((application) => (
              <li
                className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
                key={application.id}
              >
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                  <div className="flex min-w-0 gap-4">
                    {application.job.company.logoUrl ? (
                      <img
                        alt=""
                        className="size-12 shrink-0 rounded-xl object-cover"
                        src={application.job.company.logoUrl}
                      />
                    ) : (
                      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary-soft font-bold text-primary">
                        {application.job.company.name.slice(0, 1).toUpperCase()}
                      </span>
                    )}
                    <div className="min-w-0">
                      <h2 className="font-semibold text-foreground">
                        <Link
                          className="hover:text-primary hover:underline"
                          to={`/jobs/${application.job.id}`}
                        >
                          {application.job.title}
                        </Link>
                      </h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {application.job.company.name}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin aria-hidden="true" size={14} />
                          {application.job.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <BriefcaseBusiness aria-hidden="true" size={14} />
                          {application.job.position} · {application.job.jobType}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-row items-center justify-between gap-3 sm:flex-col sm:items-end">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle(application.status)}`}
                    >
                      {application.status.charAt(0) +
                        application.status.slice(1).toLowerCase()}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Applied {new Date(application.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {pagination && pagination.totalPages > 1 && (
          <nav
            aria-label="Application history pages"
            className="mt-8 flex items-center justify-center gap-3"
          >
            <Button
              className="rounded-xl"
              disabled={!pagination.hasPreviousPage}
              onClick={() => changePage(page - 1)}
              type="button"
              variant="outline"
            >
              <ArrowLeft aria-hidden="true" size={16} />
              Previous
            </Button>
            <span className="text-sm text-muted-foreground">
              Page {pagination.page} of {pagination.totalPages}
            </span>
            <Button
              className="rounded-xl"
              disabled={!pagination.hasNextPage}
              onClick={() => changePage(page + 1)}
              type="button"
              variant="outline"
            >
              Next
              <ArrowRight aria-hidden="true" size={16} />
            </Button>
          </nav>
        )}
      </div>
    </main>
  );
}

export default Applications;
