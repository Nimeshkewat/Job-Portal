import type { ComponentPropsWithRef, ReactNode } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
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
        <Input
          {...inputProps}
          className={cn(
            "h-full min-w-0 flex-1 border-0 bg-transparent px-0 py-0 text-sm font-normal text-foreground shadow-none outline-none placeholder:text-muted-foreground/70 focus-visible:border-transparent focus-visible:ring-0 dark:bg-transparent",
            inputClassName,
          )}
        />
      </span>
      <FormError>{error}</FormError>
    </label>
  );
}

export default AuthInput;
