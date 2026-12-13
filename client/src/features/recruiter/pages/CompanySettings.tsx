import { useState } from "react";
import { AlertTriangle, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import CompanyForm from "../components/CompanyForm";
import {
  useCompany,
  useCreateCompany,
  useDeleteCompany,
  useUpdateCompany,
} from "../hooks/useCompany";
import type { CompanyFormValues } from "../schemas";

function CompanySettings() {
  const companyQuery = useCompany();
  const createCompany = useCreateCompany();
  const updateCompany = useUpdateCompany();
  const deleteCompany = useDeleteCompany();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const company = companyQuery.data;

  const saveCompany = (values: CompanyFormValues, logo?: File) => {
    updateCompany.mutate({ ...values, logo });
  };

  const removeCompany = () => {
    deleteCompany.mutate(undefined, {
      onSuccess: () => setConfirmDelete(false),
    });
  };

  if (companyQuery.isPending) {
    return (
      <div
        className="flex min-h-40 items-center justify-center gap-3 rounded-2xl border border-border bg-card text-sm text-muted-foreground"
        role="status"
      >
        <Spinner label="Loading company settings" size="md" />
        Loading company settings…
      </div>
    );
  }

  if (companyQuery.isError) {
    return (
      <section
        className="rounded-2xl border border-danger/30 bg-danger-soft p-6 text-sm text-danger"
        role="alert"
      >
        <p>
          {getErrorMessage(
            companyQuery.error,
            "We couldn't load your company settings.",
          )}
        </p>
        <Button
          className="mt-4 rounded-xl"
          onClick={() => void companyQuery.refetch()}
          type="button"
          variant="outline"
        >
          Try again
        </Button>
      </section>
    );
  }

  return (
    <div className="grid gap-6">
      {!company && (
        <>
          {deleteCompany.isSuccess && (
            <p
              className="rounded-xl border border-success/30 bg-success-soft p-4 text-sm text-success"
              role="status"
            >
              {deleteCompany.data.message || "Company deleted."} You can create
              a new company profile below.
            </p>
          )}
          <CompanyForm
            error={createCompany.error}
            isSaving={createCompany.isPending}
            onSubmit={(values) =>
              createCompany.mutate({
                name: values.name,
                location: values.location,
              })
            }
          />
        </>
      )}

      {company && (
        <>
          <CompanyForm
            key={company.updatedAt}
            company={company}
            error={updateCompany.error}
            isSaving={updateCompany.isPending}
            onSubmit={saveCompany}
          />

          <section className="rounded-2xl border border-danger/30 bg-card p-5 sm:p-7">
            <div className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-danger-soft text-danger">
                <AlertTriangle aria-hidden="true" size={20} />
              </span>
              <div>
                <h2 className="font-bold text-danger">Danger zone</h2>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Deleting this company permanently deletes its job listings
                  and all applications to those jobs.
                </p>
              </div>
            </div>

            {deleteCompany.isError && (
              <p className="mt-4 text-sm text-danger" role="alert">
                {getErrorMessage(
                  deleteCompany.error,
                  "We couldn't delete your company. Please try again.",
                )}
              </p>
            )}

            {confirmDelete ? (
              <div className="mt-5 rounded-xl border border-danger/30 bg-danger-soft p-4">
                <p className="text-sm font-medium text-danger">
                  This cannot be undone. Delete {company.name} and its jobs and
                  applications?
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button
                    className="rounded-xl"
                    disabled={deleteCompany.isPending}
                    onClick={removeCompany}
                    type="button"
                    variant="destructive"
                  >
                    {deleteCompany.isPending ? (
                      <>
                        <Spinner size="sm" />
                        Deleting…
                      </>
                    ) : (
                      "Confirm company deletion"
                    )}
                  </Button>
                  <Button
                    className="rounded-xl"
                    disabled={deleteCompany.isPending}
                    onClick={() => setConfirmDelete(false)}
                    type="button"
                    variant="outline"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <Button
                className="mt-5 rounded-xl"
                onClick={() => {
                  deleteCompany.reset();
                  setConfirmDelete(true);
                }}
                type="button"
                variant="destructive"
              >
                <Trash2 aria-hidden="true" size={16} />
                Delete company
              </Button>
            )}
          </section>
        </>
      )}
    </div>
  );
}

export default CompanySettings;
