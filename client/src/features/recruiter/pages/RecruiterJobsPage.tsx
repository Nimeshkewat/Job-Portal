import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import MyJobsPanel from "../components/MyJobsPanel";

function RecruiterJobsPage() {
  return (
    <div className="grid gap-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Your jobs</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Manage listings and review applicants for each role.
          </p>
        </div>
        <Button
          className="min-h-10 rounded-xl"
          nativeButton={false}
          render={<Link to="/recruiter/jobs/new" />}
        >
          <Plus aria-hidden="true" size={17} />
          Post a job
        </Button>
      </header>
      <MyJobsPanel />
    </div>
  );
}

export default RecruiterJobsPage;
