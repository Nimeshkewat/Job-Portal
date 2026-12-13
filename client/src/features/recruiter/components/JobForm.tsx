import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import { jobSchema, type JobFormInput, type JobFormValues } from "../schemas";

const blankValues: JobFormInput = {
  title: "",
  description: "",
  requirements: "",
  salary: "",
  experience: "0",
  location: "",
  jobType: "",
  position: "",
};

function JobForm({
  isSaving,
  error,
  onSubmit,
  initialValues = blankValues,
  submitLabel = "Post job",
  heading = "Post a job",
  onCancel,
}: {
  isSaving: boolean;
  error: unknown;
  onSubmit: (values: JobFormValues) => void;
  initialValues?: JobFormInput;
  submitLabel?: string;
  heading?: string;
  onCancel?: () => void;
}) {
  const form = useForm<JobFormInput, unknown, JobFormValues>({
    resolver: zodResolver(jobSchema),
    defaultValues: initialValues,
  });
  const errors = form.formState.errors;

  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8">
      <div className="mb-6">
        <p className="text-xs font-bold tracking-[0.14em] text-primary">
          {heading === "Edit job" ? "JOB DETAILS" : "NEW OPPORTUNITY"}
        </p>
        <h2 className="mt-2 text-xl font-bold">{heading}</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Share the role details with candidates. Requirements can be entered
          one per line.
        </p>
      </div>
      <form
        className="grid gap-4 sm:grid-cols-2"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <label className="grid gap-2 text-sm font-medium sm:col-span-2">
          Job title
          <Input
            aria-invalid={Boolean(errors.title)}
            placeholder="e.g. Frontend Developer"
            {...form.register("title")}
          />
          {errors.title && (
            <span className="text-xs text-danger">{errors.title.message}</span>
          )}
        </label>
        <label className="grid gap-2 text-sm font-medium sm:col-span-2">
          Description
          <textarea
            aria-invalid={Boolean(errors.description)}
            className="min-h-32 rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            placeholder="Describe the role and what the successful candidate will do."
            {...form.register("description")}
          />
          {errors.description && (
            <span className="text-xs text-danger">
              {errors.description.message}
            </span>
          )}
        </label>
        <label className="grid gap-2 text-sm font-medium sm:col-span-2">
          Requirements
          <textarea
            aria-invalid={Boolean(errors.requirements)}
            className="min-h-24 rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            placeholder={"React experience\nTypeScript\nClear communication"}
            {...form.register("requirements")}
          />
          {errors.requirements && (
            <span className="text-xs text-danger">
              {errors.requirements.message}
            </span>
          )}
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Annual salary (₹)
          <Input
            aria-invalid={Boolean(errors.salary)}
            inputMode="numeric"
            placeholder="e.g. 800000"
            {...form.register("salary")}
          />
          {errors.salary && (
            <span className="text-xs text-danger">{errors.salary.message}</span>
          )}
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Experience (years)
          <Input
            aria-invalid={Boolean(errors.experience)}
            inputMode="numeric"
            placeholder="e.g. 2"
            {...form.register("experience")}
          />
          {errors.experience && (
            <span className="text-xs text-danger">
              {errors.experience.message}
            </span>
          )}
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Location
          <Input
            aria-invalid={Boolean(errors.location)}
            placeholder="City or Remote"
            {...form.register("location")}
          />
          {errors.location && (
            <span className="text-xs text-danger">
              {errors.location.message}
            </span>
          )}
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Employment type
          <Input
            aria-invalid={Boolean(errors.jobType)}
            placeholder="Full-time, contract, etc."
            {...form.register("jobType")}
          />
          {errors.jobType && (
            <span className="text-xs text-danger">
              {errors.jobType.message}
            </span>
          )}
        </label>
        <label className="grid gap-2 text-sm font-medium sm:col-span-2">
          Position level
          <Input
            aria-invalid={Boolean(errors.position)}
            placeholder="Entry-level, mid-level, senior, etc."
            {...form.register("position")}
          />
          {errors.position && (
            <span className="text-xs text-danger">
              {errors.position.message}
            </span>
          )}
        </label>
        {Boolean(error) && (
          <p className="text-sm text-danger sm:col-span-2" role="alert">
            {getErrorMessage(
              error,
              "We couldn't post this job. Please try again.",
            )}
          </p>
        )}
        <Button
          className="min-h-11 rounded-xl sm:col-span-2 sm:w-fit"
          disabled={isSaving}
          type="submit"
        >
          {isSaving ? (
            <>
              <Spinner size="sm" />
              Posting job…
            </>
          ) : submitLabel}
        </Button>
        {onCancel && (
          <Button
            className="min-h-11 rounded-xl sm:col-span-2 sm:w-fit"
            disabled={isSaving}
            onClick={onCancel}
            type="button"
            variant="outline"
          >
            Cancel
          </Button>
        )}
      </form>
    </section>
  );
}

export default JobForm;
