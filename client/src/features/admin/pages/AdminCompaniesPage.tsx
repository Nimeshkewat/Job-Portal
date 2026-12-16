import { Building2 } from "lucide-react";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import AdminCompaniesFilters, {
  type AdminCompanyStatusFilter,
} from "../components/AdminCompaniesFilters";
import AdminCompaniesPagination from "../components/AdminCompaniesPagination";
import AdminCompanyCard from "../components/AdminCompanyCard";
import AdminCompanyDetailsSheet from "../components/AdminCompanyDetailsSheet";
import AdminCompaniesTable from "../components/AdminCompaniesTable";
import { useAdminCompanies, useAdminCompanyDetails } from "../hooks/useAdminCompanies";
import { useManageAdminCompany } from "../hooks/useManageAdminCompany";
import type { AdminCompaniesFilters as AdminCompaniesFilterParams } from "../types/companies";

const PAGE_SIZE = 10;

function getPage(value: string | null) {
  const page = Number(value);
  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

function getStatus(value: string | null): AdminCompanyStatusFilter {
  if (value === "pending" || value === "approved" || value === "rejected") {
    return value;
  }
  return "all";
}

function AdminCompaniesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = getPage(searchParams.get("page"));
  const search = searchParams.get("search")?.trim() ?? "";
  const status = getStatus(searchParams.get("status"));
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(
    null,
  );
  const manageCompany = useManageAdminCompany();

  const filters: AdminCompaniesFilterParams = {
    page,
    limit: PAGE_SIZE,
    ...(search && { search }),
    ...(status !== "all" && { approvalStatus: status }),
  };
  const companiesQuery = useAdminCompanies(filters);
  const companies = companiesQuery.data?.companies ?? [];
  const pagination = companiesQuery.data?.pagination;
  const companyDetailsQuery = useAdminCompanyDetails(selectedCompanyId);

  const updateParams = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(updates)) {
      if (value) params.set(key, value);
      else params.delete(key);
    }
    setSearchParams(params);
  };

  const changePage = (nextPage: number) => {
    updateParams({ page: nextPage === 1 ? null : String(nextPage) });
  };

  const manageApproval = (companyId: string, action: "approve" | "reject") => {
    manageCompany.mutate(
      { id: companyId, action },
      {
        onSuccess: (response) => toast.success(response.message),
        onError: (error) =>
          toast.error(
            getErrorMessage(
              error,
              `We couldn't ${action} this company. Please try again.`,
            ),
          ),
      },
    );
  };

  const pendingCompanyId = manageCompany.isPending
    ? manageCompany.variables?.id
    : undefined;
  const pendingAction = manageCompany.isPending
    ? (manageCompany.variables?.action ?? null)
    : null;

  return (
    <div className="grid gap-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Companies</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Review company profiles and manage their approval status.
          </p>
        </div>
        {pagination && (
          <p className="text-sm text-muted-foreground">
            {pagination.total.toLocaleString()}{" "}
            {pagination.total === 1 ? "company" : "companies"}
          </p>
        )}
      </header>

      <section className="min-w-0 rounded-3xl border border-border bg-card p-4 shadow-sm sm:p-6">
        <AdminCompaniesFilters
          initialSearch={search}
          key={search}
          onSearch={(value) =>
            updateParams({ search: value || null, page: null })
          }
          onStatusChange={(value) =>
            updateParams({
              status: value === "all" ? null : value,
              page: null,
            })
          }
          status={status}
        />

        {companiesQuery.isPending && (
          <div
            className="flex min-h-48 items-center justify-center gap-3 text-sm text-muted-foreground"
            role="status"
          >
            <Spinner label="Loading companies" size="md" />
            Loading companies…
          </div>
        )}

        {companiesQuery.isError && (
          <div className="mt-5 rounded-xl border border-danger/30 bg-danger-soft p-4 text-sm text-danger">
            <p role="alert">
              {getErrorMessage(
                companiesQuery.error,
                "We couldn't load companies.",
              )}
            </p>
            <Button
              className="mt-3 rounded-xl"
              onClick={() => void companiesQuery.refetch()}
              type="button"
              variant="outline"
            >
              Try again
            </Button>
          </div>
        )}

        {companiesQuery.isSuccess && companies.length === 0 && (
          <div className="mt-5 rounded-2xl border border-dashed border-border bg-muted/40 px-6 py-12 text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary">
              <Building2 aria-hidden="true" size={22} />
            </span>
            <h3 className="mt-4 font-semibold">No companies found</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Try changing your search or approval filter.
            </p>
          </div>
        )}

        {companiesQuery.isSuccess && companies.length > 0 && (
          <>
            <ul className="mt-5 grid gap-3 lg:hidden">
              {companies.map((company) => (
                <AdminCompanyCard
                  actionsPending={manageCompany.isPending}
                  company={company}
                  key={company.id}
                  onApprove={() => manageApproval(company.id, "approve")}
                  onReject={() => manageApproval(company.id, "reject")}
                  onView={() => setSelectedCompanyId(company.id)}
                  pendingAction={
                    pendingCompanyId === company.id ? pendingAction : null
                  }
                />
              ))}
            </ul>
            <AdminCompaniesTable
              actionsPending={manageCompany.isPending}
              companies={companies}
              onApprove={(companyId) =>
                manageApproval(companyId, "approve")
              }
              onReject={(companyId) => manageApproval(companyId, "reject")}
              onView={setSelectedCompanyId}
              pendingAction={pendingAction ?? undefined}
              pendingCompanyId={pendingCompanyId}
            />
          </>
        )}

        {pagination && (
          <AdminCompaniesPagination
            onPageChange={changePage}
            page={page}
            pagination={pagination}
          />
        )}
      </section>

      <AdminCompanyDetailsSheet
        company={companyDetailsQuery.data?.company}
        error={companyDetailsQuery.error}
        isError={companyDetailsQuery.isError}
        isPending={companyDetailsQuery.isPending}
        onOpenChange={(open) => {
          if (!open) setSelectedCompanyId(null);
        }}
        onRetry={() => void companyDetailsQuery.refetch()}
        open={Boolean(selectedCompanyId)}
      />
    </div>
  );
}

export default AdminCompaniesPage;
