import { api } from "@/lib/axios";
import type {
  ApplyJobResponse,
  JobApplicationStatusResponse,
  JobDetailsResponse,
  JobsQuery,
  JobsResponse,
} from "./types";

const BASE = "/jobs";
export const fetchJobs = async (filters: JobsQuery = {}) => {
  const { data } = await api.get<JobsResponse>(BASE, { params: filters });

  if (
    !Array.isArray(data.jobs) ||
    typeof data.pagination?.total !== "number" ||
    typeof data.pagination?.totalPages !== "number"
  ) {
    throw new Error("The jobs service returned an unexpected response.");
  }

  return data;
};

export const fetchJobDetails = async (jobId: string) => {
  const { data } = await api.get<JobDetailsResponse>(`${BASE}/${jobId}`);
  return data;
};

export const applyJob = async (jobId: string) => {
  const { data } = await api.post<ApplyJobResponse>(`/application/${jobId}`);
  return data;
};

export const fetchJobApplicationStatus = async (jobId: string) => {
  const { data } = await api.get<JobApplicationStatusResponse>(
    `/application/${jobId}/status`,
  );
  return data;
};
