import { CheckCircle2, Eye, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import type {
  AdminCompanyListItem,
} from "../types/companies";

function AdminCompanyActions({
  company,
  disabled,
  pendingAction,
  compact = false,
  onView,
  onApprove,
  onReject,
}: {
  company: AdminCompanyListItem;
  disabled: boolean;
  pendingAction: "approve" | "reject" | null;
  compact?: boolean;
  onView: () => void;
  onApprove: () => void;
  onReject: () => void;
}) {
  const actionClass = compact
    ? "min-h-10 min-w-0 flex-1 rounded-xl px-2 text-xs sm:text-sm"
    : "rounded-xl";

  const canApprove: boolean = company.approvalStatus !== "approved";
  const canReject: boolean = company.approvalStatus !== "rejected";
  const isPending = (action: "approve" | "reject") =>
    disabled && pendingAction === action;

  return (
    <div className={`flex flex-wrap gap-2 ${compact ? "w-full" : "justify-end"}`}>
      <Button
        aria-label={`View ${company.name} details`}
        className={actionClass}
        disabled={disabled}
        onClick={onView}
        type="button"
        variant="outline"
      >
        <Eye aria-hidden="true" size={15} />
        Details
      </Button>
      {canApprove && (
        <Button
          className={actionClass}
          disabled={disabled}
          onClick={onApprove}
          type="button"
        >
          {isPending("approve") ? (
            <>
              <Spinner size="sm" />
              Approving…
            </>
          ) : (
            <>
              <CheckCircle2 aria-hidden="true" size={15} />
              Approve
            </>
          )}
        </Button>
      )}
      {canReject && (
        <Button
          className={actionClass}
          disabled={disabled}
          onClick={onReject}
          type="button"
          variant="destructive"
        >
          {isPending("reject") ? (
            <>
              <Spinner size="sm" />
              Rejecting…
            </>
          ) : (
            <>
              <XCircle aria-hidden="true" size={15} />
              Reject
            </>
          )}
        </Button>
      )}
    </div>
  );
}

export default AdminCompanyActions;
