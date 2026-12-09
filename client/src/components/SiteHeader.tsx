import { BriefcaseBusiness, Menu } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { useAuth } from "@/context/AuthProvider";
import { useLogout } from "@/features/auth/hooks/useLogout";
import { useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/utils/queryKeys";
import { Spinner } from "./ui/spinner";
import { useProfile } from "@/features/user/hooks/useProfile";
import { UserAvatar, UserMenu } from "@/features/user/components/UserMenu";

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const { isAuthenticated } = useAuth();
  const { data: profileData } = useProfile();
  const { mutate, isPending } = useLogout();
  const queryClient = useQueryClient();
  const user = profileData?.success ? profileData.user : undefined;

  const handleLogout = () => {
    mutate(undefined, {
      onSuccess: async () => {
        await queryClient.invalidateQueries({ queryKey: queryKeys.profile });
      },
    });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 md:px-8">
        <Link
          aria-label="Careerly home"
          className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight"
          onClick={closeMenu}
          to="/"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <BriefcaseBusiness size={19} strokeWidth={2.5} />
          </span>
          <span>
            career<span className="text-primary">ly</span>
          </span>
        </Link>
        <Sheet onOpenChange={setMenuOpen} open={menuOpen}>
          <SheetTrigger
            render={
              <Button
                aria-label="Open navigation"
                className="size-10 rounded-xl md:hidden"
                size="icon"
                type="button"
                variant="outline"
              />
            }
          >
            <Menu aria-hidden="true" size={20} />
          </SheetTrigger>
          <SheetContent
            className="w-[min(85vw,22rem)] border-border bg-background px-0 text-foreground md:hidden"
            side="right"
          >
            <SheetHeader>
              <SheetTitle>Explore Careerly</SheetTitle>
              <SheetDescription>Choose where you want to go.</SheetDescription>
            </SheetHeader>
            <nav aria-label="Mobile navigation" className="grid gap-1 px-4">
              <NavLink
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-sm transition hover:bg-muted hover:text-primary ${isActive ? "bg-muted text-primary" : "text-muted-foreground"}`
                }
                onClick={closeMenu}
                to="/"
              >
                Home
              </NavLink>
              <NavLink
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-sm transition hover:bg-muted hover:text-primary ${isActive ? "bg-muted text-primary" : "text-muted-foreground"}`
                }
                onClick={closeMenu}
                to="/profile"
              >
                profile
              </NavLink>
              <a
                className="rounded-lg px-3 py-3 text-sm text-muted-foreground transition hover:bg-muted hover:text-primary"
                href="/#openings"
                onClick={closeMenu}
              >
                Find a job
              </a>
              <NavLink
                className="rounded-lg px-3 py-3 text-sm text-muted-foreground transition hover:bg-muted hover:text-primary"
                onClick={closeMenu}
                to="/register"
              >
                For employers
              </NavLink>
            </nav>
            <div className="mt-auto grid gap-3 p-4">
              <div className="flex items-center justify-between rounded-xl border border-border bg-card px-3 py-2">
                <span className="text-sm text-muted-foreground">
                  Appearance
                </span>
                <ThemeToggle />
              </div>
              {isAuthenticated && user ? (
                <div className="flex items-center justify-between rounded-xl border border-border bg-card px-3 py-2">
                  <Link
                    className="flex min-w-0 items-center gap-3"
                    onClick={closeMenu}
                    to="/profile"
                  >
                    <UserAvatar user={user} />
                    <span className="truncate text-sm font-medium">
                      {user.fullname}
                    </span>
                  </Link>
                  <Button
                    onClick={handleLogout}
                    disabled={isPending}
                    className="rounded-xl"
                    size="sm"
                  >
                    {isPending ? <Spinner size="sm" /> : "Logout"}
                  </Button>
                </div>
              ) : (
                <>
                  {" "}
                  <NavLink
                    className="rounded-xl border border-border px-4 py-2.5 text-center text-sm font-medium text-foreground transition hover:bg-muted"
                    onClick={closeMenu}
                    to="/login"
                  >
                    Log in
                  </NavLink>
                  <NavLink
                    className="rounded-xl bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground shadow-sm transition hover:brightness-95"
                    onClick={closeMenu}
                    to="/register"
                  >
                    Get started
                  </NavLink>
                </>
              )}
            </div>
          </SheetContent>
        </Sheet>
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          <NavLink
            className={({ isActive }) =>
              `rounded-lg px-2 py-2 text-sm transition hover:text-primary ${isActive ? "text-primary" : "text-muted-foreground"}`
            }
            onClick={closeMenu}
            to="/"
          >
            Home
          </NavLink>
          <a
            className="rounded-lg px-2 py-2 text-sm text-muted-foreground transition hover:text-primary"
            href="/#openings"
            onClick={closeMenu}
          >
            Find a job
          </a>
          <NavLink
            className="rounded-lg px-2 py-2 text-sm text-muted-foreground transition hover:text-primary"
            onClick={closeMenu}
            to="/register"
          >
            For employers
          </NavLink>
          <div className="flex items-center gap-2 md:ml-2">
            <ThemeToggle />
            {isAuthenticated && user ? (
              <UserMenu
                isPending={isPending}
                onLogout={handleLogout}
                user={user}
              />
            ) : (
              <>
                <NavLink
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-foreground transition hover:bg-muted"
                  onClick={closeMenu}
                  to="/login"
                >
                  Log in
                </NavLink>
                <NavLink
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:brightness-95"
                  onClick={closeMenu}
                  to="/register"
                >
                  Get started
                </NavLink>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default SiteHeader;
