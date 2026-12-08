import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, LockKeyhole, Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import AuthLayout from "@/features/auth/components/AuthLayout";
import AuthInput from "@/features/auth/components/AuthInput";
import { MutationError } from "@/features/auth/components/FormFeedback";
import { loginSchema, type LoginFormValues } from "@/features/auth/schemas";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import { useLogin } from "../hooks/useLogin";

function Login() {
  const navigate = useNavigate();
  const mutation = useLogin();

  const { handleSubmit, register, formState } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  return (
    <AuthLayout
      description="Sign in to pick up where your next opportunity begins."
      eyebrow="WELCOME BACK"
      title="Good to see you."
    >
      <form
        className="grid gap-4"
        onSubmit={handleSubmit((values) =>
          mutation.mutate(values, {
            onSuccess: (response) => {
              toast.success(response.message);
              navigate("/", {
                replace: true,
              });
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
          {...register("email")}
        />
        <AuthInput
          action={
            <Link
              className="font-medium text-primary hover:underline"
              to="/forgot-password"
            >
              Forgot password?
            </Link>
          }
          autoComplete="current-password"
          error={formState.errors.password?.message}
          icon={<LockKeyhole size={17} />}
          label="Password"
          placeholder="Enter your password"
          type="password"
          {...register("password")}
        />
        <MutationError>
          {mutation.isError
            ? getErrorMessage(
                mutation.error,
                "We couldn't sign you in. Please try again.",
              )
            : null}
        </MutationError>
        <button
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:brightness-95 disabled:cursor-wait disabled:opacity-60"
          disabled={mutation.isPending}
          type="submit"
        >
          {mutation.isPending ? "Signing you in…" : "Sign in"}{" "}
          <ArrowRight size={17} />
        </button>
      </form>
      <p className="mt-6 text-center text-xs text-muted-foreground">
        New to Careerly?{" "}
        <Link
          className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
          to="/register"
        >
          Create an account <ArrowRight size={14} />
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
