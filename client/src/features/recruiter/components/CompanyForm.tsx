import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState, type ChangeEvent } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/features/auth/utils/getErrorMessage";
import type { Company } from "../types";
import { companySchema, type CompanyFormValues } from "../schemas";

const MAX_LOGO_SIZE = 2 * 1024 * 1024;
const LOGO_TYPES = ["image/jpeg", "image/png", "image/webp"];

function CompanyForm({
  isSaving,
  error,
  onSubmit,
  company,
}: {
  isSaving: boolean;
  error: unknown;
  onSubmit: (values: CompanyFormValues, logo?: File) => void;
  company?: Company;
}) {
  const [logo, setLogo] = useState<File>();
  const [logoPreview, setLogoPreview] = useState<string>();
  const [logoError, setLogoError] = useState<string>();
  const form = useForm<CompanyFormValues>({
    resolver: zodResolver(companySchema),
    defaultValues: {
      name: company?.name ?? "",
      location: company?.location ?? "",
      website: company?.website ?? "",
      description: company?.description ?? "",
    },
  });
  const errors = form.formState.errors;

  useEffect(() => {
    if (logoPreview) return () => URL.revokeObjectURL(logoPreview);
  }, [logoPreview]);

  const handleLogoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    setLogo(undefined);
    setLogoPreview(undefined);
    setLogoError(undefined);
    if (!LOGO_TYPES.includes(file.type)) {
      setLogoError("Choose a JPG, PNG, or WebP image.");
      return;
    }
    if (file.size > MAX_LOGO_SIZE) {
      setLogoError("Your company logo must be 2 MB or smaller.");
      return;
    }
    setLogo(file);
    setLogoPreview(URL.createObjectURL(file));
  };

  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8">
      <div className="mb-6">
        <p className="text-xs font-bold tracking-[0.14em] text-primary">
          {company ? "COMPANY SETTINGS" : "EMPLOYER SETUP"}
        </p>
        <h2 className="mt-2 text-xl font-bold">
          {company ? "Edit company profile" : "Create your company profile"}
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {company
            ? "Keep your company information up to date."
            : "Add your organization before posting a job. New company profiles are reviewed before job listings can go live."}
        </p>
      </div>
      {company && (
        <p className="mb-5 rounded-xl border border-primary/30 bg-primary-soft p-4 text-sm leading-6 text-primary">
          Saving company changes sends your profile for review again. Job
          listings will be hidden until it is approved.
        </p>
      )}
      <form
        className="grid gap-4 sm:grid-cols-2"
        onSubmit={form.handleSubmit((values) => onSubmit(values, logo))}
      >
        <label className="grid gap-2 text-sm font-medium sm:col-span-2">
          Company name
          <Input
            autoComplete="organization"
            aria-invalid={Boolean(errors.name)}
            placeholder="e.g. Acme Technologies"
            {...form.register("name")}
          />
          {errors.name && (
            <span className="text-xs text-danger">
              {errors.name.message}
            </span>
          )}
        </label>
        <label className="grid gap-2 text-sm font-medium sm:col-span-2">
          Company location
          <Input
            autoComplete="address-level2"
            aria-invalid={Boolean(errors.location)}
            placeholder="City, country or Remote"
            {...form.register("location")}
          />
          {errors.location && (
            <span className="text-xs text-danger">
              {errors.location.message}
            </span>
          )}
        </label>
        {company && (
          <>
            <label className="grid gap-2 text-sm font-medium sm:col-span-2">
              Website
              <Input
                aria-invalid={Boolean(errors.website)}
                placeholder="https://example.com"
                {...form.register("website")}
              />
              {errors.website && (
                <span className="text-xs text-danger">
                  {errors.website.message}
                </span>
              )}
            </label>
            <label className="grid gap-2 text-sm font-medium sm:col-span-2">
              Company description
              <textarea
                aria-invalid={Boolean(errors.description)}
                className="min-h-28 rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                placeholder="Tell candidates about your company."
                {...form.register("description")}
              />
              {errors.description && (
                <span className="text-xs text-danger">
                  {errors.description.message}
                </span>
              )}
            </label>
            <div className="grid gap-2 text-sm font-medium sm:col-span-2">
              Company logo
              {(logoPreview || company.logoUrl) && (
                <img
                  alt="Company logo preview"
                  className="size-16 rounded-xl border border-border object-cover"
                  src={logoPreview ?? company.logoUrl ?? undefined}
                />
              )}
              <Input
                accept="image/jpeg,image/png,image/webp"
                className="h-auto min-h-11 rounded-xl py-2 file:mr-3 file:rounded-lg file:bg-primary-soft file:px-3 file:py-1 file:text-primary"
                onChange={handleLogoChange}
                type="file"
              />
              <span className="text-xs font-normal text-muted-foreground">
                JPG, PNG, or WebP; maximum 2 MB.
              </span>
            </div>
          </>
        )}
        {logoError && (
          <p className="text-sm text-danger sm:col-span-2" role="alert">
            {logoError}
          </p>
        )}
        {Boolean(error) && (
          <p className="text-sm text-danger sm:col-span-2" role="alert">
            {getErrorMessage(
              error,
              company
                ? "We couldn't update your company profile. Please try again."
                : "We couldn't create your company. Please try again.",
            )}
          </p>
        )}
        <Button
          className="min-h-11 rounded-xl sm:col-span-2 sm:w-fit"
          disabled={
            isSaving ||
            Boolean(logoError) ||
            Boolean(company && !form.formState.isDirty && !logo)
          }
          type="submit"
        >
          {isSaving ? (
            <>
              <Spinner size="sm" />
              {company ? "Saving changes…" : "Creating company…"}
            </>
          ) : (
            <>
              {company ? "Save company profile" : "Create company"}
            </>
          )}
        </Button>
      </form>
    </section>
  );
}

export default CompanyForm;
