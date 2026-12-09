import { Save, X } from "lucide-react";
import type { SubmitHandler, UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import type { ProfileFormValues } from "@/features/user/schemas";

interface ProfileInfoFormProps {
  form: UseFormReturn<ProfileFormValues>;
  onSubmit: SubmitHandler<ProfileFormValues>;
  onCancel: () => void;
  isSaving: boolean;
  saveError: unknown;
  hasImage: boolean;
}

function ProfileInfoForm({
  form,
  onSubmit,
  onCancel,
  isSaving,
  saveError,
  hasImage,
}: ProfileInfoFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = form;

  return (
    <form className="grid gap-5" onSubmit={handleSubmit(onSubmit)}>
      <label className="grid gap-2 text-sm font-semibold">
        Full name
        <input
          autoComplete="name"
          className="h-11 rounded-xl border border-input bg-background px-3 text-sm font-normal outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10"
          placeholder="Your full name"
          {...register("fullname")}
        />
        {errors.fullname?.message && (
          <span className="text-xs font-medium text-danger">
            {errors.fullname.message}
          </span>
        )}
      </label>

      <label className="grid gap-2 text-sm font-semibold">
        Phone number
        <input
          autoComplete="tel"
          className="h-11 rounded-xl border border-input bg-background px-3 text-sm font-normal outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10"
          placeholder="9876543210"
          {...register("phoneNumber")}
        />
        {errors.phoneNumber?.message && (
          <span className="text-xs font-medium text-danger">
            {errors.phoneNumber.message}
          </span>
        )}
      </label>

      <label className="grid gap-2 text-sm font-semibold">
        About you
        <textarea
          className="min-h-28 resize-y rounded-xl border border-input bg-background px-3 py-2.5 text-sm font-normal leading-6 outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10"
          placeholder="Share a little about your experience and what you're looking for."
          {...register("bio")}
        />
      </label>

      <label className="grid gap-2 text-sm font-semibold">
        Skills
        <input
          className="h-11 rounded-xl border border-input bg-background px-3 text-sm font-normal outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10"
          placeholder="React, TypeScript, Product design"
          {...register("skills")}
        />
        <span className="text-xs font-normal text-muted-foreground">
          Separate each skill with a comma.
        </span>
      </label>

      {saveError !== undefined && saveError !== null && (
        <p
          className="rounded-xl border border-danger/30 bg-danger-soft px-3 py-2.5 text-xs leading-relaxed text-danger"
          role="alert"
        >
          {getErrorMessage(
            saveError,
            "Your profile couldn't be updated. Please try again.",
          )}
        </p>
      )}

      <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
        <Button
          className="rounded-xl"
          disabled={isSaving}
          onClick={onCancel}
          type="button"
          variant="outline"
        >
          <X aria-hidden="true" size={15} />
          Cancel
        </Button>
        <Button
          className="rounded-xl"
          disabled={isSaving || (!isDirty && !hasImage)}
          type="submit"
        >
          {isSaving ? (
            <>
              Saving…
              <Spinner size="sm" />
            </>
          ) : (
            <>
              <Save aria-hidden="true" size={15} />
              Save changes
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

export default ProfileInfoForm;
