import { ArrowUpRight, BriefcaseBusiness, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import type { Job } from "@/features/jobs/types";

interface JobCardProps {
  job: Job;
}

function formatSalary(salary: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(salary);
}

export function JobCard({ job }: JobCardProps) {
  return (
    <article className="min-w-0 rounded-2xl border border-border bg-card p-5 transition duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-foreground/5">
      <div className="mb-5 flex items-center justify-between">
        {job.company.logoUrl ? (
          <img
            alt=""
            className="size-11 rounded-xl object-cover"
            src={job.company.logoUrl}
          />
        ) : (
          <div
            aria-hidden="true"
            className="grid size-11 place-items-center rounded-xl bg-primary-soft text-lg font-bold text-primary"
          >
            {job.company.name.slice(0, 1).toUpperCase()}
          </div>
        )}
        <span className="rounded-full border border-border px-2.5 py-1.5 text-[10px] text-muted-foreground">
          {job.jobType}
        </span>
      </div>
      <h3 className="text-base font-semibold tracking-tight text-card-foreground">
        {job.title}
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">{job.company.name}</p>
      <div className="my-5 flex flex-wrap gap-4 text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <MapPin size={15} />
          {job.location}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <BriefcaseBusiness size={15} />
          {job.experience} yrs exp.
        </span>
      </div>
      <div className="flex items-center justify-between border-t border-border pt-3.5">
        <span>
          <b className="text-sm text-card-foreground">
            {formatSalary(job.salary)}
          </b>
          <small className="text-[10px] text-muted-foreground"> / year</small>
        </span>
        <Button
          aria-label={`View ${job.title}`}
          className="size-9 rounded-xl border-border bg-card p-0 text-primary transition hover:bg-primary-soft"
          nativeButton={false}
          render={<Link to={`/jobs/${job.id}`} />}
          size="icon"
          variant="outline"
        >
          <ArrowUpRight aria-hidden="true" size={18} />
        </Button>
      </div>
    </article>
  );
}
