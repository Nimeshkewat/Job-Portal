import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { CircleUserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import ProfileHeader from "@/features/user/components/ProfileHeader";
import ProfileIdentityCard from "@/features/user/components/ProfileIdentityCard";
import ProfileInfoPanel from "@/features/user/components/ProfileInfoPanel";
import { useProfile } from "@/features/user/hooks/useProfile";
import { useUpdateProfile } from "@/features/user/hooks/useUpdateProfile";
import { profileSchema, type ProfileFormValues } from "@/features/user/schemas";
import type { ProfileResponse } from "@/features/user/types";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import { queryKeys } from "@/utils/queryKeys";

function getProfileFormValues(
  user: ProfileResponse["user"],
): ProfileFormValues {
  return {
    fullname: user.fullname,
    phoneNumber: user.phoneNumber,
    bio: user.bio ?? "",
    skills: user.skills.join(", "),
  };
}

function Profile() {
  const { data, isPending, isError, error, refetch } = useProfile();
  const queryClient = useQueryClient();
  const updateProfile = useUpdateProfile();
  const [isEditing, setIsEditing] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | undefined>();
  const [imagePreview, setImagePreview] = useState<string>();
  const user = data?.success ? data.user : undefined;

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullname: "",
      phoneNumber: "",
      bio: "",
      skills: "",
    },
  });
  const { reset } = form;

  useEffect(() => {
    if (user) reset(getProfileFormValues(user));
  }, [reset, user]);

  useEffect(() => {
    if (imagePreview) return () => URL.revokeObjectURL(imagePreview);
  }, [imagePreview]);

  const handleImageChange = (image?: File) => {
    setSelectedImage(image);
    setImagePreview(image ? URL.createObjectURL(image) : undefined);
  };

  const cancelEditing = () => {
    if (user) reset(getProfileFormValues(user));
    setSelectedImage(undefined);
    setImagePreview(undefined);
    setIsEditing(false);
    updateProfile.reset();
  };

  const submitProfile = (values: ProfileFormValues) => {
    updateProfile.mutate(
      {
        fullname: values.fullname,
        phoneNumber: values.phoneNumber,
        bio: values.bio,
        skills: [
          ...new Set(
            values.skills
              .split(",")
              .map((skill) => skill.trim())
              .filter(Boolean),
          ),
        ],
        ...(selectedImage ? { image: selectedImage } : {}),
      },
      {
        onSuccess: async (response) => {
          setSelectedImage(undefined);
          setImagePreview(undefined);
          setIsEditing(false);
          toast.success(response.message || "Profile Updated Successfully.");
          await queryClient.invalidateQueries({ queryKey: queryKeys.profile });
        },
      },
    );
  };

  if (isPending) {
    return (
      <main className="grid min-h-[calc(100vh-4.5rem)] place-items-center px-5">
        <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 text-sm text-muted-foreground shadow-sm">
          <Spinner label="Loading profile" size="md" />
          Loading your profile…
        </div>
      </main>
    );
  }

  if (isError || !user) {
    return (
      <main className="grid min-h-[calc(100vh-4.5rem)] place-items-center px-5 py-12">
        <section className="w-full max-w-md rounded-3xl border border-border bg-card p-8 text-center shadow-sm">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-danger-soft text-danger">
            <CircleUserRound aria-hidden="true" size={26} />
          </span>
          <h1 className="mt-5 text-xl font-bold">Profile unavailable</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {getErrorMessage(
              error,
              "We couldn't load your profile. Please try again.",
            )}
          </p>
          <Button
            className="mt-6 rounded-xl"
            onClick={() => void refetch()}
            type="button"
          >
            Try again
          </Button>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <ProfileHeader />
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)]">
        <ProfileIdentityCard
          imagePreview={imagePreview}
          isEditing={isEditing}
          onImageChange={handleImageChange}
          user={user}
        />
        <ProfileInfoPanel
          form={form}
          hasImage={Boolean(selectedImage)}
          isEditing={isEditing}
          isSaving={updateProfile.isPending}
          onCancel={cancelEditing}
          onEdit={() => {
            updateProfile.reset();
            setIsEditing(true);
          }}
          onSubmit={submitProfile}
          saveError={updateProfile.isError ? updateProfile.error : undefined}
          user={user}
        />
      </div>
    </main>
  );
}

export default Profile;
