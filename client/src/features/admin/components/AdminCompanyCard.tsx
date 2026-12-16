import { BriefcaseBusiness, Mail, MapPin } from "lucide-react";
import type { AdminCompanyListItem } from "../types/companies";
import { getAdminCompanyStatus } from "../utils";
import AdminCompanyActions from "./AdminCompanyActions";

function AdminCompanyCard({
  company,
  actionsPending,
  pendingAction,
  onView,
  onApprove,
  onReject,
}: {
  company: AdminCompanyListItem;
  actionsPending: boolean;
  pendingAction: "approve" | "reject" | null;
  onView: () => void;
  onApprove: () => void;
  onReject: () => void;
}) {
  const status = getAdminCompanyStatus(company.approvalStatus);

  return (
    <li className="min-w-0 rounded-2xl border border-border bg-background p-4">
      <div className="flex min-w-0 items-start gap-3">
        {company.logoUrl ? (
          <img
            alt=""
            className="size-12 shrink-0 rounded-xl border border-border object-cover"
            src={company.logoUrl}
          />
        ) : (
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary-soft text-lg font-bold text-primary">
            {company.name.slice(0, 1).toUpperCase()}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="min-w-0 flex-1 truncate font-semibold">
              {company.name}
            </h3>
            <span
              className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${status.className}`}
            >
              {status.label}
            </span>
          </div>
          <p className="mt-1 inline-flex max-w-full items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin aria-hidden="true" className="shrink-0" size={14} />
            <span className="truncate">{company.location}</span>
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
        <p className="inline-flex min-w-0 items-center gap-1.5">
          <Mail aria-hidden="true" className="shrink-0" size={14} />
          <span className="truncate">
            {company.user.fullname} · {company.user.email}
          </span>
        </p>
        <p className="inline-flex items-center gap-1.5">
          <BriefcaseBusiness aria-hidden="true" size={14} />
          {company._count.jobs}{" "}
          {company._count.jobs === 1 ? "job listing" : "job listings"}
          <span aria-hidden="true">·</span>
          Joined {new Date(company.createdAt).toLocaleDateString("en-GB")}
        </p>
      </div>

      <div className="mt-4">
        <AdminCompanyActions
          compact
          company={company}
          disabled={actionsPending}
          onApprove={onApprove}
          onReject={onReject}
          onView={onView}
          pendingAction={pendingAction}
        />
      </div>
    </li>
  );
}

export default AdminCompanyCard;
