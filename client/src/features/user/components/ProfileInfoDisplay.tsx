import {
  BriefcaseBusiness,
  Check,
  CircleUserRound,
  FileText,
  Mail,
  Phone,
} from "lucide-react";
import type { ProfileResponse } from "@/features/user/types";

type ProfileInfo = Pick<
  ProfileResponse["user"],
  "fullname" | "email" | "phoneNumber" | "role" | "bio" | "skills"
>;

function ProfileInfoDisplay({ user }: { user: ProfileInfo }) {
  const visibleSkills = [...new Set(user.skills.filter(Boolean))];

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div className="flex min-w-0 items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground">
          <CircleUserRound aria-hidden="true" size={18} />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted-foreground">Full name</p>
          <p className="mt-1 wrap-break-word text-sm font-semibold">
            {user.fullname}
          </p>
        </div>
      </div>
      <div className="flex min-w-0 items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground">
          <Mail aria-hidden="true" size={18} />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted-foreground">
            Email address
          </p>
          <p className="mt-1 break-all text-sm font-semibold">{user.email}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Email address cannot be changed here.
          </p>
        </div>
      </div>
      <div className="flex min-w-0 items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground">
          <Phone aria-hidden="true" size={18} />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted-foreground">
            Phone number
          </p>
          <p className="mt-1 wrap-break-word text-sm font-semibold">
            {user.phoneNumber || "Not provided"}
          </p>
        </div>
      </div>
      <div className="flex min-w-0 items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground">
          <BriefcaseBusiness aria-hidden="true" size={18} />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted-foreground">
            Account type
          </p>
          <p className="mt-1 text-sm font-semibold capitalize">{user.role}</p>
        </div>
      </div>
      <div className="sm:col-span-2">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground">
            <FileText aria-hidden="true" size={18} />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">
              About you
            </p>
            <p className="mt-1 whitespace-pre-wrap text-sm leading-6">
              {user.bio || (
                <span className="text-muted-foreground">
                  Add a short introduction to your profile.
                </span>
              )}
            </p>
          </div>
        </div>
      </div>
      <div className="sm:col-span-2">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground">
            <Check aria-hidden="true" size={18} />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">Skills</p>
            {visibleSkills.length > 0 ? (
              <ul className="mt-2 flex flex-wrap gap-2">
                {visibleSkills.map((skill) => (
                  <li
                    className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium"
                    key={skill}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-sm text-muted-foreground">
                Add your skills to help your profile stand out.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileInfoDisplay;
