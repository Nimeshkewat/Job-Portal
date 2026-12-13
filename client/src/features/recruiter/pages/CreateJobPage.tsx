import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import JobForm from "../components/JobForm";
import { useCompany } from "../hooks/useCompany";
import { usePostJob } from "../hooks/usePostJob";
import type { JobFormValues } from "../schemas";
import { toJobPayload } from "../utils";

function CreateJobPage() {
  const companyQuery = useCompany();
  const postJob = usePostJob();
  const navigate = useNavigate();
  const company = companyQuery.data;

  const submitJob = (values: JobFormValues) => {
    postJob.mutate(toJobPayload(values), {
      onSuccess: () => navigate("/recruiter/jobs"),
    });
  };

  if (companyQuery.isPending) {
    return (
      <div className="flex min-h-40 items-center justify-center gap-3 text-sm text-muted-foreground" role="status">
        <Spinner label="Checking company approval" size="md" />
        Checking company approval…
      </div>
    );
  }

  if (companyQuery.isError) {
    return (
      <p className="rounded-xl border border-danger/30 bg-danger-soft p-4 text-sm text-danger" role="alert">
        {getErrorMessage(
          companyQuery.error,
          "We couldn't check your company approval.",
        )}
      </p>
    );
  }

  if (!company || company.approvalStatus !== "approved") {
    return (
      <section className="rounded-2xl border border-primary/30 bg-primary-soft p-6">
        <h2 className="font-semibold text-primary">
          Company approval required
        </h2>
        <p className="mt-2 text-sm leading-6 text-primary">
          You can post a job after your company profile has been approved.
        </p>
        <Button
          className="mt-4 rounded-xl"
          render={<Link to="/recruiter/company" />}
          variant="outline"
        >
          Review company profile
        </Button>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <JobForm
        error={postJob.error}
        heading="Post a job"
        isSaving={postJob.isPending}
        onSubmit={submitJob}
      />
    </div>
  );
}

export default CreateJobPage;
