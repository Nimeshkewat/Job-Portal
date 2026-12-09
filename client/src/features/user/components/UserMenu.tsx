import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Spinner } from "@/components/ui/spinner";
import type { User } from "@/types/user";

type UserAvatarProps = Pick<User, "fullname" | "imageUrl">;

export function UserAvatar({ user }: { user: UserAvatarProps }) {
  const initials = user.fullname
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <Avatar aria-hidden="true" size="lg">
      <AvatarImage alt={user.fullname} src={user.imageUrl || undefined} />
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  );
}

export function UserMenu({
  user,
  isPending,
  onLogout,
}: {
  user: Pick<User, "fullname" | "imageUrl" | "email">;
  isPending: boolean;
  onLogout: () => void;
}) {
  return (
    <details className="relative">
      <summary
        aria-label={`Open ${user.fullname}'s profile menu`}
        className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full outline-none transition hover:ring-2 hover:ring-primary/30 focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden"
      >
        <UserAvatar user={user} />
      </summary>
      <div className="absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border border-border bg-popover p-3 text-popover-foreground shadow-lg">
        <div className="border-b border-border px-2 pb-3">
          <Link
            className="text-sm font-semibold text-foreground hover:text-primary"
            to="/profile"
          >
            Profile
          </Link>
          <p className="mt-1 truncate text-sm">{user.fullname}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        </div>
        <Button
          className="mt-3 w-full rounded-lg"
          disabled={isPending}
          onClick={onLogout}
          type="button"
          variant="outline"
        >
          {isPending ? (
            <>
              Logging out
              <Spinner size="sm" />
            </>
          ) : (
            "Logout"
          )}
        </Button>
      </div>
    </details>
  );
}
