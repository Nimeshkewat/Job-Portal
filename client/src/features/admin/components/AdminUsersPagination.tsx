import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { AdminPagination } from "../types";

function AdminUsersPagination({
  pagination,
  page,
  onPageChange,
}: {
  pagination: AdminPagination;
  page: number;
  onPageChange: (page: number) => void;
}) {
  if (pagination.totalPages <= 1) return null;

  return (
    <nav
      aria-label="User list pages"
      className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
    >
      <Button
        className="rounded-xl px-2.5 sm:px-3"
        disabled={!pagination.hasPreviousPage}
        onClick={() => onPageChange(page - 1)}
        type="button"
        variant="outline"
      >
        <ArrowLeft aria-hidden="true" size={16} />
        <span className="hidden sm:inline">Previous</span>
        <span className="sm:hidden">Prev</span>
      </Button>
      <span className="text-xs text-muted-foreground sm:text-sm">
        Page {pagination.page} of {pagination.totalPages}
      </span>
      <Button
        className="rounded-xl px-2.5 sm:px-3"
        disabled={!pagination.hasNextPage}
        onClick={() => onPageChange(page + 1)}
        type="button"
        variant="outline"
      >
        Next
        <ArrowRight aria-hidden="true" size={16} />
      </Button>
    </nav>
  );
}

export default AdminUsersPagination;
