import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import type { AdminUserDetails } from "../types";
import { getAdminUserStatus } from "../utils";

function AdminUserDetailsSheet({
  open,
  onOpenChange,
  user,
  isPending,
  isError,
  error,
  onRetry,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: AdminUserDetails | undefined;
  isPending: boolean;
  isError: boolean;
  error: unknown;
  onRetry: () => void;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-md">
        <SheetHeader className="border-b border-border pr-12">
          <SheetTitle>User details</SheetTitle>
          <SheetDescription>
            Account information and activity for this user.
          </SheetDescription>
        </SheetHeader>

        {isPending && (
          <div
            className="flex min-h-40 items-center justify-center gap-3 text-sm text-muted-foreground"
            role="status"
          >
            <Spinner label="Loading user details" size="sm" />
            Loading user details…
          </div>
        )}

        {isError && (
          <div className="mx-4 rounded-xl border border-danger/30 bg-danger-soft p-4 text-sm text-danger">
            <p role="alert">
              {getErrorMessage(
                error,
                "We couldn't load this user's details.",
              )}
            </p>
            <Button
              className="mt-3 rounded-xl"
              onClick={onRetry}
              type="button"
              variant="outline"
            >
              Try again
            </Button>
          </div>
        )}

        {user && (
          <div className="grid gap-5 px-4 pb-5">
            <div className="flex items-center gap-3">
              <Avatar className="size-12">
                <AvatarImage alt="" src={user.imageUrl ?? undefined} />
                <AvatarFallback>
                  {user.fullname.slice(0, 1).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <h3 className="truncate font-semibold">{user.fullname}</h3>
                <p className="truncate text-sm text-muted-foreground">
                  {user.email}
                </p>
              </div>
            </div>

            <dl className="grid gap-3 rounded-2xl border border-border bg-muted/30 p-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Role</dt>
                <dd className="font-medium capitalize">{user.role}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Account status</dt>
                <dd className="font-medium">{getAdminUserStatus(user).label}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Email</dt>
                <dd className="font-medium">
                  {user.isVerified ? "Verified" : "Unverified"}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Phone</dt>
                <dd className="text-right font-medium">
                  {user.phoneNumber || "Not provided"}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Joined</dt>
                <dd className="font-medium">
                  {new Date(user.createdAt).toLocaleDateString("en-GB")}
                </dd>
              </div>
              {user.role === "student" && (
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Applications</dt>
                  <dd className="font-medium">{user._count.applications}</dd>
                </div>
              )}
            </dl>

            {user.company && (
              <div className="rounded-2xl border border-border p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Company
                </p>
                <p className="mt-2 font-semibold">{user.company.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {user.company.location}
                </p>
                <p className="mt-2 text-xs capitalize text-muted-foreground">
                  {user.company.approvalStatus}
                </p>
              </div>
            )}

            {user.bio && (
              <div>
                <h4 className="text-sm font-semibold">Bio</h4>
                <p className="mt-2 whitespace-pre-line text-sm leading-6 text-muted-foreground">
                  {user.bio}
                </p>
              </div>
            )}

            {user.skills.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold">Skills</h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {user.skills.map((skill) => (
                    <span
                      className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground"
                      key={skill}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

export default AdminUserDetailsSheet;
