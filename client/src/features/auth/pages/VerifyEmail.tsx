import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import AuthLayout from "@/features/auth/components/AuthLayout";
import AuthInput from "@/features/auth/components/AuthInput";
import { MutationError } from "@/features/auth/components/FormFeedback";
import {
  verificationSchema,
  type VerificationFormValues,
} from "@/features/auth/schemas";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import { useVerifyEmail } from "../hooks/useVerifyEmail";
import { useResendOtp } from "../hooks/useResendOtp";

interface VerificationLocationState {
  email?: string;
}

function VerifyEmail() {
  const location = useLocation();
  const navigate = useNavigate();
  const [resent, setResent] = useState(false);
  const verifyMutation = useVerifyEmail();
  const resendMutation = useResendOtp();

  const { handleSubmit, register, formState, getValues, setError } =
    useForm<VerificationFormValues>({
      resolver: zodResolver(verificationSchema),
      defaultValues: {
        email:
          (location.state as VerificationLocationState | null)?.email ?? "",
        otp: "",
      },
    });

  const resendCode = () => {
    const validation = verificationSchema.shape.email.safeParse(
      getValues("email"),
    );
    if (!validation.success) {
      setError("email", { message: "Enter a valid email address." });
      return;
    }

    resendMutation.mutate(
      { email: validation.data },
      {
        onSuccess: () => setResent(true),
        onError: () => setResent(false),
      },
    );
  };

  return (
    <AuthLayout
      description="Enter the 6-digit verification code we sent to your email address."
      eyebrow="ONE LAST STEP"
      title="Check your inbox."
    >
      <form
        className="grid gap-4"
        onSubmit={handleSubmit((values) =>
          verifyMutation.mutate(values, {
            onSuccess: () => {
              toast.success("Your email is verified. You can sign in now.");
              navigate("/login");
            },
          }),
        )}
      >
        <AuthInput
          autoComplete="email"
          error={formState.errors.email?.message}
          icon={<Mail size={17} />}
          label="Email address"
          placeholder="you@example.com"
          type="email"
          readOnly
          {...register("email")}
        />
        <AuthInput
          autoComplete="one-time-code"
          error={formState.errors.otp?.message}
          inputClassName="text-center text-xl font-semibold tracking-[0.55em]"
          inputMode="numeric"
          label="Verification code"
          maxLength={6}
          placeholder="000000"
          {...register("otp")}
        />
        <MutationError>
          {verifyMutation.isError
            ? getErrorMessage(
                verifyMutation.error,
                "We couldn't verify that code. Please check and try again.",
              )
            : null}
        </MutationError>
        {resent && (
          <p className="flex items-center gap-1.5 text-xs text-success">
            <CheckCircle2 size={16} /> A fresh code is on its way.
          </p>
        )}
        <Button
          className="h-12 min-h-12 w-full rounded-xl px-4 py-3 font-semibold shadow-sm transition hover:brightness-95 disabled:cursor-wait disabled:opacity-60"
          disabled={verifyMutation.isPending}
          type="submit"
        >
          {verifyMutation.isPending ? (
            <>
              <Spinner size="sm" />
              Verifying…
            </>
          ) : (
            <>
              Verify email <ArrowRight size={17} />
            </>
          )}
        </Button>
      </form>
      <Button
        className="mx-auto mt-4 h-auto px-0 text-xs font-semibold text-primary hover:underline disabled:opacity-60"
        variant="link"
        disabled={resendMutation.isPending}
        onClick={resendCode}
        type="button"
      >
        {resendMutation.isPending ? (
          <>
            <Spinner size="sm" />
            Sending…
          </>
        ) : (
          "Didn't get the code? Resend"
        )}
      </Button>
      <MutationError>
        {resendMutation.isError
          ? getErrorMessage(
              resendMutation.error,
              "We couldn't send another code yet.",
            )
          : null}
      </MutationError>
    </AuthLayout>
  );
}

export default VerifyEmail;
