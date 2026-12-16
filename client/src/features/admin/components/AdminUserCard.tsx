import { ShieldCheck, ShieldX } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { AdminUser } from "../types/users";
import { getAdminUserStatus } from "../utils";
import AdminUserActions from "./AdminUserActions";

function AdminUserCard({
  user,
  actionsPending,
  onView,
  onToggle,
}: {
  user: AdminUser;
  actionsPending: boolean;
  onView: () => void;
  onToggle: () => void;
}) {
  const status = getAdminUserStatus(user);

  return (
    <li className="min-w-0 rounded-2xl border border-border bg-background p-4">
      <div className="flex min-w-0 items-start gap-3">
        <Avatar className="size-10">
          <AvatarImage alt="" src={user.imageUrl ?? undefined} />
          <AvatarFallback>
            {user.fullname.slice(0, 1).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{user.fullname}</p>
          <p className="mt-0.5 break-all text-xs text-muted-foreground">
            {user.email}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${status.className}`}
            >
              {status.label}
            </span>
            <span
              className={`inline-flex items-center gap-1 text-xs ${
                user.isVerified ? "text-success" : "text-muted-foreground"
              }`}
            >
              {user.isVerified ? (
                <ShieldCheck aria-hidden="true" size={14} />
              ) : (
                <ShieldX aria-hidden="true" size={14} />
              )}
              {user.isVerified ? "Verified" : "Unverified"}
            </span>
          </div>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3 border-t border-border pt-3 text-xs">
        <div className="min-w-0">
          <dt className="text-muted-foreground">Role</dt>
          <dd className="mt-1 truncate font-medium capitalize">{user.role}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-muted-foreground">Joined</dt>
          <dd className="mt-1 font-medium">
            {new Date(user.createdAt).toLocaleDateString("en-GB")}
          </dd>
        </div>
      </dl>

      <div className="mt-4">
        <AdminUserActions
          compact
          disabled={actionsPending}
          onToggle={onToggle}
          onView={onView}
          user={user}
        />
      </div>
    </li>
  );
}

export default AdminUserCard;
