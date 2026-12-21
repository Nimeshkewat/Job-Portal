import { BriefcaseBusiness, MapPin } from "lucide-react";
import type { AdminJobListItem } from "../types/jobs";
import AdminJobActions from "./AdminJobActions";

function AdminJobsTable({
  jobs,
  actionsPending,
  pendingJobId,
  onView,
  onDelete,
}: {
  jobs: AdminJobListItem[];
  actionsPending: boolean;
  pendingJobId: string | undefined;
  onView: (jobId: string) => void;
  onDelete: (job: AdminJobListItem) => void;
}) {
  return (
    <div className="mt-5 hidden overflow-x-auto rounded-2xl border border-border lg:block">
      <table className="w-full min-w-[900px] text-left text-sm">
        <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
          <tr>
            <th className="px-4 py-3 font-semibold" scope="col">Job</th>
            <th className="px-4 py-3 font-semibold" scope="col">Company</th>
            <th className="px-4 py-3 font-semibold" scope="col">Job type</th>
            <th className="px-4 py-3 font-semibold" scope="col">Applications</th>
            <th className="px-4 py-3 font-semibold" scope="col">Posted</th>
            <th className="px-4 py-3 text-right font-semibold" scope="col">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {jobs.map((job) => (
            <tr className="bg-card" key={job.id}>
              <td className="px-4 py-4">
                <p className="font-semibold">{job.title}</p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin aria-hidden="true" size={13} />
                  {job.location}
                </p>
              </td>
              <td className="px-4 py-4">
                <p className="font-medium">{job.company.name}</p>
                <p className="mt-1 text-xs capitalize text-muted-foreground">
                  Company {job.company.approvalStatus}
                </p>
              </td>
              <td className="px-4 py-4 capitalize">{job.jobType}</td>
              <td className="px-4 py-4">
                <span className="inline-flex items-center gap-1.5">
                  <BriefcaseBusiness aria-hidden="true" size={14} />
                  {job._count.applications}
                </span>
              </td>
              <td className="px-4 py-4 text-muted-foreground">
                {new Date(job.createdAt).toLocaleDateString("en-GB")}
              </td>
              <td className="px-4 py-4">
                <AdminJobActions
                  disabled={actionsPending}
                  isDeleting={pendingJobId === job.id}
                  onDelete={() => onDelete(job)}
                  onView={() => onView(job.id)}
                  title={job.title}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminJobsTable;
