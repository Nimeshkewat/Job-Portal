import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Spinner } from "@/components/ui/spinner";
import { fetchJobs } from "@/features/jobs/api";
import { JobCard } from "@/features/jobs/components/JobCard";
import { queryKeys } from "@/utils/queryKeys";

interface FeaturedJobsProps {
  search: string;
}

function FeaturedJobs({ search }: FeaturedJobsProps) {
  const { data, isLoading, isError } = useQuery({
    queryKey: queryKeys.jobs({ search, limit: 3 }),
    queryFn: () => fetchJobs({ search, limit: 3 }),
  });

  return (
    <section
      className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20"
      id="openings"
    >
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-[10px] font-bold tracking-[0.14em] text-primary">
            HAND-PICKED FOR YOU
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {search ? "Search results" : "The latest opportunities"}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Find a role that fits your life, not just your resume.
          </p>
        </div>
        <Link
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
          to={search ? `/jobs?search=${encodeURIComponent(search)}` : "/jobs"}
        >
          Explore all jobs <ArrowRight size={16} />
        </Link>
      </div>

      {isLoading && (
        <div
          aria-live="polite"
          className="flex items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-muted/40 p-8 text-center text-sm text-muted-foreground"
        >
          <Spinner label="Loading jobs" size="sm" />
          Finding the latest opportunities…
        </div>
      )}
      {isError && (
        <div
          className="rounded-2xl border border-danger/30 bg-danger-soft p-8 text-center text-sm text-danger"
          role="alert"
        >
          We couldn&apos;t load jobs right now. Please try again in a moment.
        </div>
      )}
      {!isLoading && !isError && data?.jobs.length === 0 && (
        <div className="rounded-2xl border border-dashed border-border bg-muted/40 p-8 text-center text-sm text-muted-foreground">
          No openings match this search yet. Try another title or browse a
          category above.
        </div>
      )}
      {!isLoading && !isError && Boolean(data?.jobs.length) && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data?.jobs.map((job) => (
            <JobCard job={job} key={job.id} />
          ))}
        </div>
      )}
      {data && data.pagination.total > 3 && (
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Showing the newest 3 of {data.pagination.total} opportunities.
        </p>
      )}
    </section>
  );
}

export default FeaturedJobs;
