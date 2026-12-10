import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, LockKeyhole, Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import AuthLayout from "@/features/auth/components/AuthLayout";
import AuthInput from "@/features/auth/components/AuthInput";
import { MutationError } from "@/features/auth/components/FormFeedback";
import { loginSchema, type LoginFormValues } from "@/features/auth/schemas";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import { useLogin } from "../hooks/useLogin";
import { useQueryClient } from "@tanstack/react-query";

function Login() {
  const navigate = useNavigate();
  const mutation = useLogin();
  const queryClient = useQueryClient();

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
            onSuccess: async (response) => {
              toast.success(response.message);
              await queryClient.invalidateQueries();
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
        <Button
          className="h-12 min-h-12 w-full rounded-xl px-4 py-3 font-semibold shadow-sm transition hover:brightness-95 disabled:cursor-wait disabled:opacity-60"
          disabled={mutation.isPending}
          type="submit"
        >
          {mutation.isPending ? (
            <>
              <Spinner size="sm" />
              Signing you in…
            </>
          ) : (
            <>
              Sign in <ArrowRight size={17} />
            </>
          )}
        </Button>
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
