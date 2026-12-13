import { ArrowLeft, ArrowRight, BriefcaseBusiness, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useCompanyApplications } from "@/features/application/hooks/useCompanyApplications";
import { useJobApplicants } from "@/features/application/hooks/useJobApplicants";
import { useUpdateApplicationStatus } from "@/features/application/hooks/useUpdateApplicationStatus";
import type { ApplicationStatus } from "@/features/application/types";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";

const PAGE_SIZE = 10;

function statusStyle(status: ApplicationStatus) {
  if (status === "ACCEPTED") return "bg-success-soft text-success";
  if (status === "REJECTED") return "bg-danger-soft text-danger";
  return "bg-primary-soft text-primary";
}

function CompanyApplicationsPanel({ jobId }: { jobId?: string }) {
  const [page, setPage] = useState(1);
  const companyApplicationsQuery = useCompanyApplications(
    page,
    PAGE_SIZE,
    !jobId,
  );
  const jobApplicantsQuery = useJobApplicants(
    jobId ?? "",
    page,
    PAGE_SIZE,
    Boolean(jobId),
  );
  const applicationsQuery = jobId
    ? jobApplicantsQuery
    : companyApplicationsQuery;
  const updateStatus = useUpdateApplicationStatus();
  const data = applicationsQuery.data;
  const applications = data?.applications ?? [];
  const pagination = data?.pagination;

  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8">
      <div className="mb-6">
        <p className="text-xs font-bold tracking-[0.14em] text-primary">
          RECRUITER PANEL
        </p>
        <h2 className="mt-2 text-xl font-bold">
          {jobId ? "Applicants for this job" : "Candidate applications"}
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {jobId
            ? "Review candidates for this role and update their application status."
            : "Review candidate profiles and update the status of each application."}
        </p>
      </div>

      {applicationsQuery.isPending && (
        <div className="flex min-h-32 items-center justify-center gap-3 text-sm text-muted-foreground" role="status">
          <Spinner label="Loading candidate applications" size="sm" />
          Loading applications…
        </div>
      )}

      {applicationsQuery.isError && (
        <div className="rounded-xl border border-danger/30 bg-danger-soft p-4 text-sm text-danger">
          <p role="alert">
            {getErrorMessage(
              applicationsQuery.error,
              "We couldn't load candidate applications.",
            )}
          </p>
          <Button
            className="mt-3 rounded-xl"
            onClick={() => void applicationsQuery.refetch()}
            type="button"
            variant="outline"
          >
            Try again
          </Button>
        </div>
      )}

      {applicationsQuery.isSuccess && applications.length === 0 && (
        <div className="rounded-2xl border border-dashed border-border bg-muted/40 px-6 py-10 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary">
            <BriefcaseBusiness aria-hidden="true" size={22} />
          </span>
          <h3 className="mt-4 font-semibold">
            {jobId ? "No applicants for this job yet" : "No candidate applications yet"}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {jobId
              ? "Candidates who apply for this role will appear here."
              : "Applications for your jobs will appear here."}
          </p>
        </div>
      )}

      {applicationsQuery.isSuccess && applications.length > 0 && (
        <ul className="grid gap-4">
          {applications.map((application) => (
            <li
              className="rounded-2xl border border-border bg-background p-4 sm:p-5"
              key={application.id}
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex min-w-0 items-start gap-3">
                  {application.applicant.imageUrl ? (
                    <img
                      alt=""
                      className="size-11 shrink-0 rounded-full object-cover"
                      src={application.applicant.imageUrl}
                    />
                  ) : (
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary-soft font-semibold text-primary">
                      {application.applicant.fullname
                        .slice(0, 1)
                        .toUpperCase()}
                    </span>
                  )}
                  <div className="min-w-0">
                    <h3 className="font-semibold">
                      {application.applicant.fullname}
                    </h3>
                    <a
                      className="mt-1 inline-flex items-center gap-1.5 break-all text-sm text-muted-foreground hover:text-primary"
                      href={`mailto:${application.applicant.email}`}
                    >
                      <Mail aria-hidden="true" size={14} />
                      {application.applicant.email}
                    </a>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Phone aria-hidden="true" size={14} />
                      {application.applicant.phoneNumber}
                    </p>
                    {application.applicant.bio && (
                      <p className="mt-3 whitespace-pre-line text-sm leading-6 text-muted-foreground">
                        {application.applicant.bio}
                      </p>
                    )}
                    {application.applicant.skills.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {application.applicant.skills.map((skill) => (
                          <span
                            className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground"
                            key={skill}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                    <p className="mt-3 text-xs text-muted-foreground">
                      Applied {new Date(application.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-row items-center justify-between gap-3 sm:flex-col sm:items-end">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle(application.status)}`}
                  >
                    {application.status.charAt(0) +
                      application.status.slice(1).toLowerCase()}
                  </span>
                  {application.applicant.resumeUrl && (
                    <a
                      className="text-sm font-semibold text-primary hover:underline"
                      href={application.applicant.resumeUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      View resume
                      {application.applicant.resumeOriginalName
                        ? ` (${application.applicant.resumeOriginalName})`
                        : ""}
                    </a>
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-col justify-between gap-3 border-t border-border pt-4 sm:flex-row sm:items-center">
                <Link
                  className="text-sm font-medium text-foreground hover:text-primary hover:underline"
                  to={`/jobs/${application.job.id}`}
                >
                  {application.job.title} · {application.job.location}
                </Link>
                {application.status === "PENDING" && (
                  <div className="flex gap-2">
                    <Button
                      className="rounded-xl"
                      disabled={updateStatus.isPending}
                      onClick={() =>
                        updateStatus.mutate({
                          applicationId: application.id,
                          status: "ACCEPTED",
                        })
                      }
                      type="button"
                    >
                      Accept
                    </Button>
                    <Button
                      className="rounded-xl"
                      disabled={updateStatus.isPending}
                      onClick={() =>
                        updateStatus.mutate({
                          applicationId: application.id,
                          status: "REJECTED",
                        })
                      }
                      type="button"
                      variant="outline"
                    >
                      Reject
                    </Button>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {updateStatus.isError && (
        <p className="mt-4 text-sm text-danger" role="alert">
          {getErrorMessage(
            updateStatus.error,
            "We couldn't update this application. Please try again.",
          )}
        </p>
      )}
      {updateStatus.isSuccess && (
        <p className="mt-4 text-sm text-success" role="status">
          {updateStatus.data.message || "Application status updated."}
        </p>
      )}

      {pagination && pagination.totalPages > 1 && (
        <nav
          aria-label="Candidate application pages"
          className="mt-6 flex items-center justify-center gap-3"
        >
          <Button
            className="rounded-xl"
            disabled={!pagination.hasPreviousPage}
            onClick={() => setPage((current) => current - 1)}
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
            onClick={() => setPage((current) => current + 1)}
            type="button"
            variant="outline"
          >
            Next
            <ArrowRight aria-hidden="true" size={16} />
          </Button>
        </nav>
      )}
    </section>
  );
}

export default CompanyApplicationsPanel;
