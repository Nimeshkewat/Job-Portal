import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  Users,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useProfile } from "@/features/user/hooks/useProfile";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import { useApplyJob } from "../hooks/useApplyJob";
import { useFetchJob } from "../hooks/useFetchJob";
import { useJobApplicationStatus } from "../hooks/useJobApplicationStatus";

function formatSalary(salary: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(salary);
}

function formatStatus(status: string) {
  return status.charAt(0) + status.slice(1).toLowerCase();
}

function JobDetails() {
  const { jobId = "" } = useParams();
  const jobQuery = useFetchJob(jobId);
  const profileQuery = useProfile();
  const user = profileQuery.data?.success ? profileQuery.data.user : undefined;
  const isCandidate = user?.role === "student";
  const applicationStatusQuery = useJobApplicationStatus(
    jobId,
    isCandidate,
  );
  const applyMutation = useApplyJob();
  const job = jobQuery.data?.job;
  const application = applicationStatusQuery.data?.application;
  const hasApplied = Boolean(application) || applyMutation.isSuccess;
  const companyWebsite =
    job?.company.website &&
    /^https?:\/\/\S+$/i.test(job.company.website)
      ? job.company.website
      : undefined;

  if (jobQuery.isPending) {
    return (
      <main className="grid min-h-[calc(100vh-4.5rem)] place-items-center px-5">
        <div className="flex items-center gap-3 text-sm text-muted-foreground" role="status">
          <Spinner label="Loading job details" size="md" />
          Loading job details…
        </div>
      </main>
    );
  }

  if (jobQuery.isError || !job) {
    return (
      <main className="mx-auto grid min-h-[calc(100vh-4.5rem)] max-w-3xl place-items-center px-5 py-12">
        <section className="w-full rounded-2xl border border-danger/30 bg-danger-soft p-8 text-center">
          <h1 className="text-xl font-bold text-foreground">
            We couldn&apos;t load this job
          </h1>
          <p className="mt-2 text-sm text-danger" role="alert">
            {getErrorMessage(
              jobQuery.error,
              "This job may have been removed or is no longer available.",
            )}
          </p>
          <Button
            className="mt-5 rounded-xl"
            render={<Link to="/jobs" />}
            variant="outline"
          >
            <ArrowLeft aria-hidden="true" size={16} />
            Browse jobs
          </Button>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-4.5rem)] bg-muted/20">
      <section className="border-b border-border bg-linear-to-br from-background via-primary-soft/40 to-background px-5 py-8 md:px-8 md:py-12">
        <div className="mx-auto max-w-6xl">
          <Link
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-primary"
            to="/jobs"
          >
            <ArrowLeft aria-hidden="true" size={16} />
            Back to jobs
          </Link>
          <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center">
            {job.company.logoUrl ? (
              <img
                alt={`${job.company.name} logo`}
                className="size-16 rounded-2xl border border-border bg-card object-cover"
                src={job.company.logoUrl}
              />
            ) : (
              <span
                aria-hidden="true"
                className="grid size-16 place-items-center rounded-2xl bg-primary-soft text-2xl font-bold text-primary"
              >
                {job.company.name.slice(0, 1).toUpperCase()}
              </span>
            )}
            <div className="min-w-0">
              <p className="text-sm font-semibold text-primary">
                {job.company.name}
              </p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {job.title}
              </h1>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin aria-hidden="true" size={16} />
                  {job.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BriefcaseBusiness aria-hidden="true" size={16} />
                  {job.position} · {job.jobType}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 aria-hidden="true" size={16} />
                  {job.experience} years experience
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 md:px-8 md:py-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="grid content-start gap-6">
          <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h2 className="text-xl font-bold">About the role</h2>
            <p className="mt-4 whitespace-pre-line text-sm leading-7 text-muted-foreground">
              {job.description}
            </p>
          </section>
          <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h2 className="text-xl font-bold">Requirements</h2>
            {job.requirements.length > 0 ? (
              <ul className="mt-4 grid gap-3">
                {job.requirements.map((requirement, index) => (
                  <li
                    className="flex items-start gap-3 text-sm leading-6 text-muted-foreground"
                    key={`${requirement}-${index}`}
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-primary"
                      size={16}
                    />
                    {requirement}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-muted-foreground">
                No specific requirements were listed.
              </p>
            )}
          </section>
          {job.company.description && (
            <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <h2 className="text-xl font-bold">About {job.company.name}</h2>
              <p className="mt-4 whitespace-pre-line text-sm leading-7 text-muted-foreground">
                {job.company.description}
              </p>
              {companyWebsite && (
                <a
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  href={companyWebsite}
                  rel="noreferrer"
                  target="_blank"
                >
                  Company website
                  <ArrowUpRight aria-hidden="true" size={15} />
                </a>
              )}
            </section>
          )}
        </div>

        <aside className="h-fit rounded-2xl border border-border bg-card p-6 shadow-sm lg:sticky lg:top-24">
          <p className="text-xs font-bold tracking-[0.12em] text-primary">
            COMPENSATION
          </p>
          <p className="mt-2 text-2xl font-bold text-foreground">
            {formatSalary(job.salary)}
          </p>
          <p className="text-sm text-muted-foreground">per year</p>
          <div className="my-5 grid gap-3 border-y border-border py-5 text-sm">
            <p className="flex items-center gap-2 text-muted-foreground">
              <BriefcaseBusiness aria-hidden="true" size={16} />
              {job.position} · {job.jobType}
            </p>
            <p className="flex items-center gap-2 text-muted-foreground">
              <Users aria-hidden="true" size={16} />
              {job.experience} years experience
            </p>
            <p className="flex items-center gap-2 text-muted-foreground">
              <CalendarDays aria-hidden="true" size={16} />
              Posted {new Date(job.createdAt).toLocaleDateString()}
            </p>
          </div>

          {profileQuery.isPending ? (
            <div className="flex min-h-11 items-center justify-center gap-2 text-sm text-muted-foreground" role="status">
              <Spinner label="Checking your account" size="sm" />
              Checking account…
            </div>
          ) : isCandidate ? (
            applicationStatusQuery.isPending ? (
              <div className="flex min-h-11 items-center justify-center gap-2 text-sm text-muted-foreground" role="status">
                <Spinner label="Checking application status" size="sm" />
                Checking application…
              </div>
            ) : hasApplied ? (
              <div className="rounded-xl border border-success/30 bg-success-soft p-4 text-sm">
                <p className="font-semibold text-success">You applied</p>
                {application && (
                  <p className="mt-1 text-success">
                    Status: {formatStatus(application.status)}
                  </p>
                )}
              </div>
            ) : (
              <Button
                className="min-h-11 w-full rounded-xl"
                disabled={applyMutation.isPending || applicationStatusQuery.isError}
                onClick={() => applyMutation.mutate(job.id)}
                type="button"
              >
                {applyMutation.isPending ? (
                  <>
                    <Spinner size="sm" />
                    Applying…
                  </>
                ) : (
                  "Apply for this job"
                )}
              </Button>
            )
          ) : profileQuery.data?.success ? (
            <p className="rounded-xl bg-muted p-4 text-sm leading-6 text-muted-foreground">
              Job applications are available to candidate accounts.
            </p>
          ) : (
            <Button
              className="min-h-11 w-full rounded-xl"
              render={<Link to="/login" />}
            >
              Log in to apply
            </Button>
          )}

          {isCandidate &&
            !user?.resumeUrl &&
            !hasApplied &&
            !applicationStatusQuery.isPending && (
              <p className="mt-3 rounded-xl border border-primary/30 bg-primary-soft p-3 text-xs leading-5 text-primary">
                You haven&apos;t added a resume yet.{" "}
                <Link className="font-semibold underline" to="/profile">
                  Upload one from your profile
                </Link>
                . You can still apply without it.
              </p>
            )}
          {applicationStatusQuery.isError && isCandidate && (
            <p className="mt-3 text-xs leading-5 text-danger" role="alert">
              We couldn&apos;t check your application status. Please refresh
              before applying.
            </p>
          )}
          {applyMutation.isError && (
            <p className="mt-3 text-sm leading-5 text-danger" role="alert">
              {getErrorMessage(
                applyMutation.error,
                "Your application could not be submitted. Please try again.",
              )}
            </p>
          )}
          <p className="mt-4 text-center text-xs leading-5 text-muted-foreground">
            Your candidate profile, including any resume you&apos;ve added, will
            be shared with the recruiter.
          </p>
        </aside>
      </div>
    </main>
  );
}

export default JobDetails;
