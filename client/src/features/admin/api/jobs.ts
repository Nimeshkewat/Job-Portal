import { api } from "@/lib/axios";
import type {
  AdminJobDeleteResponse,
  AdminJobDetailsResponse,
  AdminJobsFilters,
  AdminJobsResponse,
} from "../types/jobs";

const JOBS_BASE = "/admin/jobs";

export const fetchAdminJobs = async (filters: AdminJobsFilters) => {
  const { data } = await api.get<AdminJobsResponse>(JOBS_BASE, {
    params: filters,
  });
  return data;
};

export const fetchAdminJobDetails = async (id: string) => {
  const { data } = await api.get<AdminJobDetailsResponse>(`${JOBS_BASE}/${id}`);
  return data;
};

export const deleteAdminJob = async (id: string) => {
  const { data } = await api.delete<AdminJobDeleteResponse>(
    `${JOBS_BASE}/${id}`,
  );
  return data;
};
