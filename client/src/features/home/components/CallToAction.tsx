import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function CallToAction() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 md:px-8 md:pb-20">
      <div className="relative flex flex-col gap-6 overflow-hidden rounded-3xl bg-linear-to-br from-teal-950 to-emerald-900 px-6 py-9 text-white sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <div className="relative z-10">
          <span className="text-[10px] font-bold tracking-[0.14em] text-teal-100">
            YOUR NEXT MOVE
          </span>
          <h2 className="mt-2 max-w-xl text-2xl font-bold tracking-tight sm:text-3xl">
            A good career starts with one click.
          </h2>
          <p className="mt-2 text-sm text-teal-50/80">
            Create your free profile and let the right opportunities find you.
          </p>
        </div>
        <Link
          className="relative z-10 inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-teal-950 transition hover:bg-teal-50"
          to="/register"
        >
          Build your profile <ArrowRight size={17} />
        </Link>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -top-20 rotate-[-15deg] text-[16rem] leading-none text-white/5"
        >
          ✳
        </div>
      </div>
    </section>
  );
}

export default CallToAction;
