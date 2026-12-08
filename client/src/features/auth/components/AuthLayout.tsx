import { BriefcaseBusiness, CheckCircle2, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";

interface AuthLayoutProps {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  compact?: boolean;
}

function AuthLayout({
  eyebrow,
  title,
  description,
  children,
  compact = false,
}: AuthLayoutProps) {
  return (
    <main className="min-h-[calc(100vh-4.5rem)] bg-muted/50 px-4 py-6 md:px-8 md:py-9">
      <div
        className={`mx-auto grid w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-foreground/5 md:grid-cols-[0.92fr_1.08fr] ${compact ? "" : "md:min-h-164"}`}
      >
        <aside className="relative hidden min-h-164 flex-col justify-between overflow-hidden bg-linear-to-br from-teal-950 via-teal-900 to-emerald-900 px-8 py-10 text-white md:flex lg:px-10 lg:py-12">
          <div className="pointer-events-none absolute -right-36 top-36 size-104 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-24 top-48 size-84 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-36 -right-16 size-80 rounded-full bg-teal-300/20 blur-3xl" />
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-wide text-teal-100">
              A little closer to your next big thing
            </span>
            <h2 className="mt-11 text-4xl leading-tight font-bold tracking-tight lg:text-[2.7rem]">
              Make room
              <br />
              for <span className="text-teal-200">what&apos;s next.</span>
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-7 text-teal-50/80">
              Find work that feels right, with people who see what you bring to
              the table.
            </p>
            <div className="mt-10 flex items-center gap-3">
              <div aria-hidden="true" className="flex pl-1">
                <span className="-ml-1 grid size-8 place-items-center rounded-full border-2 border-teal-900 bg-teal-200 text-[10px] font-bold text-teal-950">
                  J
                </span>
                <span className="-ml-1 grid size-8 place-items-center rounded-full border-2 border-teal-900 bg-orange-200 text-[10px] font-bold text-teal-950">
                  M
                </span>
                <span className="-ml-1 grid size-8 place-items-center rounded-full border-2 border-teal-900 bg-emerald-200 text-[10px] font-bold text-teal-950">
                  A
                </span>
                <span className="-ml-1 grid size-8 place-items-center rounded-full border-2 border-teal-900 bg-teal-100 text-[10px] font-bold text-teal-950">
                  +
                </span>
              </div>
              <div className="grid gap-1">
                <b className="text-[11px]">Good things are happening</b>
                <small className="text-[10px] text-teal-100">
                  Join thousands making their next move
                </small>
              </div>
            </div>
            <div className="mt-12 flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-md">
              <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-teal-800">
                <BriefcaseBusiness size={19} />
              </div>
              <div className="grid flex-1 gap-1">
                <span className="text-[9px] text-teal-100">
                  New opportunity
                </span>
                <b className="text-xs">Product Designer</b>
                <small className="text-[9px] text-teal-100">
                  Remote · Full-time
                </small>
              </div>
              <CheckCircle2 size={20} className="text-emerald-200" />
            </div>
          </div>
          <span className="relative z-10 text-[10px] text-teal-100/80">
            Your next chapter is yours to write.
          </span>
        </aside>
        <section
          className={`flex flex-col justify-center px-6 ${compact ? "py-8 md:px-12 md:py-8" : "py-10 md:px-12 md:py-12"}`}
        >
          <div className="mx-auto w-full max-w-sm">
            <div className="mb-7">
              <span className="text-[10px] font-bold tracking-[0.14em] text-primary">
                {eyebrow}
              </span>
              <h1 className="mt-2 text-3xl leading-tight font-bold tracking-tight text-card-foreground">
                {title}
              </h1>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
            {children}
          </div>
          <p className="mt-6 flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground">
            <ShieldCheck className="text-primary" size={15} />
            Your information is private and secure.
          </p>
        </section>
      </div>
    </main>
  );
}

export default AuthLayout;
