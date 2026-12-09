import { Pencil } from "lucide-react";
import type { SubmitHandler, UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import ProfileInfoDisplay from "@/features/user/components/ProfileInfoDisplay";
import ProfileInfoForm from "@/features/user/components/ProfileInfoForm";
import type { ProfileFormValues } from "@/features/user/schemas";
import type { ProfileResponse } from "@/features/user/types";

type ProfileInfo = Pick<
  ProfileResponse["user"],
  "fullname" | "email" | "phoneNumber" | "role" | "bio" | "skills"
>;

interface ProfileInfoPanelProps {
  user: ProfileInfo;
  isEditing: boolean;
  form: UseFormReturn<ProfileFormValues>;
  onEdit: () => void;
  onSubmit: SubmitHandler<ProfileFormValues>;
  onCancel: () => void;
  isSaving: boolean;
  saveError: unknown;
  hasImage: boolean;
}

function ProfileInfoPanel({
  user,
  isEditing,
  form,
  onEdit,
  onSubmit,
  onCancel,
  isSaving,
  saveError,
  hasImage,
}: ProfileInfoPanelProps) {
  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-7">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold">Personal information</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {isEditing
              ? "Make changes to your profile details."
              : "Your profile details and contact information."}
          </p>
        </div>
        {!isEditing && (
          <Button
            className="shrink-0 rounded-xl"
            onClick={onEdit}
            type="button"
            variant="outline"
          >
            <Pencil aria-hidden="true" size={15} />
            <span className="hidden sm:inline">Edit profile</span>
            <span className="sm:hidden">Edit</span>
          </Button>
        )}
      </div>

      {isEditing ? (
        <ProfileInfoForm
          form={form}
          hasImage={hasImage}
          isSaving={isSaving}
          onCancel={onCancel}
          onSubmit={onSubmit}
          saveError={saveError}
        />
      ) : (
        <ProfileInfoDisplay user={user} />
      )}
    </section>
  );
}

export default ProfileInfoPanel;
