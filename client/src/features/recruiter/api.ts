import axios from "axios";
import { api } from "@/lib/axios";
import type {
  CompanyPayload,
  CompanyResponse,
  CompanyUpdatePayload,
  JobPayload,
  JobPostResponse,
  RecruiterJobsResponse,
} from "./types";

const COMPANY_BASE = "/company";
const JOBS_BASE = "/jobs";

export const fetchCompany = async () => {
  try {
    const { data } = await api.get<CompanyResponse>(COMPANY_BASE);
    return data.company;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    throw error;
  }
};

export const createCompany = async (company: CompanyPayload) => {
  const { data } = await api.post<CompanyResponse>(COMPANY_BASE, company);
  return data;
};

export const updateCompany = async (company: CompanyUpdatePayload) => {
  const formData = new FormData();
  formData.append("name", company.name);
  formData.append("location", company.location);
  formData.append("website", company.website);
  formData.append("description", company.description);
  if (company.logo) formData.append("logo", company.logo);

  const { data } = await api.patch<CompanyResponse>(COMPANY_BASE, formData);
  return data;
};

export const deleteCompany = async () => {
  const { data } = await api.delete<{ success: boolean; message: string }>(
    COMPANY_BASE,
  );
  return data;
};

export const postJob = async (job: JobPayload) => {
  const { data } = await api.post<JobPostResponse>(JOBS_BASE, job);
  return data;
};

export const fetchRecruiterJobs = async () => {
  const { data } =
    await api.get<RecruiterJobsResponse>(`${JOBS_BASE}/mine`);
  return data.jobs;
};

export const updateRecruiterJob = async ({
  jobId,
  job,
}: {
  jobId: string;
  job: JobPayload;
}) => {
  const { data } = await api.patch<JobPostResponse>(
    `${JOBS_BASE}/${jobId}`,
    job,
  );
  return data;
};

export const deleteRecruiterJob = async (jobId: string) => {
  const { data } = await api.delete<{ success: boolean; message: string }>(
    `${JOBS_BASE}/${jobId}`,
  );
  return data;
};
