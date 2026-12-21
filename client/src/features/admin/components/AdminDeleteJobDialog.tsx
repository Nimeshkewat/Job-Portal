import { Dialog } from "@base-ui/react/dialog";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import type { AdminJobListItem } from "../types/jobs";

function AdminDeleteJobDialog({
  job,
  isPending,
  onClose,
  onConfirm,
}: {
  job: AdminJobListItem | null;
  isPending: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <Dialog.Root
      onOpenChange={(open) => {
        if (!open && !isPending) onClose();
      }}
      open={Boolean(job)}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-50 grid w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 gap-5 rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-xl outline-none">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-danger-soft text-danger">
              <AlertTriangle aria-hidden="true" size={20} />
            </span>
            <div className="min-w-0">
              <Dialog.Title className="font-semibold">
                Delete this job listing?
              </Dialog.Title>
              <Dialog.Description className="mt-2 text-sm leading-6 text-muted-foreground">
                {job ? (
                  <>
                    Permanently delete <strong>{job.title}</strong> from{" "}
                    <strong>{job.company.name}</strong>? This also deletes its
                    applications. This action cannot be undone.
                  </>
                ) : (
                  "This action cannot be undone."
                )}
              </Dialog.Description>
            </div>
          </div>

          <div className="flex flex-col-reverse justify-end gap-2 sm:flex-row">
            <Dialog.Close
              render={
                <Button
                  className="rounded-xl"
                  disabled={isPending}
                  type="button"
                  variant="outline"
                />
              }
            >
              Cancel
            </Dialog.Close>
            <Button
              className="rounded-xl"
              disabled={isPending || !job}
              onClick={onConfirm}
              type="button"
              variant="destructive"
            >
              {isPending ? (
                <>
                  <Spinner size="sm" />
                  Deleting…
                </>
              ) : (
                "Delete job"
              )}
            </Button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default AdminDeleteJobDialog;
