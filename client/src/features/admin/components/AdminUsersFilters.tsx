import { Search } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Role } from "@/types/user";

export type AdminUserStatusFilter = "all" | "blocked" | "deactivated";

interface AdminUsersFiltersProps {
  initialSearch: string;
  role: Role | undefined;
  status: AdminUserStatusFilter;
  onSearch: (value: string) => void;
  onRoleChange: (value: string) => void;
  onStatusChange: (value: AdminUserStatusFilter) => void;
}

function AdminUsersFilters({
  initialSearch,
  role,
  status,
  onSearch,
  onRoleChange,
  onStatusChange,
}: AdminUsersFiltersProps) {
  const [searchValue, setSearchValue] = useState(initialSearch);

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(searchValue.trim());
  };

  return (
    <div className="flex flex-col gap-3 lg:flex-row">
      <form className="flex min-w-0 flex-1 gap-2" onSubmit={submitSearch}>
        <label className="relative min-w-0 flex-1">
          <Search
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground md:top-1/3"
            size={17}
          />
          <Input
            aria-label="Search users by name or email"
            className="h-10 rounded-xl pl-10"
            maxLength={100}
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder="Search name or email"
            value={searchValue}
          />
        </label>
        <Button className="h-10 rounded-xl px-4" type="submit">
          Search
        </Button>
      </form>

      <div className="grid gap-3 sm:grid-cols-2 lg:w-[21rem]">
        <label className="grid gap-1.5 text-xs font-medium text-muted-foreground">
          Role
          <select
            aria-label="Filter users by role"
            className="h-10 rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            onChange={(event) => onRoleChange(event.target.value)}
            value={role ?? "all"}
          >
            <option value="all">All roles</option>
            <option value="student">Candidate</option>
            <option value="recruiter">Recruiter</option>
            <option value="admin">Admin</option>
          </select>
        </label>
        <label className="grid gap-1.5 text-xs font-medium text-muted-foreground">
          Account status
          <select
            aria-label="Filter users by account status"
            className="h-10 rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            onChange={(event) =>
              onStatusChange(event.target.value as AdminUserStatusFilter)
            }
            value={status}
          >
            <option value="all">All statuses</option>
            <option value="blocked">Blocked</option>
            <option value="deactivated">Deactivated</option>
          </select>
        </label>
      </div>
    </div>
  );
}

export default AdminUsersFilters;
