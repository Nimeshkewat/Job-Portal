import { Users } from "lucide-react";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import type { Role } from "@/types/user";
import AdminUserCard from "../components/AdminUserCard";
import AdminUserDetailsSheet from "../components/AdminUserDetailsSheet";
import AdminUsersFilters, {
  type AdminUserStatusFilter,
} from "../components/AdminUsersFilters";
import AdminUsersPagination from "../components/AdminUsersPagination";
import AdminUsersTable from "../components/AdminUsersTable";
import { useAdminUserDetails, useAdminUsers } from "../hooks/useAdminUsers";
import { useManageAdminUser } from "../hooks/useManageAdminUser";

const PAGE_SIZE = 10;

function getPage(value: string | null) {
  const page = Number(value);
  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

function getRole(value: string | null): Role | undefined {
  if (value === "student" || value === "recruiter" || value === "admin") {
    return value;
  }
  return undefined;
}

function AdminUsersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = getPage(searchParams.get("page"));
  const search = searchParams.get("search")?.trim() ?? "";
  const role = getRole(searchParams.get("role"));
  const statusParam = searchParams.get("status");
  const selectedStatus: AdminUserStatusFilter =
    statusParam === "blocked" || statusParam === "deactivated"
      ? statusParam
      : "all";
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  const filters = {
    page,
    limit: PAGE_SIZE,
    ...(search && { search }),
    ...(role && { role }),
    ...(selectedStatus === "blocked" && { isBlocked: true }),
    ...(selectedStatus === "deactivated" && { isDeactivated: true }),
  };
  const usersQuery = useAdminUsers(filters);
  const users = usersQuery.data?.users ?? [];
  const pagination = usersQuery.data?.pagination;
  const userDetailsQuery = useAdminUserDetails(selectedUserId);
  const manageUser = useManageAdminUser();

  const updateParams = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(updates)) {
      if (value) params.set(key, value);
      else params.delete(key);
    }
    setSearchParams(params);
  };

  const changeFilter = (key: "role" | "status", value: string) => {
    updateParams({
      [key]: value === "all" ? null : value,
      page: null,
    });
  };

  const changePage = (nextPage: number) => {
    updateParams({ page: nextPage === 1 ? null : String(nextPage) });
  };

  const toggleBlock = (userId: string, isBlocked: boolean) => {
    manageUser.mutate(
      { id: userId, action: isBlocked ? "unblock" : "block" },
      {
        onSuccess: (response) => toast.success(response.message),
        onError: (error) =>
          toast.error(
            getErrorMessage(
              error,
              "We couldn't update this user. Please try again.",
            ),
          ),
      },
    );
  };

  return (
    <div className="grid gap-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Users</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Search accounts, review their status, and manage access.
          </p>
        </div>
        {pagination && (
          <p className="text-sm text-muted-foreground">
            {pagination.total.toLocaleString()}{" "}
            {pagination.total === 1 ? "user" : "users"}
          </p>
        )}
      </header>

      <section className="min-w-0 rounded-3xl border border-border bg-card p-4 shadow-sm sm:p-6">
        <AdminUsersFilters
          initialSearch={search}
          key={search}
          onRoleChange={(value) => changeFilter("role", value)}
          onSearch={(value) =>
            updateParams({ search: value || null, page: null })
          }
          onStatusChange={(value) => changeFilter("status", value)}
          role={role}
          status={selectedStatus}
        />

        {usersQuery.isPending && (
          <div
            className="flex min-h-48 items-center justify-center gap-3 text-sm text-muted-foreground"
            role="status"
          >
            <Spinner label="Loading users" size="md" />
            Loading users…
          </div>
        )}

        {usersQuery.isError && (
          <div className="mt-5 rounded-xl border border-danger/30 bg-danger-soft p-4 text-sm text-danger">
            <p role="alert">
              {getErrorMessage(usersQuery.error, "We couldn't load users.")}
            </p>
            <Button
              className="mt-3 rounded-xl"
              onClick={() => void usersQuery.refetch()}
              type="button"
              variant="outline"
            >
              Try again
            </Button>
          </div>
        )}

        {usersQuery.isSuccess && users.length === 0 && (
          <div className="mt-5 rounded-2xl border border-dashed border-border bg-muted/40 px-6 py-12 text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary">
              <Users aria-hidden="true" size={22} />
            </span>
            <h3 className="mt-4 font-semibold">No users found</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Try changing your search or filters.
            </p>
          </div>
        )}

        {usersQuery.isSuccess && users.length > 0 && (
          <>
            <ul className="mt-5 grid gap-3 lg:hidden">
              {users.map((user) => (
                <AdminUserCard
                  actionsPending={manageUser.isPending}
                  key={user.id}
                  onToggle={() => toggleBlock(user.id, user.isBlocked)}
                  onView={() => setSelectedUserId(user.id)}
                  user={user}
                />
              ))}
            </ul>
            <AdminUsersTable
              actionsPending={manageUser.isPending}
              onToggle={toggleBlock}
              onView={setSelectedUserId}
              users={users}
            />
          </>
        )}

        {pagination && (
          <AdminUsersPagination
            onPageChange={changePage}
            page={page}
            pagination={pagination}
          />
        )}
      </section>

      <AdminUserDetailsSheet
        error={userDetailsQuery.error}
        isError={userDetailsQuery.isError}
        isPending={userDetailsQuery.isPending}
        onOpenChange={(open) => {
          if (!open) setSelectedUserId(null);
        }}
        onRetry={() => void userDetailsQuery.refetch()}
        open={Boolean(selectedUserId)}
        user={userDetailsQuery.data?.user}
      />
    </div>
  );
}

export default AdminUsersPage;
