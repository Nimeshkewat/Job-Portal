import { MapPin } from "lucide-react";
import type { AdminCompanyListItem } from "../types/companies";
import { getAdminCompanyStatus } from "../utils";
import AdminCompanyActions from "./AdminCompanyActions";

function AdminCompaniesTable({
  companies,
  actionsPending,
  pendingCompanyId,
  pendingAction,
  onView,
  onApprove,
  onReject,
}: {
  companies: AdminCompanyListItem[];
  actionsPending: boolean;
  pendingCompanyId: string | undefined;
  pendingAction: "approve" | "reject" | undefined;
  onView: (companyId: string) => void;
  onApprove: (companyId: string) => void;
  onReject: (companyId: string) => void;
}) {
  return (
    <div className="mt-5 hidden overflow-x-auto rounded-2xl border border-border lg:block">
      <table className="w-full min-w-[900px] text-left text-sm">
        <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
          <tr>
            <th className="px-4 py-3 font-semibold" scope="col">
              Company
            </th>
            <th className="px-4 py-3 font-semibold" scope="col">
              Owner
            </th>
            <th className="px-4 py-3 font-semibold" scope="col">
              Status
            </th>
            <th className="px-4 py-3 font-semibold" scope="col">
              Jobs
            </th>
            <th className="px-4 py-3 font-semibold" scope="col">
              Created
            </th>
            <th className="px-4 py-3 text-right font-semibold" scope="col">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {companies.map((company) => {
            const status = getAdminCompanyStatus(company.approvalStatus);
            const rowPending = actionsPending && pendingCompanyId === company.id;
            return (
              <tr className="bg-card" key={company.id}>
                <td className="px-4 py-4">
                  <div className="flex min-w-0 items-center gap-3">
                    {company.logoUrl ? (
                      <img
                        alt=""
                        className="size-10 shrink-0 rounded-xl border border-border object-cover"
                        src={company.logoUrl}
                      />
                    ) : (
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-soft font-bold text-primary">
                        {company.name.slice(0, 1).toUpperCase()}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{company.name}</p>
                      <p className="mt-1 inline-flex max-w-full items-center gap-1 text-xs text-muted-foreground">
                        <MapPin aria-hidden="true" size={13} />
                        <span className="truncate">{company.location}</span>
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <p className="font-medium">{company.user.fullname}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {company.user.email}
                  </p>
                </td>
                <td className="px-4 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${status.className}`}
                  >
                    {status.label}
                  </span>
                </td>
                <td className="px-4 py-4">{company._count.jobs}</td>
                <td className="px-4 py-4 text-muted-foreground">
                  {new Date(company.createdAt).toLocaleDateString("en-GB")}
                </td>
                <td className="px-4 py-4">
                  <AdminCompanyActions
                    company={company}
                    disabled={actionsPending}
                    onApprove={() => onApprove(company.id)}
                    onReject={() => onReject(company.id)}
                    onView={() => onView(company.id)}
                    pendingAction={rowPending ? pendingAction ?? null : null}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default AdminCompaniesTable;
