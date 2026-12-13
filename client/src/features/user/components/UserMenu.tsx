import { Link, useNavigate } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
  user: Pick<User, "fullname" | "imageUrl" | "email" | "role">;
  isPending: boolean;
  onLogout: () => void;
}) {
  const navigate = useNavigate();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Open ${user.fullname}'s profile menu`}
        className="flex size-10 items-center justify-center rounded-full outline-none transition hover:ring-2 hover:ring-primary/30 focus-visible:ring-2 focus-visible:ring-ring"
      >
        <UserAvatar user={user} />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-64 rounded-xl p-2"
        sideOffset={8}
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex flex-col items-start gap-1 px-2 py-2">
            <span className="max-w-full truncate text-sm font-semibold text-foreground">
              {user.fullname}
            </span>
            <span className="max-w-full truncate text-xs font-normal text-muted-foreground">
              {user.email}
            </span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          render={
            <Link
              className="cursor-pointer hover:bg-primary/10 transition"
              to="/profile"
            />
          }
        >
          Profile
        </DropdownMenuItem>
        {user.role === "student" && (
          <DropdownMenuItem
            render={
              <Link
                className="cursor-pointer transition hover:bg-primary/10"
                to="/applications"
              />
            }
          >
            My applications
          </DropdownMenuItem>
        )}
        {user.role === "recruiter" && (
          <DropdownMenuItem
            render={
              <Link
                className="cursor-pointer hover:bg-primary/10 transition"
                to="/recruiter"
              />
            }
          >
            Recruiter workspace
          </DropdownMenuItem>
        )}
        <DropdownMenuItem
          disabled={isPending}
          onClick={() => {
            onLogout();
            navigate("/", { replace: true });
          }}
          className="cursor-pointer hover:bg-primary/10 transition mt-1"
        >
          {isPending ? (
            <>
              Logging out
              <Spinner className="ml-auto" size="sm" />
            </>
          ) : (
            "Logout"
          )}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
