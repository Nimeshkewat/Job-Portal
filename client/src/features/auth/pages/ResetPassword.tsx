import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import AuthLayout from "@/features/auth/components/AuthLayout";
import AuthInput from "@/features/auth/components/AuthInput";
import AuthSuccess from "@/features/auth/components/AuthSuccess";
import { MutationError } from "@/features/auth/components/FormFeedback";
import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from "@/features/auth/schemas";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import { useResetPassword } from "../hooks/useResetPassword";

function ResetPassword() {
  const { token } = useParams();
  const [reset, setReset] = useState(false);
  const mutation = useResetPassword();

  const { handleSubmit, register, formState } =
    useForm<ResetPasswordFormValues>({
      resolver: zodResolver(resetPasswordSchema),
      defaultValues: { newPassword: "", confirmPassword: "" },
    });

  return (
    <AuthLayout
      description={
        reset
          ? "Your account is ready for its next chapter."
          : "Make it strong and something you haven't used before."
      }
      eyebrow="SECURE YOUR ACCOUNT"
      title={reset ? "Password updated." : "Choose a new password."}
    >
      {reset ? (
        <AuthSuccess message="Your password has been changed. You can now sign in with your new password.">
          <Link
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:brightness-95"
            to="/login"
          >
            Sign in <ArrowRight size={17} />
          </Link>
        </AuthSuccess>
      ) : !token ? (
        <div
          className="rounded-xl border border-danger/30 bg-danger-soft px-3 py-2.5 text-xs leading-relaxed text-danger"
          role="alert"
        >
          This reset link is invalid. Request a new one to continue.
        </div>
      ) : (
        <form
          className="grid gap-4"
          onSubmit={handleSubmit((values) =>
            mutation.mutate(
              { rawResetToken: token, ...values },
              { onSuccess: () => setReset(true) },
            ),
          )}
        >
          <AuthInput
            autoComplete="new-password"
            error={formState.errors.newPassword?.message}
            icon={<LockKeyhole size={17} />}
            label="New password"
            placeholder="At least 8 characters"
            type="password"
            {...register("newPassword")}
          />
          <AuthInput
            autoComplete="new-password"
            error={formState.errors.confirmPassword?.message}
            icon={<LockKeyhole size={17} />}
            label="Confirm new password"
            placeholder="Type your new password again"
            type="password"
            {...register("confirmPassword")}
          />
          <MutationError>
            {mutation.isError
              ? getErrorMessage(
                  mutation.error,
                  "This reset link may have expired. Request a new one.",
                )
              : null}
          </MutationError>
          <Button
            className="h-12 min-h-12 w-full rounded-xl px-4 py-3 font-semibold shadow-sm transition hover:brightness-95 disabled:cursor-wait disabled:opacity-60"
            disabled={mutation.isPending}
            type="submit"
          >
            {mutation.isPending ? (
              <>
                <Spinner size="sm" />
                Resetting password…
              </>
            ) : (
              <>
                Reset password <ArrowRight size={17} />
              </>
            )}
          </Button>
        </form>
      )}
      <Link
        className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition hover:text-primary"
        to="/forgot-password"
      >
        <ArrowLeft size={15} /> Request a new reset link
      </Link>
    </AuthLayout>
  );
}

export default ResetPassword;
