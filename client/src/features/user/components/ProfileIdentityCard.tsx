import {
  BadgeCheck,
  BriefcaseBusiness,
  Camera,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import type { ProfileResponse } from "@/features/user/types";

type ProfileIdentity = Pick<
  ProfileResponse["user"],
  "fullname" | "email" | "imageUrl" | "role" | "isVerified"
>;

interface ProfileIdentityCardProps {
  user: ProfileIdentity;
  isEditing: boolean;
  imagePreview?: string;
  isRemovingImage: boolean;
  onImageChange: (image?: File) => void;
  onRemoveImage: () => void;
}

function getInitials(fullname: string) {
  return fullname
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase();
}

function ProfileIdentityCard({
  user,
  isEditing,
  imagePreview,
  isRemovingImage,
  onImageChange,
  onRemoveImage,
}: ProfileIdentityCardProps) {
  return (
    <section className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
      <div className="h-28 bg-linear-to-br from-primary/20 via-primary/10 to-transparent" />
      <div className="-mt-12 px-6 pb-6">
        <div className="relative w-fit">
          <Avatar
            aria-label={`${user.fullname}'s profile picture`}
            className="size-24 border-4 border-card shadow-md"
          >
            <AvatarImage
              alt={user.fullname}
              src={imagePreview ?? user.imageUrl ?? undefined}
            />
            <AvatarFallback className="bg-primary-soft text-xl font-bold text-primary">
              {getInitials(user.fullname)}
            </AvatarFallback>
          </Avatar>
          {isEditing && (
            <div className="absolute -bottom-1 -right-1 flex items-center gap-1">
              {imagePreview ? (
                <Button
                  aria-label="Discard selected profile photo"
                  className="size-8 rounded-full border-2 border-card shadow-sm"
                  disabled={isRemovingImage}
                  onClick={() => onImageChange()}
                  size="icon"
                  type="button"
                  variant="outline"
                >
                  <X aria-hidden="true" size={15} />
                </Button>
              ) : (
                user.imageUrl && (
                  <Button
                    aria-label="Remove profile photo"
                    className="size-8 rounded-full border-2 border-card shadow-sm"
                    disabled={isRemovingImage}
                    onClick={onRemoveImage}
                    size="icon"
                    type="button"
                    variant="destructive"
                  >
                    {isRemovingImage ? (
                      <Spinner size="sm" />
                    ) : (
                      <Trash2 aria-hidden="true" size={15} />
                    )}
                  </Button>
                )
              )}
              <label
                className="grid size-8 cursor-pointer place-items-center rounded-full border-2 border-card bg-primary text-primary-foreground shadow-sm transition hover:brightness-95 focus-within:ring-2 focus-within:ring-ring"
                title="Choose a profile photo"
              >
                <Camera aria-hidden="true" size={15} />
                <input
                  accept="image/*"
                  aria-label="Choose a profile photo"
                  className="sr-only"
                  disabled={isRemovingImage}
                  onChange={(event) => {
                    onImageChange(event.target.files?.[0]);
                    event.target.value = "";
                  }}
                  type="file"
                />
              </label>
            </div>
          )}
        </div>
        <h2 className="mt-4 wrap-break-word text-xl font-bold">
          {user.fullname}
        </h2>
        <p className="mt-1 break-all text-sm text-muted-foreground">
          {user.email}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1.5 text-xs font-semibold capitalize text-primary">
            <BriefcaseBusiness aria-hidden="true" size={14} />
            {user.role}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground">
            {user.isVerified ? (
              <BadgeCheck aria-hidden="true" size={14} />
            ) : (
              <ShieldCheck aria-hidden="true" size={14} />
            )}
            {user.isVerified ? "Verified account" : "Account"}
          </span>
        </div>
      </div>
    </section>
  );
}

export default ProfileIdentityCard;
