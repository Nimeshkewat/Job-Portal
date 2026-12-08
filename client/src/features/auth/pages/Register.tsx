import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  BriefcaseBusiness,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "@/features/auth/components/AuthLayout";
import AuthInput from "@/features/auth/components/AuthInput";
import { MutationError } from "@/features/auth/components/FormFeedback";
import { useRegister } from "@/features/auth/hooks/useRegister";
import {
  registerSchema,
  type RegisterFormValues,
} from "@/features/auth/schemas";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";

function Register() {
  const navigate = useNavigate();
  const mutation = useRegister();

  const { handleSubmit, register, formState, control } =
    useForm<RegisterFormValues>({
      resolver: zodResolver(registerSchema),
      defaultValues: {
        fullname: "",
        email: "",
        phoneNumber: "",
        password: "",
        role: "student",
      },
    });
  const selectedRole = useWatch({ control, name: "role" });

  return (
    <AuthLayout
      description="Create an account and find a role that feels like you."
      eyebrow="GET STARTED"
      title="Your next chapter starts here."
      compact
    >
      <form
        className="grid gap-3"
        onSubmit={handleSubmit((values) =>
          mutation.mutate(values, {
            onSuccess: () =>
              navigate("/verify-email", { state: { email: values.email } }),
          }),
        )}
      >
        <AuthInput
          autoComplete="name"
          error={formState.errors.fullname?.message}
          icon={<UserRound size={17} />}
          label="Full name"
          placeholder="Your full name"
          {...register("fullname")}
        />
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
          autoComplete="tel"
          error={formState.errors.phoneNumber?.message}
          inputMode="tel"
          label="Phone number"
          placeholder="91 98765 43210"
          prefixContent="+"
          {...register("phoneNumber")}
        />
        <AuthInput
          autoComplete="new-password"
          error={formState.errors.password?.message}
          icon={<LockKeyhole size={17} />}
          label="Password"
          placeholder="At least 8 characters"
          type="password"
          {...register("password")}
        />
        <fieldset className="grid grid-cols-2 gap-2 border-0 p-0">
          <legend className="mb-2 text-xs font-semibold text-foreground">
            I’m here as a…
          </legend>
          <label
            className={`relative flex min-h-14 cursor-pointer items-center gap-2.5 rounded-xl border p-2.5 transition focus-within:ring-2 focus-within:ring-ring ${selectedRole === "student" ? "border-primary bg-primary-soft" : "border-border bg-card hover:border-primary/40"}`}
          >
            <input
              className="peer sr-only"
              type="radio"
              value="student"
              {...register("role")}
            />
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
              <UserRound size={18} />
            </span>
            <span className="grid gap-1">
              <b className="text-[10px] text-foreground">Job seeker</b>
              <small className="text-[9px] text-muted-foreground">
                Find your next role
              </small>
            </span>
          </label>
          <label
            className={`relative flex min-h-14 cursor-pointer items-center gap-2.5 rounded-xl border p-2.5 transition focus-within:ring-2 focus-within:ring-ring ${selectedRole === "recruiter" ? "border-primary bg-primary-soft" : "border-border bg-card hover:border-primary/40"}`}
          >
            <input
              className="peer sr-only"
              type="radio"
              value="recruiter"
              {...register("role")}
            />
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
              <BriefcaseBusiness size={18} />
            </span>
            <span className="grid gap-1">
              <b className="text-[10px] text-foreground">Employer</b>
              <small className="text-[9px] text-muted-foreground">
                Find great people
              </small>
            </span>
          </label>
        </fieldset>
        <MutationError>
          {mutation.isError
            ? getErrorMessage(
                mutation.error,
                "We couldn't create your account. Please try again.",
              )
            : null}
        </MutationError>
        <button
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:brightness-95 disabled:cursor-wait disabled:opacity-60"
          disabled={mutation.isPending}
          type="submit"
        >
          {mutation.isPending ? "Creating your account…" : "Create account"}{" "}
          <ArrowRight size={17} />
        </button>
      </form>
      <p className="mt-3 text-center text-[10px] text-muted-foreground">
        By continuing, you agree to our{" "}
        <a className="text-primary underline underline-offset-2" href="/#terms">
          Terms
        </a>{" "}
        and{" "}
        <a
          className="text-primary underline underline-offset-2"
          href="/#privacy"
        >
          Privacy Policy
        </a>
        .
      </p>
      <p className="mt-4 text-center text-xs text-muted-foreground">
        Already have an account?{" "}
        <Link
          className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
          to="/login"
        >
          Sign in <ArrowRight size={14} />
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Register;
