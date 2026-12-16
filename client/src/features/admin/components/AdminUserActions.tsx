import { Ban, CheckCircle2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { AdminUser } from "../types/users";

function AdminUserActions({
  user,
  disabled,
  compact = false,
  onView,
  onToggle,
}: {
  user: AdminUser;
  disabled: boolean;
  compact?: boolean;
  onView: () => void;
  onToggle: () => void;
}) {
  const actionClass = compact
    ? "min-h-10 min-w-0 flex-1 rounded-xl px-2 text-xs sm:text-sm"
    : "rounded-xl";

  return (
    <div className={`flex gap-2 ${compact ? "w-full" : "justify-end"}`}>
      <Button
        aria-label={`View ${user.fullname} details`}
        className={actionClass}
        onClick={onView}
        type="button"
        variant="outline"
      >
        <Eye aria-hidden="true" size={15} />
        Details
      </Button>
      {user.role !== "admin" && (
        <Button
          className={actionClass}
          disabled={disabled}
          onClick={onToggle}
          type="button"
          variant={user.isBlocked ? "outline" : "destructive"}
        >
          {user.isBlocked ? (
            <>
              <CheckCircle2 aria-hidden="true" size={15} />
              Unblock
            </>
          ) : (
            <>
              <Ban aria-hidden="true" size={15} />
              Block
            </>
          )}
        </Button>
      )}
    </div>
  );
}

export default AdminUserActions;
