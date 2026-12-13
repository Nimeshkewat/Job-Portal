import { api } from "@/lib/axios";
import type {
  AppliedApplicationsResponse,
  CompanyApplicationsResponse,
  UpdateApplicationStatusResponse,
} from "./types";

const BASE = "/application";

export const fetchAppliedApplications = async (page: number, limit: number) => {
  const { data } = await api.get<AppliedApplicationsResponse>(BASE, {
    params: { page, limit },
  });
  return data;
};

export const fetchCompanyApplications = async (page: number, limit: number) => {
  const { data } = await api.get<CompanyApplicationsResponse>(
    `${BASE}/company/applications`,
    { params: { page, limit } },
  );
  return data;
};

export const fetchJobApplicants = async (
  jobId: string,
  page: number,
  limit: number,
) => {
  const { data } = await api.get<CompanyApplicationsResponse>(
    `${BASE}/${jobId}/applicants`,
    { params: { page, limit } },
  );
  return data;
};

export const updateApplicationStatus = async ({
  applicationId,
  status,
}: {
  applicationId: string;
  status: "ACCEPTED" | "REJECTED";
}) => {
  const { data } = await api.patch<UpdateApplicationStatusResponse>(
    `${BASE}/${applicationId}/status`,
    { status },
  );
  return data;
};
