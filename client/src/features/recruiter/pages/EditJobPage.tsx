import { Link, useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import JobForm from "../components/JobForm";
import { useUpdateRecruiterJob } from "../hooks/useManageJob";
import { useRecruiterJobs } from "../hooks/useRecruiterJobs";
import type { JobFormInput, JobFormValues } from "../schemas";
import { toJobPayload } from "../utils";

function getJobFormValues(job: {
  title: string;
  description: string;
  requirements: string[];
  salary: number;
  experience: number;
  location: string;
  jobType: string;
  position: string;
}): JobFormInput {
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

function EditJobPage() {
  const { jobId = "" } = useParams();
  const jobsQuery = useRecruiterJobs();
  const updateJob = useUpdateRecruiterJob();
  const navigate = useNavigate();
  const job = jobsQuery.data?.find((item) => item.id === jobId);

  const submitJob = (values: JobFormValues) => {
    updateJob.mutate(
      { jobId, job: toJobPayload(values) },
      { onSuccess: () => navigate("/recruiter/jobs") },
    );
  };

  if (jobsQuery.isPending) {
    return (
      <div className="flex min-h-40 items-center justify-center gap-3 text-sm text-muted-foreground" role="status">
        <Spinner label="Loading job" size="md" />
        Loading job…
      </div>
    );
  }

  if (jobsQuery.isError) {
    return (
      <section className="rounded-xl border border-danger/30 bg-danger-soft p-5 text-sm text-danger">
        <p role="alert">
          {getErrorMessage(jobsQuery.error, "We couldn't load this job.")}
        </p>
        <Button
          className="mt-3 rounded-xl"
          onClick={() => void jobsQuery.refetch()}
          type="button"
          variant="outline"
        >
          Try again
        </Button>
      </section>
    );
  }

  if (!job) {
    return (
      <section className="rounded-2xl border border-border bg-card p-6">
        <h2 className="font-semibold">Job not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This job may have been deleted or may not belong to your company.
        </p>
        <Button
          className="mt-4 rounded-xl"
          render={<Link to="/recruiter/jobs" />}
          variant="outline"
        >
          Back to jobs
        </Button>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <JobForm
        error={updateJob.error}
        heading="Edit job"
        initialValues={getJobFormValues(job)}
        isSaving={updateJob.isPending}
        onCancel={() => navigate("/recruiter/jobs")}
        onSubmit={submitJob}
        submitLabel="Save changes"
      />
    </div>
  );
}

export default EditJobPage;
