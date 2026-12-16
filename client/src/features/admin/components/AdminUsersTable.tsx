import { ShieldCheck, ShieldX } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { AdminUser } from "../types/users";
import { getAdminUserStatus } from "../utils";
import AdminUserActions from "./AdminUserActions";

function AdminUsersTable({
  users,
  actionsPending,
  onView,
  onToggle,
}: {
  users: AdminUser[];
  actionsPending: boolean;
  onView: (userId: string) => void;
  onToggle: (userId: string, isBlocked: boolean) => void;
}) {
  return (
    <div className="mt-5 hidden overflow-x-auto rounded-2xl border border-border lg:block">
      <table className="w-full min-w-[780px] text-left text-sm">
        <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
          <tr>
            <th className="px-4 py-3 font-semibold" scope="col">
              User
            </th>
            <th className="px-4 py-3 font-semibold" scope="col">
              Role
            </th>
            <th className="px-4 py-3 font-semibold" scope="col">
              Status
            </th>
            <th className="px-4 py-3 font-semibold" scope="col">
              Joined
            </th>
            <th className="px-4 py-3 text-right font-semibold" scope="col">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {users.map((user) => {
            const status = getAdminUserStatus(user);
            return (
              <tr className="bg-card" key={user.id}>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-10">
                      <AvatarImage alt="" src={user.imageUrl ?? undefined} />
                      <AvatarFallback>
                        {user.fullname.slice(0, 1).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{user.fullname}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 capitalize">{user.role}</td>
                <td className="px-4 py-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${status.className}`}
                    >
                      {status.label}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-xs ${
                        user.isVerified
                          ? "text-success"
                          : "text-muted-foreground"
                      }`}
                      title={
                        user.isVerified
                          ? "Email verified"
                          : "Email not verified"
                      }
                    >
                      {user.isVerified ? (
                        <ShieldCheck aria-hidden="true" size={14} />
                      ) : (
                        <ShieldX aria-hidden="true" size={14} />
                      )}
                      {user.isVerified ? "Verified" : "Unverified"}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-4 text-muted-foreground">
                  {new Date(user.createdAt).toLocaleDateString("en-GB")}
                </td>
                <td className="px-4 py-4">
                  <AdminUserActions
                    disabled={actionsPending}
                    onToggle={() => onToggle(user.id, user.isBlocked)}
                    onView={() => onView(user.id)}
                    user={user}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default AdminUsersTable;
