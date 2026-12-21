import { NavLink, Outlet } from "react-router-dom";

function AdminLayout() {
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `shrink-0 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
      isActive
        ? "bg-primary text-primary-foreground"
        : "text-muted-foreground hover:bg-muted hover:text-foreground"
    }`;

  return (
    <main className="min-h-[calc(100vh-4.5rem)] px-4 py-6 sm:px-6 sm:py-9">
      <div className="mx-auto max-w-6xl">
        <header>
          <p className="text-xs font-bold tracking-[0.14em] text-primary">
            ADMIN WORKSPACE
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            Platform management
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Review platform activity and manage users, companies, and job listings.
          </p>
        </header>

        <nav
          aria-label="Admin workspace"
          className="mt-6 flex gap-2 overflow-x-auto border-b border-border pb-4"
        >
          <NavLink className={navClass} end to="/admin">
            Overview
          </NavLink>
          <NavLink className={navClass} to="/admin/users">
            Users
          </NavLink>
          <NavLink className={navClass} to="/admin/companies">
            Companies
          </NavLink>
          <NavLink className={navClass} to="/admin/jobs">
            Jobs
          </NavLink>
        </nav>

        <section className="mt-6">
          <Outlet />
        </section>
      </div>
    </main>
  );
}

export default AdminLayout;
