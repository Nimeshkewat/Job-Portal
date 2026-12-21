import { BriefcaseBusiness, MapPin } from "lucide-react";
import type { AdminJobListItem } from "../types/jobs";
import AdminJobActions from "./AdminJobActions";

function AdminJobCard({
  job,
  actionsPending,
  pendingJobId,
  onView,
  onDelete,
}: {
  job: AdminJobListItem;
  actionsPending: boolean;
  pendingJobId: string | undefined;
  onView: () => void;
  onDelete: () => void;
}) {
  return (
    <li className="min-w-0 rounded-2xl border border-border bg-background p-4">
      <div className="flex min-w-0 items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
          <BriefcaseBusiness aria-hidden="true" size={20} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold">{job.title}</h3>
          <p className="mt-1 truncate text-sm text-muted-foreground">
            {job.company.name}
          </p>
          <p className="mt-1 inline-flex max-w-full items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin aria-hidden="true" className="shrink-0" size={13} />
            <span className="truncate">{job.location}</span>
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-border pt-3 text-xs text-muted-foreground">
        <span className="capitalize">{job.jobType}</span>
        <span>
          {job._count.applications}{" "}
          {job._count.applications === 1 ? "application" : "applications"}
        </span>
        <time dateTime={job.createdAt}>
          Posted {new Date(job.createdAt).toLocaleDateString("en-GB")}
        </time>
      </div>
      <div className="mt-4">
        <AdminJobActions
          compact
          disabled={actionsPending}
          isDeleting={pendingJobId === job.id}
          onDelete={onDelete}
          onView={onView}
          title={job.title}
        />
      </div>
    </li>
  );
}

export default AdminJobCard;
