import type { ComponentPropsWithRef, ReactNode } from "react";
import { FormError } from "@/features/auth/components/FormFeedback";

interface AuthInputProps extends Omit<
  ComponentPropsWithRef<"input">,
  "className" | "prefix"
> {
  label: string;
  error?: string;
  icon?: ReactNode;
  prefixContent?: ReactNode;
  action?: ReactNode;
  inputClassName?: string;
}

function AuthInput({
  label,
  error,
  icon,
  prefixContent,
  action,
  inputClassName,
  ...inputProps
}: AuthInputProps) {
  return (
    <label className="grid gap-2 text-xs font-semibold text-foreground">
      <span className="flex items-center justify-between">
        <span>{label}</span>
        {action}
      </span>
      <span className="flex h-12 items-center gap-3 rounded-xl border border-input bg-card px-3 text-muted-foreground transition focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10">
        {icon}
        {prefixContent && (
          <span className="border-r border-border pr-2.5 text-sm text-muted-foreground">
            {prefixContent}
          </span>
        )}
        <input
          {...inputProps}
          className={`h-full min-w-0 flex-1 bg-transparent text-sm font-normal text-foreground outline-none placeholder:text-muted-foreground/70 ${inputClassName ?? ""}`}
        />
      </span>
      <FormError>{error}</FormError>
    </label>
  );
}

export default AuthInput;
