import { BriefcaseBusiness, ExternalLink, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import type { AdminJob } from "../types/jobs";

const formatSalary = (salary: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(salary);

function AdminJobDetailsSheet({
  open,
  onOpenChange,
  job,
  isPending,
  isError,
  error,
  onRetry,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  job: AdminJob | undefined;
  isPending: boolean;
  isError: boolean;
  error: unknown;
  onRetry: () => void;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        <SheetHeader className="border-b border-border pr-12">
          <SheetTitle>Job details</SheetTitle>
          <SheetDescription>
            Review the listing, company, and application activity.
          </SheetDescription>
        </SheetHeader>

        {isPending && (
          <div
            className="flex min-h-40 items-center justify-center gap-3 text-sm text-muted-foreground"
            role="status"
          >
            <Spinner label="Loading job details" size="sm" />
            Loading job details…
          </div>
        )}

        {isError && (
          <div className="mx-4 rounded-xl border border-danger/30 bg-danger-soft p-4 text-sm text-danger">
            <p role="alert">
              {getErrorMessage(error, "We couldn't load this job's details.")}
            </p>
            <Button
              className="mt-3 rounded-xl"
              onClick={onRetry}
              type="button"
              variant="outline"
            >
              Try again
            </Button>
          </div>
        )}

        {job && (
          <div className="grid gap-5 px-4 pb-5">
            <div className="flex items-start gap-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                <BriefcaseBusiness aria-hidden="true" size={22} />
              </span>
              <div className="min-w-0">
                <h3 className="wrap-break-word font-semibold">{job.title}</h3>
                <p className="mt-1 font-medium">{job.company.name}</p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin aria-hidden="true" size={14} />
                  {job.location}
                </p>
              </div>
            </div>

            <dl className="grid gap-3 rounded-2xl border border-border bg-muted/30 p-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Job type</dt>
                <dd className="font-medium capitalize">{job.jobType}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Position</dt>
                <dd className="font-medium capitalize">{job.position}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Experience</dt>
                <dd className="font-medium">
                  {job.experience} {job.experience === 1 ? "year" : "years"}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Salary</dt>
                <dd className="font-medium">{formatSalary(job.salary)} / year</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Company status</dt>
                <dd className="font-medium capitalize">
                  {job.company.approvalStatus}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Applications</dt>
                <dd className="font-medium">{job._count.applications}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Posted</dt>
                <dd className="font-medium">
                  {new Date(job.createdAt).toLocaleDateString("en-GB")}
                </dd>
              </div>
            </dl>

            {job.company.approvalStatus === "approved" && (
              <Link
                className="inline-flex w-fit items-center gap-2 text-sm font-medium text-primary hover:underline"
                to={`/jobs/${job.id}`}
              >
                Open public job page
                <ExternalLink aria-hidden="true" size={14} />
              </Link>
            )}

            <section>
              <h4 className="text-sm font-semibold">Description</h4>
              <p className="mt-2 whitespace-pre-line text-sm leading-6 text-muted-foreground">
                {job.description}
              </p>
            </section>

            <section>
              <h4 className="text-sm font-semibold">Requirements</h4>
              {job.requirements.length === 0 ? (
                <p className="mt-2 text-sm text-muted-foreground">
                  No requirements listed.
                </p>
              ) : (
                <ul className="mt-2 grid gap-2">
                  {job.requirements.map((requirement, index) => (
                    <li
                      className="rounded-xl border border-border px-3 py-2 text-sm text-muted-foreground"
                      key={`${requirement}-${index}`}
                    >
                      {requirement}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

export default AdminJobDetailsSheet;
