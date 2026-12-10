import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { MutationError } from "@/features/auth/components/FormFeedback";
import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from "@/features/auth/schemas";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import { useForgotPassword } from "../hooks/useForgotPassword";
import AuthLayout from "../components/AuthLayout";
import AuthSuccess from "../components/AuthSuccess";
import AuthInput from "../components/AuthInput";

function ForgotPassword() {
  const [sent, setSent] = useState(false);
  const mutation = useForgotPassword();

  const { handleSubmit, register, formState } =
    useForm<ForgotPasswordFormValues>({
      resolver: zodResolver(forgotPasswordSchema),
      defaultValues: { email: "" },
    });

  return (
    <AuthLayout
      description={
        sent
          ? "If your account is registered, you'll receive a link to reset your password."
          : "No worries. Enter the email linked to your account and we'll send you a reset link."
      }
      eyebrow="ACCOUNT RECOVERY"
      title={sent ? "Check your email." : "Forgot your password?"}
    >
      {sent ? (
        <AuthSuccess message="The reset link is valid for 10 minutes. Check your inbox and follow the instructions.">
          <Link
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:brightness-95"
            to="/login"
          >
            Back to sign in <ArrowRight size={17} />
          </Link>
        </AuthSuccess>
      ) : (
        <form
          className="grid gap-4"
          onSubmit={handleSubmit((values) =>
            mutation.mutate(values, { onSuccess: () => setSent(true) }),
          )}
        >
          <AuthInput
            autoComplete="email"
            error={formState.errors.email?.message}
            icon={<Mail size={17} />}
            label="Email address"
            placeholder="you@example.com"
            type="email"
            {...register("email")}
          />
          <MutationError>
            {mutation.isError
              ? getErrorMessage(
                  mutation.error,
                  "We couldn't send a reset link. Please try again.",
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
                Sending reset link…
              </>
            ) : (
              <>
                Send reset link <ArrowRight size={17} />
              </>
            )}
          </Button>
        </form>
      )}
      <Link
        className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition hover:text-primary"
        to="/login"
      >
        <ArrowLeft size={15} /> Back to sign in
      </Link>
    </AuthLayout>
  );
}

export default ForgotPassword;
