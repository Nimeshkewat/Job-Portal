import { BriefcaseBusiness, ExternalLink, MapPin } from "lucide-react";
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
import type { AdminCompany } from "../types/companies";
import { getAdminCompanyStatus } from "../utils";

function AdminCompanyDetailsSheet({
  open,
  onOpenChange,
  company,
  isPending,
  isError,
  error,
  onRetry,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  company: AdminCompany | undefined;
  isPending: boolean;
  isError: boolean;
  error: unknown;
  onRetry: () => void;
}) {
  const status = company ? getAdminCompanyStatus(company.approvalStatus) : null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        <SheetHeader className="border-b border-border pr-12">
          <SheetTitle>Company details</SheetTitle>
          <SheetDescription>
            Review the company profile, owner, and recent job listings.
          </SheetDescription>
        </SheetHeader>

        {isPending && (
          <div
            className="flex min-h-40 items-center justify-center gap-3 text-sm text-muted-foreground"
            role="status"
          >
            <Spinner label="Loading company details" size="sm" />
            Loading company details…
          </div>
        )}

        {isError && (
          <div className="mx-4 rounded-xl border border-danger/30 bg-danger-soft p-4 text-sm text-danger">
            <p role="alert">
              {getErrorMessage(
                error,
                "We couldn't load this company's details.",
              )}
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

        {company && status && (
          <div className="grid gap-5 px-4 pb-5">
            <div className="flex items-start gap-3">
              {company.logoUrl ? (
                <img
                  alt=""
                  className="size-14 shrink-0 rounded-xl border border-border object-cover"
                  src={company.logoUrl}
                />
              ) : (
                <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-primary-soft text-xl font-bold text-primary">
                  {company.name.slice(0, 1).toUpperCase()}
                </span>
              )}
              <div className="min-w-0">
                <h3 className="wrap-break-word font-semibold">
                  {company.name}
                </h3>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin aria-hidden="true" size={14} />
                  {company.location}
                </p>
                <span
                  className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${status.className}`}
                >
                  {status.label}
                </span>
              </div>
            </div>

            <dl className="grid gap-3 rounded-2xl border border-border bg-muted/30 p-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Owner</dt>
                <dd className="text-right font-medium">
                  {company.user.fullname}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Owner email</dt>
                <dd className="break-all text-right font-medium">
                  {company.user.email}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Owner account</dt>
                <dd className="font-medium">
                  {company.user.isBlocked ? "Blocked" : "Active"}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Jobs</dt>
                <dd className="font-medium">{company.jobs.length}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Created</dt>
                <dd className="font-medium">
                  {new Date(company.createdAt).toLocaleDateString("en-GB")}
                </dd>
              </div>
              {company.reviewedAt && (
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Reviewed</dt>
                  <dd className="font-medium">
                    {new Date(company.reviewedAt).toLocaleDateString("en-GB")}
                  </dd>
                </div>
              )}
            </dl>

            {company.website && (
              <a
                className="inline-flex w-fit items-center gap-2 text-sm font-medium text-primary hover:underline"
                href={company.website}
                rel="noreferrer"
                target="_blank"
              >
                Visit company website
                <ExternalLink aria-hidden="true" size={14} />
              </a>
            )}

            {company.description && (
              <div>
                <h4 className="text-sm font-semibold">About</h4>
                <p className="mt-2 whitespace-pre-line text-sm leading-6 text-muted-foreground">
                  {company.description}
                </p>
              </div>
            )}

            <div>
              <h4 className="font-semibold">Recent jobs</h4>
              {company.jobs.length === 0 ? (
                <p className="mt-2 text-sm text-muted-foreground">
                  This company has not posted any jobs.
                </p>
              ) : (
                <ul className="mt-3 grid gap-2">
                  {company.jobs.map((job) => (
                    <li
                      className="rounded-xl border border-border p-3"
                      key={job.id}
                    >
                      <p className="font-medium">{job.title}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {job.location} · {job.jobType}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <BriefcaseBusiness aria-hidden="true" size={13} />
                        {job._count.applications}{" "}
                        {job._count.applications === 1
                          ? "application"
                          : "applications"}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

export default AdminCompanyDetailsSheet;
