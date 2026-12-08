import { CheckCircle2 } from "lucide-react";
import type { ReactNode } from "react";

interface AuthSuccessProps {
  children: ReactNode;
  message: string;
}

function AuthSuccess({ children, message }: AuthSuccessProps) {
  return (
    <div className="grid gap-4">
      <span className="grid size-12 place-items-center rounded-2xl bg-success-soft text-success">
        <CheckCircle2 size={23} />
      </span>
      <p className="text-sm leading-relaxed text-muted-foreground">{message}</p>
      {children}
    </div>
  );
}

export default AuthSuccess;
