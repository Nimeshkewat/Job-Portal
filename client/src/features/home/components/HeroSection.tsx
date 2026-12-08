import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Check,
  Search,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface HeroSectionProps {
  initialSearch: string;
  onSearch: (value: string) => void;
}

const popularSearches = ["Product Designer", "Frontend Developer", "Remote"];
function HeroSection({ initialSearch, onSearch }: HeroSectionProps) {
  const [searchValue, setSearchValue] = useState(initialSearch);

  return (
    <section className="relative isolate overflow-hidden bg-linear-to-br from-background via-primary-soft/50 to-background px-5 py-14 dark:via-primary-soft/20 md:px-8 md:py-20">
      <div className="absolute -right-24 top-1/4 -z-10 size-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -left-32 bottom-0 -z-10 size-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.05fr_.95fr]">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/80 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-primary shadow-sm">
            Your next chapter starts here
          </div>
          <h1 className="mt-6 text-5xl leading-[1.03] font-bold tracking-[-0.06em] text-foreground sm:text-6xl lg:text-7xl">
            Find work that
            <br /> <span className="text-primary">moves you forward.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground">
            Great opportunities don&apos;t wait. Discover roles where your
            talent can make a real difference.
          </p>
          <form
            className="mt-7 flex h-16 w-full max-w-xl items-center gap-3 rounded-2xl border border-border bg-card p-2 shadow-xl shadow-foreground/5"
            onSubmit={(event) => {
              event.preventDefault();
              onSearch(searchValue);
            }}
          >
            <Search
              aria-hidden="true"
              className="ml-2 shrink-0 text-muted-foreground"
              size={20}
            />
            <Input
              aria-label="Search jobs"
              className="h-full min-w-0 flex-1 border-0 bg-transparent px-0 py-0 text-sm text-foreground shadow-none outline-none placeholder:text-muted-foreground focus-visible:border-transparent focus-visible:ring-0 dark:bg-transparent"
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="Job title, skill, or company"
              type="search"
              value={searchValue}
            />
            <Button
              className="h-full shrink-0 rounded-xl px-4 font-semibold transition hover:brightness-95 sm:px-5"
              size="lg"
              type="submit"
            >
              Search jobs <ArrowRight size={17} />
            </Button>
          </form>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="mr-1">Popular:</span>
            {popularSearches.map((item) => (
              <Button
                className="h-auto rounded-full px-2.5 py-1.5 text-xs font-normal text-muted-foreground transition hover:bg-primary-soft hover:text-primary"
                key={item}
                onClick={() => onSearch(item)}
                variant="ghost"
                type="button"
              >
                {item}
              </Button>
            ))}
          </div>
        </div>
        <div
          aria-hidden="true"
          className="relative mx-auto grid min-h-82.5 w-full max-w-lg place-items-center sm:min-h-97.5"
        >
          <div className="absolute size-72 rounded-full bg-linear-to-br from-primary/20 via-teal-200/50 to-emerald-100/70 dark:from-primary/30 dark:via-teal-900/20 dark:to-emerald-900/20" />
          <div className="relative w-[min(410px,84%)] rotate-1 rounded-2xl border border-white/60 bg-card/90 shadow-2xl shadow-foreground/10 backdrop-blur-xl">
            <div className="flex h-10 items-center gap-1.5 border-b border-border px-4">
              <span className="size-2 rounded-full bg-rose-300" />
              <span className="size-2 rounded-full bg-amber-300" />
              <span className="size-2 rounded-full bg-emerald-300" />
            </div>
            <div className="p-5 sm:p-6">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-2 text-[10px] font-semibold text-primary">
                A better fit is out there
              </div>
              <div className="mt-4 h-2.5 w-3/5 rounded-full bg-muted" />
              <div className="mt-2 h-2.5 w-2/5 rounded-full bg-muted" />
              <div className="mt-5 flex items-center gap-3 rounded-xl border border-border bg-card p-3">
                <div className="grid size-9 place-items-center rounded-xl bg-primary-soft text-primary">
                  <BriefcaseBusiness size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <b className="block text-xs text-card-foreground">
                    Product Designer
                  </b>
                  <span className="mt-1 block text-[10px] text-muted-foreground">
                    Northstar Studio · Remote
                  </span>
                </div>
                <ArrowUpRight className="text-muted-foreground" size={18} />
              </div>
              <div className="mt-2.5 flex items-center gap-3 rounded-xl border border-border bg-muted/50 p-3 opacity-80">
                <div className="grid size-9 place-items-center rounded-xl bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300">
                  <Building2 size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <b className="block text-xs text-card-foreground">
                    Creative Developer
                  </b>
                  <span className="mt-1 block text-[10px] text-muted-foreground">
                    Studio Form · New York
                  </span>
                </div>
                <ArrowUpRight className="text-muted-foreground" size={18} />
              </div>
            </div>
          </div>
          <div className="absolute right-0 top-5 flex items-center gap-2.5 rounded-xl border border-border bg-card p-3 shadow-xl shadow-foreground/10 sm:-right-2">
            <span className="grid size-8 place-items-center rounded-lg bg-success-soft text-success">
              <Check size={16} />
            </span>
            <span>
              <b className="block text-[11px] text-card-foreground">
                It&apos;s a match!
              </b>
              <small className="mt-0.5 block text-[9px] text-muted-foreground">
                Your profile caught their eye
              </small>
            </span>
          </div>
          <div className="absolute bottom-4 left-0 flex items-center gap-2.5 rounded-xl border border-border bg-card px-3.5 py-3 text-[10px] font-semibold text-primary shadow-xl shadow-foreground/10 sm:-left-3">
            <UsersRound size={17} />
            <span>2,400+ found their next role</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
