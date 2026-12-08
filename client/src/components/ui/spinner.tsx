import { LoaderCircle } from "lucide-react";
import type { ComponentProps } from "react";

type SpinnerProps = Omit<ComponentProps<typeof LoaderCircle>, "size"> & {
  label?: string;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: "size-3",
  md: "size-4",
  lg: "size-5",
};

function Spinner({ className, label, size = "md", ...props }: SpinnerProps) {
  return (
    <LoaderCircle
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={`animate-spin ${sizes[size]} ${className ?? ""}`.trim()}
      role={label ? "status" : undefined}
      {...props}
    />
  );
}

export { Spinner };
