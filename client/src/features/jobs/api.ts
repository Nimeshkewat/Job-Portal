import { api } from "@/lib/axios";
import type { JobsQuery, JobsResponse } from "./types";

export async function fetchJobs(filters: JobsQuery = {}) {
  const { data } = await api.get<JobsResponse>("/jobs", { params: filters });

  if (
    !Array.isArray(data.jobs) ||
    typeof data.pagination?.total !== "number" ||
    typeof data.pagination?.totalPages !== "number"
  ) {
    throw new Error("The jobs service returned an unexpected response.");
  }

  return data;
}
