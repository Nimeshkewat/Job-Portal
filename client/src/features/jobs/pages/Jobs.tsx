import type { SubmitEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { JobCard } from "@/features/jobs/components/JobCard";
import type { JobsQuery } from "@/features/jobs/types";
import { useFetchJobs } from "../hooks/useFetchJobs";

const PAGE_SIZE = 9;
function getPositiveInteger(value: string | null, fallback: number) {
  if (!value) return fallback;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : fallback;
}

function getNonnegativeInteger(value: string | null) {
  if (value === null || value.trim() === "") return undefined;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed >= 0 ? parsed : undefined;
}

function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = getPositiveInteger(searchParams.get("page"), 1);
  const salary = getNonnegativeInteger(searchParams.get("salary"));
  const experience = getNonnegativeInteger(searchParams.get("experience"));
  const search = searchParams.get("search")?.trim();
  const location = searchParams.get("location")?.trim();
  const jobType = searchParams.get("jobType")?.trim();
  const position = searchParams.get("position")?.trim();
  const query: JobsQuery = {
    page,
    limit: PAGE_SIZE,
    ...(search && { search }),
    ...(location && { location }),
    ...(jobType && { jobType }),
    ...(position && { position }),
    ...(salary !== undefined && { salary }),
    ...(experience !== undefined && { experience }),
  };

  const { data, isLoading, isError } = useFetchJobs(query);
  const applyFilters = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams();
    for (const [key, value] of new FormData(e.currentTarget)) {
      if (typeof value !== "string") continue;
      const normalized = value.trim();
      if (normalized) params.set(key, normalized);
    }
    setSearchParams(params);
  };

  const changePage = (nextPage: number) => {
    const params = new URLSearchParams(searchParams);
    if (nextPage === 1) params.delete("page");
    else params.set("page", String(nextPage));
    setSearchParams(params);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  const hasFilters = [
    "search",
    "location",
    "jobType",
    "position",
    "salary",
    "experience",
  ].some((key) => searchParams.has(key));
  const total = data?.pagination.total ?? 0;

  return (
    <main className="min-h-[calc(100vh-4.5rem)]">
      <section className="border-b border-border bg-linear-to-br from-background via-primary-soft/50 to-background px-5 py-12 dark:via-primary-soft/20 md:px-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold tracking-[0.14em] text-primary">
            CAREERLY OPPORTUNITIES
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Find your next role
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            Explore open positions and use the filters to find work that fits
            your goals.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8 md:px-8 md:py-10">
        <form
          className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-6"
          key={searchParams.toString()}
          onSubmit={applyFilters}
        >
          <div className="mb-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal aria-hidden="true" size={18} />
              <h2 className="font-semibold text-card-foreground">
                Search and filters
              </h2>
            </div>
            {hasFilters && (
              <Button
                className="h-auto px-2 py-1 text-xs text-muted-foreground"
                onClick={clearFilters}
                type="button"
                variant="ghost"
              >
                Clear filters
              </Button>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <label className="grid gap-2 text-sm font-medium text-card-foreground sm:col-span-2 lg:col-span-1">
              Job title or keywords
              <span className="relative">
                <Search
                  aria-hidden="true"
                  className="absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
                  size={17}
                />
                <Input
                  className="h-11 rounded-xl pl-10"
                  defaultValue={searchParams.get("search") ?? ""}
                  name="search"
                  placeholder="e.g. Frontend Developer"
                />
              </span>
            </label>
            <label className="grid gap-2 text-sm font-medium text-card-foreground">
              Location
              <Input
                className="h-11 rounded-xl"
                defaultValue={searchParams.get("location") ?? ""}
                name="location"
                placeholder="City or remote"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-card-foreground">
              Employment type
              <Input
                className="h-11 rounded-xl"
                defaultValue={searchParams.get("jobType") ?? ""}
                name="jobType"
                placeholder="e.g. Full-time"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-card-foreground">
              Position
              <Input
                className="h-11 rounded-xl"
                defaultValue={searchParams.get("position") ?? ""}
                name="position"
                placeholder="e.g. Senior"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-card-foreground">
              Minimum annual salary (₹)
              <Input
                className="h-11 rounded-xl"
                min="0"
                defaultValue={searchParams.get("salary") ?? ""}
                name="salary"
                placeholder="Any salary"
                step="1"
                type="number"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-card-foreground">
              Experience (years)
              <Input
                className="h-11 rounded-xl"
                min="0"
                defaultValue={searchParams.get("experience") ?? ""}
                name="experience"
                placeholder="Any experience"
                step="1"
                type="number"
              />
            </label>
          </div>
          <Button
            className="mt-5 min-h-11 w-full rounded-xl sm:w-auto sm:px-7"
            type="submit"
          >
            <Search aria-hidden="true" size={17} />
            Search jobs
          </Button>
        </form>

        <div className="mt-9 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              All jobs
            </h2>
            <p
              aria-live="polite"
              className="mt-1 text-sm text-muted-foreground"
            >
              {isLoading
                ? "Finding opportunities…"
                : `${total} ${total === 1 ? "job" : "jobs"} found`}
            </p>
          </div>
          <Link
            className="text-sm font-medium text-primary hover:underline"
            to="/"
          >
            Back to home
          </Link>
        </div>

        {isLoading && (
          <div
            aria-live="polite"
            className="mt-5 flex min-h-48 items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-muted/40 p-8 text-sm text-muted-foreground"
            role="status"
          >
            <Spinner label="Loading jobs" size="sm" />
            Loading open positions…
          </div>
        )}

        {isError && (
          <div
            className="mt-5 rounded-2xl border border-danger/30 bg-danger-soft p-8 text-center text-sm text-danger"
            role="alert"
          >
            We couldn&apos;t load jobs right now. Please try again in a moment.
          </div>
        )}

        {!isLoading && !isError && total === 0 && (
          <div className="mt-5 rounded-2xl border border-dashed border-border bg-muted/40 px-6 py-14 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary-soft text-primary">
              <BriefcaseBusiness aria-hidden="true" size={25} />
            </span>
            <h3 className="mt-5 text-lg font-semibold text-foreground">
              {hasFilters ? "No matching jobs found" : "No jobs posted yet"}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              {hasFilters
                ? "Try changing or clearing your filters to see more opportunities."
                : "There are no open positions right now. Check back soon for new opportunities."}
            </p>
            {hasFilters && (
              <Button
                className="mt-5 rounded-xl"
                onClick={clearFilters}
                type="button"
                variant="outline"
              >
                Clear filters
              </Button>
            )}
          </div>
        )}

        {!isLoading && !isError && Boolean(data?.jobs.length) && (
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {data?.jobs.map((job) => (
              <JobCard job={job} key={job.id} />
            ))}
          </div>
        )}

        {data && data.pagination.totalPages > 1 && (
          <nav
            aria-label="Job results pages"
            className="mt-8 flex items-center justify-center gap-3"
          >
            <Button
              aria-label="Previous page"
              className="rounded-xl"
              disabled={!data.pagination.hasPreviousPage}
              onClick={() => changePage(page - 1)}
              type="button"
              variant="outline"
            >
              <ArrowLeft aria-hidden="true" size={16} />
              Previous
            </Button>
            <span className="text-sm text-muted-foreground">
              Page {data.pagination.page} of {data.pagination.totalPages}
            </span>
            <Button
              aria-label="Next page"
              className="rounded-xl"
              disabled={!data.pagination.hasNextPage}
              onClick={() => changePage(page + 1)}
              type="button"
              variant="outline"
            >
              Next
              <ArrowRight aria-hidden="true" size={16} />
            </Button>
          </nav>
        )}
      </section>
    </main>
  );
}

export default Jobs;
