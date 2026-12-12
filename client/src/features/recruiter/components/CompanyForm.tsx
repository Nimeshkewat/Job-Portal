import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import { companySchema, type CompanyFormValues } from "../schemas";

function CompanyForm({
  isSaving,
  error,
  onSubmit,
}: {
  isSaving: boolean;
  error: unknown;
  onSubmit: (values: CompanyFormValues) => void;
}) {
  const form = useForm<CompanyFormValues>({
    resolver: zodResolver(companySchema),
    defaultValues: { name: "", location: "" },
  });

  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8">
      <div className="mb-6">
        <p className="text-xs font-bold tracking-[0.14em] text-primary">
          EMPLOYER SETUP
        </p>
        <h2 className="mt-2 text-xl font-bold">Create your company profile</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Add your organization before posting a job. New company profiles are
          reviewed before job listings can go live.
        </p>
      </div>
      <form
        className="grid gap-4 sm:grid-cols-2"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <label className="grid gap-2 text-sm font-medium sm:col-span-2">
          Company name
          <Input
            autoComplete="organization"
            aria-invalid={Boolean(form.formState.errors.name)}
            placeholder="e.g. Acme Technologies"
            {...form.register("name")}
          />
          {form.formState.errors.name && (
            <span className="text-xs text-danger">
              {form.formState.errors.name.message}
            </span>
          )}
        </label>
        <label className="grid gap-2 text-sm font-medium sm:col-span-2">
          Company location
          <Input
            autoComplete="address-level2"
            aria-invalid={Boolean(form.formState.errors.location)}
            placeholder="City, country or Remote"
            {...form.register("location")}
          />
          {form.formState.errors.location && (
            <span className="text-xs text-danger">
              {form.formState.errors.location.message}
            </span>
          )}
        </label>
        {Boolean(error) && (
          <p className="text-sm text-danger sm:col-span-2" role="alert">
            {getErrorMessage(
              error,
              "We couldn't create your company. Please try again.",
            )}
          </p>
        )}
        <Button
          className="min-h-11 rounded-xl sm:col-span-2 sm:w-fit"
          disabled={isSaving}
          type="submit"
        >
          {isSaving ? (
            <>
              <Spinner size="sm" />
              Creating company…
            </>
          ) : (
            "Create company"
          )}
        </Button>
      </form>
    </section>
  );
}

export default CompanyForm;
