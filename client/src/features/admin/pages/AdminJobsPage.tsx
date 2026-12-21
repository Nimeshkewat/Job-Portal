import { BriefcaseBusiness } from "lucide-react";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import AdminJobCard from "../components/AdminJobCard";
import AdminDeleteJobDialog from "../components/AdminDeleteJobDialog";
import AdminJobDetailsSheet from "../components/AdminJobDetailsSheet";
import AdminJobsFilters from "../components/AdminJobsFilters";
import AdminJobsPagination from "../components/AdminJobsPagination";
import AdminJobsTable from "../components/AdminJobsTable";
import {
  useAdminJobDetails,
  useAdminJobs,
  useDeleteAdminJob,
} from "../hooks/useAdminJobs";
import type { AdminJobListItem } from "../types/jobs";

const PAGE_SIZE = 10;

function getPage(value: string | null) {
  const page = Number(value);
  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

function AdminJobsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = getPage(searchParams.get("page"));
  const search = searchParams.get("search")?.trim() ?? "";
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [jobToDelete, setJobToDelete] = useState<AdminJobListItem | null>(null);
  const jobsQuery = useAdminJobs({
    page,
    limit: PAGE_SIZE,
    ...(search && { search }),
  });
  const jobs = jobsQuery.data?.jobs ?? [];
  const pagination = jobsQuery.data?.pagination;
  const jobDetailsQuery = useAdminJobDetails(selectedJobId);
  const deleteJob = useDeleteAdminJob();

  const updateParams = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(updates)) {
      if (value) params.set(key, value);
      else params.delete(key);
    }
    setSearchParams(params);
  };

  const deleteListing = (job: AdminJobListItem) => {
    setJobToDelete(job);
  };

  const confirmDelete = () => {
    if (!jobToDelete) return;

    deleteJob.mutate(jobToDelete.id, {
      onSuccess: (response) => {
        toast.success(response.message);
        if (selectedJobId === jobToDelete.id) setSelectedJobId(null);
        setJobToDelete(null);
        if (jobs.length === 1 && page > 1) changePage(page - 1);
      },
      onError: (error) =>
        toast.error(
          getErrorMessage(
            error,
            "We couldn't delete this job. Please try again.",
          ),
        ),
    });
  };

  const changePage = (nextPage: number) => {
    updateParams({ page: nextPage === 1 ? null : String(nextPage) });
  };

  const pendingJobId = deleteJob.isPending ? deleteJob.variables : undefined;

  return (
    <div className="grid gap-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Jobs</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Review job listings across the platform and remove inappropriate or
            outdated posts.
          </p>
        </div>
        {pagination && (
          <p className="text-sm text-muted-foreground">
            {pagination.total.toLocaleString()}{" "}
            {pagination.total === 1 ? "job listing" : "job listings"}
          </p>
        )}
      </header>

      <section className="min-w-0 rounded-3xl border border-border bg-card p-4 shadow-sm sm:p-6">
        <AdminJobsFilters
          initialSearch={search}
          key={search}
          onSearch={(value) =>
            updateParams({ search: value || null, page: null })
          }
        />

        {jobsQuery.isPending && (
          <div
            className="flex min-h-48 items-center justify-center gap-3 text-sm text-muted-foreground"
            role="status"
          >
            <Spinner label="Loading jobs" size="md" />
            Loading jobs…
          </div>
        )}

        {jobsQuery.isError && (
          <div className="mt-5 rounded-xl border border-danger/30 bg-danger-soft p-4 text-sm text-danger">
            <p role="alert">
              {getErrorMessage(jobsQuery.error, "We couldn't load jobs.")}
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

        {jobsQuery.isSuccess && jobs.length === 0 && (
          <div className="mt-5 rounded-2xl border border-dashed border-border bg-muted/40 px-6 py-12 text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary">
              <BriefcaseBusiness aria-hidden="true" size={22} />
            </span>
            <h3 className="mt-4 font-semibold">No jobs found</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Try changing your search.
            </p>
          </div>
        )}

        {jobsQuery.isSuccess && jobs.length > 0 && (
          <>
            <ul className="mt-5 grid gap-3 lg:hidden">
              {jobs.map((job) => (
                <AdminJobCard
                  actionsPending={deleteJob.isPending}
                  job={job}
                  key={job.id}
                  onDelete={() => deleteListing(job)}
                  onView={() => setSelectedJobId(job.id)}
                  pendingJobId={pendingJobId}
                />
              ))}
            </ul>
            <AdminJobsTable
              actionsPending={deleteJob.isPending}
              jobs={jobs}
              onDelete={deleteListing}
              onView={setSelectedJobId}
              pendingJobId={pendingJobId}
            />
          </>
        )}

        {pagination && (
          <AdminJobsPagination
            onPageChange={changePage}
            page={page}
            pagination={pagination}
          />
        )}
      </section>

      <AdminJobDetailsSheet
        error={jobDetailsQuery.error}
        isError={jobDetailsQuery.isError}
        isPending={jobDetailsQuery.isPending}
        job={jobDetailsQuery.data?.job}
        onOpenChange={(open) => {
          if (!open) setSelectedJobId(null);
        }}
        onRetry={() => jobDetailsQuery.refetch()}
        open={Boolean(selectedJobId)}
      />
      <AdminDeleteJobDialog
        isPending={deleteJob.isPending}
        job={jobToDelete}
        onClose={() => setJobToDelete(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}

export default AdminJobsPage;
