import { Search } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { AdminCompanyApprovalStatus } from "../types/companies";

export type AdminCompanyStatusFilter = "all" | AdminCompanyApprovalStatus;

function AdminCompaniesFilters({
  initialSearch,
  status,
  onSearch,
  onStatusChange,
}: {
  initialSearch: string;
  status: AdminCompanyStatusFilter;
  onSearch: (value: string) => void;
  onStatusChange: (value: AdminCompanyStatusFilter) => void;
}) {
  const [searchValue, setSearchValue] = useState(initialSearch);

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(searchValue.trim());
  };

  const handleStatusChange = (value: string) => {
    if (
      value === "all" ||
      value === "pending" ||
      value === "approved" ||
      value === "rejected"
    ) {
      onStatusChange(value);
    }
  };

  return (
    <div className="flex flex-col gap-3 lg:flex-row">
      <form className="flex min-w-0 flex-1 gap-2" onSubmit={submitSearch}>
        <label className="relative min-w-0 flex-1">
          <Search
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={17}
          />
          <Input
            aria-label="Search companies by name, location, or owner"
            className="h-10 rounded-xl pl-10"
            maxLength={100}
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder="Search company or owner"
            value={searchValue}
          />
        </label>
        <Button className="h-10 rounded-xl px-4" type="submit">
          Search
        </Button>
      </form>

      <label className="grid gap-1.5 text-xs font-medium text-muted-foreground sm:w-56">
        Approval status
        <select
          aria-label="Filter companies by approval status"
          className="h-10 rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          onChange={(event) => handleStatusChange(event.target.value)}
          value={status}
        >
          <option value="all">All statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </label>
    </div>
  );
}

export default AdminCompaniesFilters;
