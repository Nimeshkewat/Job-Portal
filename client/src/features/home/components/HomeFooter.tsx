import { useAuth } from "@/context/AuthProvider";
import { ArrowRight, BriefcaseBusiness } from "lucide-react";
import { Link } from "react-router-dom";

function HomeFooter() {
  const { isAuthenticated } = useAuth();
  return (
    <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-border px-5 py-6 text-xs text-muted-foreground md:px-8">
      <Link
        aria-label="Careerly home"
        className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-foreground"
        to="/"
      >
        <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
          <BriefcaseBusiness size={17} />
        </span>
        <span>
          career<span className="text-primary">ly</span>
        </span>
      </Link>
      <span className="order-3 w-full md:order-0 md:w-auto">
        Good work should find good people. © {new Date().getFullYear()} Careerly
      </span>
      {!isAuthenticated && (
        <Link
          className="inline-flex items-center gap-1.5 font-medium text-foreground transition hover:text-primary"
          to="/login"
        >
          Sign in <ArrowRight size={14} />
        </Link>
      )}
    </footer>
  );
}

export default HomeFooter;
