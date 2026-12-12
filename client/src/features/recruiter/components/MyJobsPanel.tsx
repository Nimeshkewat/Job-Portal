import { BriefcaseBusiness, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import { useDeleteRecruiterJob, useUpdateRecruiterJob } from "../hooks/useManageJob";
import { useRecruiterJobs } from "../hooks/useRecruiterJobs";
import type { JobFormInput, JobFormValues } from "../schemas";
import type { RecruiterJob } from "../types";
import { toJobPayload } from "../utils";
import JobForm from "./JobForm";

function getJobFormValues(job: RecruiterJob): JobFormInput {
  return {
    title: job.title,
    description: job.description,
    requirements: job.requirements.join("\n"),
    salary: String(job.salary),
    experience: String(job.experience),
    location: job.location,
    jobType: job.jobType,
    position: job.position,
  };
}

function MyJobsPanel() {
  const jobsQuery = useRecruiterJobs();
  const updateJob = useUpdateRecruiterJob();
  const deleteJob = useDeleteRecruiterJob();
  const [editingJob, setEditingJob] = useState<RecruiterJob | null>(null);
  const [jobToDelete, setJobToDelete] = useState<RecruiterJob | null>(null);

  const saveJob = (values: JobFormValues) => {
    if (!editingJob) return;

    updateJob.mutate(
      { jobId: editingJob.id, job: toJobPayload(values) },
      {
        onSuccess: () => setEditingJob(null),
      },
    );
  };

  const confirmDelete = () => {
    if (!jobToDelete) return;

    deleteJob.mutate(jobToDelete.id, {
      onSuccess: () => setJobToDelete(null),
    });
  };

  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8">
      <div className="mb-6">
        <p className="text-xs font-bold tracking-[0.14em] text-primary">
          RECRUITER PANEL
        </p>
        <h2 className="mt-2 text-xl font-bold">Your job listings</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          View and manage the jobs posted by your company.
        </p>
      </div>

      {jobsQuery.isPending && (
        <div
          className="flex min-h-32 items-center justify-center gap-3 text-sm text-muted-foreground"
          role="status"
        >
          <Spinner label="Loading your jobs" size="sm" />
          Loading your job listings…
        </div>
      )}

      {jobsQuery.isError && (
        <div className="rounded-xl border border-danger/30 bg-danger-soft p-4 text-sm text-danger">
          <p role="alert">
            {getErrorMessage(
              jobsQuery.error,
              "We couldn't load your job listings.",
            )}
          </p>
          <Button
            className="mt-3 rounded-xl"
            onClick={() => void jobsQuery.refetch()}
            type="button"
            variant="outline"
          >
            Try again
          </Button>
        </div>
      )}

      {jobsQuery.isSuccess && jobsQuery.data.length === 0 && (
        <div className="rounded-2xl border border-dashed border-border bg-muted/40 px-6 py-10 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary">
            <BriefcaseBusiness aria-hidden="true" size={22} />
          </span>
          <h3 className="mt-4 font-semibold">No jobs posted yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Jobs you post will appear here so you can manage them.
          </p>
        </div>
      )}

      {jobsQuery.isSuccess && jobsQuery.data.length > 0 && (
        <ul className="grid gap-3">
          {jobsQuery.data.map((job) => (
            <li
              className="rounded-2xl border border-border bg-background p-4 sm:p-5"
              key={job.id}
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <h3 className="truncate font-semibold">{job.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {job.location} · {job.jobType} · {job.position}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Posted {new Date(job.createdAt).toLocaleDateString()} · ₹
                    {job.salary.toLocaleString("en-IN")} per year
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Button
                    className="rounded-xl"
                    disabled={deleteJob.isPending || updateJob.isPending}
                    onClick={() => {
                      updateJob.reset();
                      setJobToDelete(null);
                      setEditingJob(job);
                    }}
                    type="button"
                    variant="outline"
                  >
                    <Pencil aria-hidden="true" size={15} />
                    Edit
                  </Button>
                  <Button
                    className="rounded-xl"
                    disabled={deleteJob.isPending || updateJob.isPending}
                    onClick={() => {
                      deleteJob.reset();
                      setEditingJob(null);
                      setJobToDelete(job);
                    }}
                    type="button"
                    variant="outline"
                  >
                    <Trash2 aria-hidden="true" size={15} />
                    Delete
                  </Button>
                </div>
              </div>

              {jobToDelete?.id === job.id && (
                <div className="mt-4 rounded-xl border border-danger/30 bg-danger-soft p-4">
                  <p className="text-sm text-danger">
                    Delete “{job.title}”? This also deletes its applications.
                    This action can’t be undone.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button
                      className="rounded-xl bg-danger text-white hover:bg-danger/90"
                      disabled={deleteJob.isPending}
                      onClick={confirmDelete}
                      type="button"
                    >
                      {deleteJob.isPending ? (
                        <>
                          <Spinner size="sm" />
                          Deleting…
                        </>
                      ) : (
                        "Confirm delete"
                      )}
                    </Button>
                    <Button
                      className="rounded-xl"
                      disabled={deleteJob.isPending}
                      onClick={() => setJobToDelete(null)}
                      type="button"
                      variant="outline"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      {updateJob.isError && (
        <p className="mt-4 text-sm text-danger" role="alert">
          {getErrorMessage(
            updateJob.error,
            "We couldn't update this job. Please try again.",
          )}
        </p>
      )}
      {deleteJob.isError && (
        <p className="mt-4 text-sm text-danger" role="alert">
          {getErrorMessage(
            deleteJob.error,
            "We couldn't delete this job. Please try again.",
          )}
        </p>
      )}
      {deleteJob.isSuccess && (
        <p className="mt-4 text-sm text-success" role="status">
          {deleteJob.data.message || "Job deleted."}
        </p>
      )}

      {editingJob && (
        <div className="mt-6 border-t border-border pt-6">
          <JobForm
            key={editingJob.id}
            error={updateJob.error}
            initialValues={getJobFormValues(editingJob)}
            isSaving={updateJob.isPending}
            onCancel={() => {
              updateJob.reset();
              setEditingJob(null);
            }}
            onSubmit={saveJob}
            submitLabel="Save changes"
          />
        </div>
      )}
    </section>
  );
}

export default MyJobsPanel;
