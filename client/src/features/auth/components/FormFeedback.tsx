interface FormErrorProps {
  children?: string;
}

interface MutationErrorProps {
  children: string | null;
}

export function FormError({ children }: FormErrorProps) {
  return children ? (
    <span className="text-xs font-medium text-danger">{children}</span>
  ) : null;
}

export function MutationError({ children }: MutationErrorProps) {
  return children ? (
    <p
      className="rounded-xl border border-danger/30 bg-danger-soft px-3 py-2.5 text-xs leading-relaxed text-danger"
      role="alert"
    >
      {children}
    </p>
  ) : null;
}
