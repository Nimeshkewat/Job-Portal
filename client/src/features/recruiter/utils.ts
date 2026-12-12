import type { JobFormValues } from "./schemas";

export const toJobPayload = (values: JobFormValues) => ({
  title: values.title,
  description: values.description,
  requirements: values.requirements
    .split(/\r?\n/)
    .map((requirement) => requirement.trim())
    .filter(Boolean),
  salary: values.salary,
  experience: values.experience,
  location: values.location,
  jobType: values.jobType,
  position: values.position,
});
