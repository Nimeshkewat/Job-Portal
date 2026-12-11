import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { AlertTriangle, KeyRound, ShieldAlert } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import { useChangePassword } from "@/features/user/hooks/useChangePassword";
import { useDeactivateAccount } from "@/features/user/hooks/useDeactivateAccount";
import {
  changePasswordSchema,
  deactivateSchema,
  type ChangePasswordFormValues,
  type DeactivateAccountFormValues,
} from "@/features/user/schemas";
import { queryKeys } from "@/utils/queryKeys";

type ActiveAction = "change-password" | "deactivate" | null;

const passwordDefaults: ChangePasswordFormValues = {
  oldPassword: "",
  newPassword: "",
  confirmPassword: "",
};

const deactivationDefaults: DeactivateAccountFormValues = {
  password: "",
};

function AccountSecurityPanel() {
  const [activeAction, setActiveAction] = useState<ActiveAction>(null);
  const changePassword = useChangePassword();
  const deactivateAccount = useDeactivateAccount();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const passwordForm = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: passwordDefaults,
  });
  const deactivationForm = useForm<DeactivateAccountFormValues>({
    resolver: zodResolver(deactivateSchema),
    defaultValues: deactivationDefaults,
  });

  const closeAction = () => {
    setActiveAction(null);
    passwordForm.reset(passwordDefaults);
    deactivationForm.reset(deactivationDefaults);
    changePassword.reset();
    deactivateAccount.reset();
  };

  const submitPassword = (values: ChangePasswordFormValues) => {
    changePassword.mutate(values, {
      onSuccess: (response) => {
        toast.success(response.message);
        closeAction();
      },
    });
  };

  const submitDeactivation = (values: DeactivateAccountFormValues) => {
    deactivateAccount.mutate(values, {
      onSuccess: (response) => {
        toast.success(response.message);
        queryClient.removeQueries({ queryKey: queryKeys.profile });
        navigate("/login", { replace: true });
      },
    });
  };

  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-7">
      <div className="mb-6">
        <p className="text-xs font-bold tracking-[0.18em] text-primary">
          ACCOUNT
        </p>
        <h2 className="mt-2 text-lg font-bold">Security &amp; account</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your password and account status.
        </p>
      </div>

      <div className="grid gap-6">
        <div className="grid gap-4 border-b border-border pb-6 sm:grid-cols-[1fr_auto] sm:items-start">
          <div className="flex items-start gap-3">
            <KeyRound
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-primary"
              size={18}
            />
            <div>
              <h3 className="text-sm font-semibold">Password</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Use a strong password that you don&apos;t use elsewhere.
              </p>
            </div>
          </div>
          <Button
            className="rounded-xl sm:justify-self-end"
            disabled={
              activeAction !== null && activeAction !== "change-password"
            }
            onClick={() =>
              activeAction === "change-password"
                ? closeAction()
                : setActiveAction("change-password")
            }
            type="button"
            variant="outline"
          >
            {activeAction === "change-password" ? "Cancel" : "Change password"}
          </Button>
          {activeAction === "change-password" && (
            <form
              className="grid gap-4 sm:col-span-2"
              onSubmit={passwordForm.handleSubmit(submitPassword)}
            >
              {(
                [
                  ["oldPassword", "Current password", "current-password"],
                  ["newPassword", "New password", "new-password"],
                  ["confirmPassword", "Confirm new password", "new-password"],
                ] as const
              ).map(([name, label, autoComplete]) => {
                const error = passwordForm.formState.errors[name]?.message;
                return (
                  <label
                    className="grid gap-2 text-sm font-semibold"
                    key={name}
                  >
                    {label}
                    <Input
                      autoComplete={autoComplete}
                      aria-invalid={Boolean(error)}
                      className="h-11 bg-background"
                      type="password"
                      {...passwordForm.register(name)}
                    />
                    {error && (
                      <span className="text-xs font-medium text-danger">
                        {error}
                      </span>
                    )}
                  </label>
                );
              })}
              {changePassword.isError && (
                <p className="text-sm text-danger" role="alert">
                  {getErrorMessage(
                    changePassword.error,
                    "Your password couldn't be changed. Please try again.",
                  )}
                </p>
              )}
              <div className="flex justify-end">
                <Button
                  className="rounded-xl"
                  disabled={changePassword.isPending}
                  type="submit"
                >
                  {changePassword.isPending ? (
                    <>
                      <Spinner size="sm" />
                      Updating password…
                    </>
                  ) : (
                    "Update password"
                  )}
                </Button>
              </div>
            </form>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-start">
          <div className="flex items-start gap-3">
            <ShieldAlert
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-danger"
              size={18}
            />
            <div>
              <h3 className="text-sm font-semibold">Deactivate account</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Your account will be deactivated. You can reactivate it by
                signing in again.
              </p>
            </div>
          </div>
          <Button
            className="rounded-xl"
            disabled={activeAction !== null && activeAction !== "deactivate"}
            onClick={() =>
              activeAction === "deactivate"
                ? closeAction()
                : setActiveAction("deactivate")
            }
            type="button"
            variant="destructive"
          >
            {activeAction === "deactivate" ? "Cancel" : "Deactivate account"}
          </Button>
          {activeAction === "deactivate" && (
            <form
              className="grid gap-4 rounded-2xl border border-danger/30 bg-danger-soft/40 p-4 sm:col-span-2"
              onSubmit={deactivationForm.handleSubmit(submitDeactivation)}
            >
              <p className="flex items-start gap-2 text-sm text-danger">
                <AlertTriangle
                  aria-hidden="true"
                  className="mt-0.5 shrink-0"
                  size={16}
                />
                Confirm your password to deactivate this account. You will be
                signed out.
              </p>
              <label className="grid gap-2 text-sm font-semibold">
                Current password
                <Input
                  autoComplete="current-password"
                  aria-invalid={Boolean(
                    deactivationForm.formState.errors.password,
                  )}
                  className="h-11 bg-background"
                  type="password"
                  {...deactivationForm.register("password")}
                />
                {deactivationForm.formState.errors.password?.message && (
                  <span className="text-xs font-medium text-danger">
                    {deactivationForm.formState.errors.password.message}
                  </span>
                )}
              </label>
              {deactivateAccount.isError && (
                <p className="text-sm text-danger" role="alert">
                  {getErrorMessage(
                    deactivateAccount.error,
                    "Your account couldn't be deactivated. Please try again.",
                  )}
                </p>
              )}
              <div className="flex justify-end">
                <Button
                  className="rounded-xl"
                  disabled={deactivateAccount.isPending}
                  type="submit"
                  variant="destructive"
                >
                  {deactivateAccount.isPending ? (
                    <>
                      <Spinner size="sm" />
                      Deactivating…
                    </>
                  ) : (
                    "Confirm deactivation"
                  )}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default AccountSecurityPanel;
