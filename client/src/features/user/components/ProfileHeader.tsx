import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

function ProfileHeader() {
  return (
    <>
      <Link
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-primary"
        to="/"
      >
        <ArrowLeft aria-hidden="true" size={16} />
        Back to home
      </Link>

      <div className="mb-6">
        <p className="text-xs font-bold tracking-[0.18em] text-primary">
          YOUR ACCOUNT
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Profile
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          Keep your details up to date so your profile is ready for what’s next.
        </p>
      </div>
    </>
  );
}

export default ProfileHeader;
