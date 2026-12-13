import { useState, type ChangeEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { FileText, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import { queryKeys } from "@/utils/queryKeys";
import type { User } from "@/types/user";
import { useDeleteResume } from "../hooks/useDeleteResume";
import { useUploadResume } from "../hooks/useUploadResume";

const MAX_RESUME_SIZE = 5 * 1024 * 1024;

function ResumePanel({
  user,
}: {
  user: Pick<User, "resumeUrl" | "resumeOriginalName">;
}) {
  const queryClient = useQueryClient();
  const uploadResume = useUploadResume();
  const deleteResume = useDeleteResume();
  const [fileError, setFileError] = useState<string>();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;

    setFileError(undefined);
    uploadResume.reset();
    deleteResume.reset();
    if (file.type !== "application/pdf") {
      setFileError("Choose a PDF file to upload your resume.");
      return;
    }
    if (file.size > MAX_RESUME_SIZE) {
      setFileError("Your resume must be 5 MB or smaller.");
      return;
    }

    uploadResume.mutate(file, {
      onSuccess: async () => {
        setConfirmDelete(false);
        await queryClient.invalidateQueries({ queryKey: queryKeys.profile });
      },
    });
  };

  const handleDelete = () => {
    uploadResume.reset();
    deleteResume.mutate(undefined, {
      onSuccess: async () => {
        setConfirmDelete(false);
        await queryClient.invalidateQueries({ queryKey: queryKeys.profile });
      },
    });
  };

  const isBusy = uploadResume.isPending || deleteResume.isPending;

  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-7">
      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
          <FileText aria-hidden="true" size={21} />
        </span>
        <div>
          <h2 className="text-lg font-bold">Resume</h2>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Upload a PDF resume for recruiters to review with your applications.
            Maximum file size: 5 MB.
          </p>
        </div>
      </div>

      {user.resumeUrl ? (
        <div className="mt-5 flex flex-col justify-between gap-4 rounded-2xl border border-border bg-background p-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">
              {user.resumeOriginalName || "Your current resume"}
            </p>
            <a
              className="mt-1 inline-block text-sm font-medium text-primary hover:underline"
              href={user.resumeUrl}
              rel="noreferrer"
              target="_blank"
            >
              View resume
            </a>
          </div>
          <Button
            className="rounded-xl text-danger"
            disabled={isBusy}
            onClick={() => setConfirmDelete(true)}
            type="button"
            variant="outline"
          >
            <Trash2 aria-hidden="true" size={15} />
            Remove
          </Button>
        </div>
      ) : (
        <p className="mt-5 rounded-xl bg-muted/60 p-4 text-sm text-muted-foreground">
          You haven&apos;t uploaded a resume yet. You can still apply for jobs
          without one.
        </p>
      )}

      {confirmDelete && user.resumeUrl && (
        <div className="mt-4 rounded-xl border border-danger/30 bg-danger-soft p-4">
          <p className="text-sm text-danger">
            Remove your current resume? You can upload it again later.
          </p>
          <div className="mt-3 flex gap-2">
            <Button
              className="rounded-xl"
              disabled={isBusy}
              onClick={handleDelete}
              type="button"
              variant="destructive"
            >
              {deleteResume.isPending ? (
                <>
                  <Spinner size="sm" />
                  Removing…
                </>
              ) : (
                "Confirm remove"
              )}
            </Button>
            <Button
              className="rounded-xl"
              disabled={isBusy}
              onClick={() => setConfirmDelete(false)}
              type="button"
              variant="outline"
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      <label className="mt-5 grid gap-2 text-sm font-medium text-foreground">
        {user.resumeUrl ? "Replace resume (PDF)" : "Upload resume (PDF)"}
        <Input
          accept="application/pdf,.pdf"
          className="h-auto min-h-11 rounded-xl py-2 file:mr-3 file:rounded-lg file:bg-primary-soft file:px-3 file:py-1 file:text-primary"
          disabled={isBusy}
          onChange={handleUpload}
          type="file"
        />
      </label>

      {fileError && (
        <p className="mt-3 text-sm text-danger" role="alert">
          {fileError}
        </p>
      )}
      {uploadResume.isError && (
        <p className="mt-3 text-sm text-danger" role="alert">
          {getErrorMessage(
            uploadResume.error,
            "We couldn't upload your resume. Please try again.",
          )}
        </p>
      )}
      {deleteResume.isError && (
        <p className="mt-3 text-sm text-danger" role="alert">
          {getErrorMessage(
            deleteResume.error,
            "We couldn't remove your resume. Please try again.",
          )}
        </p>
      )}
      {uploadResume.isPending && (
        <p
          className="mt-3 flex items-center gap-2 text-sm text-muted-foreground"
          role="status"
        >
          <Spinner size="sm" />
          Uploading your resume…
        </p>
      )}
      {uploadResume.isSuccess && (
        <p className="mt-3 text-sm text-success" role="status">
          {uploadResume.data.message || "Resume uploaded successfully."}
        </p>
      )}
      {deleteResume.isSuccess && (
        <p className="mt-3 text-sm text-success" role="status">
          {deleteResume.data.message || "Resume removed."}
        </p>
      )}
    </section>
  );
}

export default ResumePanel;
