import { api } from "@/lib/axios";

export interface Job {
  id: string;
  title: string;
  location: string;
  jobType: string;
  salary: number;
  experience: number;
  company: {
    name: string;
    location: string;
    logoUrl: string | null;
  };
}

export interface JobsResponse {
  success: boolean;
  jobs: Job[];
  pagination: {
    total: number;
  };
}

export async function fetchJobs(search: string): Promise<JobsResponse> {
  const { data } = await api.get<JobsResponse>("/jobs", {
    params: { limit: 3, ...(search ? { search } : {}) },
  });

  if (!Array.isArray(data.jobs) || typeof data.pagination?.total !== "number") {
    throw new Error("The jobs service returned an unexpected response.");
  }

  return data;
}
