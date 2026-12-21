import { Eye, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

function AdminJobActions({
  title,
  disabled,
  isDeleting,
  compact = false,
  onView,
  onDelete,
}: {
  title: string;
  disabled: boolean;
  isDeleting: boolean;
  compact?: boolean;
  onView: () => void;
  onDelete: () => void;
}) {
  const actionClass = compact
    ? "min-h-10 min-w-0 flex-1 rounded-xl px-2 text-xs sm:text-sm"
    : "rounded-xl";

  return (
    <div className={`flex flex-wrap gap-2 ${compact ? "w-full" : "justify-end"}`}>
      <Button
        aria-label={`View ${title} details`}
        className={actionClass}
        disabled={disabled}
        onClick={onView}
        type="button"
        variant="outline"
      >
        <Eye aria-hidden="true" size={15} />
        Details
      </Button>
      <Button
        className={actionClass}
        disabled={disabled}
        onClick={onDelete}
        type="button"
        variant="destructive"
      >
        {isDeleting ? (
          <>
            <Spinner size="sm" />
            Deleting…
          </>
        ) : (
          <>
            <Trash2 aria-hidden="true" size={15} />
            Delete
          </>
        )}
      </Button>
    </div>
  );
}

export default AdminJobActions;
