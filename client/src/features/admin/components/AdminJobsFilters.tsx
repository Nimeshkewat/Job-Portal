import { Search } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function AdminJobsFilters({
  initialSearch,
  onSearch,
}: {
  initialSearch: string;
  onSearch: (value: string) => void;
}) {
  const [searchValue, setSearchValue] = useState(initialSearch);

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(searchValue.trim());
  };

  return (
    <form className="flex min-w-0 gap-2" onSubmit={submitSearch}>
      <label className="relative min-w-0 flex-1">
        <Search
          aria-hidden="true"
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          size={17}
        />
        <Input
          aria-label="Search jobs by title, location, or company"
          className="h-10 rounded-xl pl-10"
          maxLength={100}
          onChange={(event) => setSearchValue(event.target.value)}
          placeholder="Search title, location, or company"
          value={searchValue}
        />
      </label>
      <Button className="h-10 rounded-xl px-4" type="submit">
        Search
      </Button>
    </form>
  );
}

export default AdminJobsFilters;
