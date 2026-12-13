import CompanyApplicationsPanel from "../components/CompanyApplicationsPanel";

function RecruiterApplicationsPage() {
  return (
    <div className="grid gap-6">
      <header>
        <h2 className="text-2xl font-bold tracking-tight">Applications</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Review and respond to candidates across all of your jobs.
        </p>
      </header>
      <CompanyApplicationsPanel />
    </div>
  );
}

export default RecruiterApplicationsPage;
