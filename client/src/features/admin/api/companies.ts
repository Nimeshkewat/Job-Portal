import { api } from "@/lib/axios";
import type {
  AdminCompanyActionResponse,
  AdminCompaniesFilters,
  AdminCompaniesResponse,
  AdminCompanyDetailsResponse,
} from "../types/companies";

//* COMPANY MANAGEMENT
const COMPANY_BASE = "/admin/company";
export const fetchCompanies = async (filters: AdminCompaniesFilters) => {
  const { data } = await api.get<AdminCompaniesResponse>(COMPANY_BASE, {
    params: filters,
  });
  return data;
};

export const fetchCompanyDetails = async (id: string) => {
  const { data } = await api.get<AdminCompanyDetailsResponse>(
    `${COMPANY_BASE}/${id}`,
  );
  return data;
};

export const approveCompany = async (id: string) => {
  const { data } = await api.patch<AdminCompanyActionResponse>(
    `${COMPANY_BASE}/${id}/approve`,
  );
  return data;
};

export const rejectCompany = async (id: string) => {
  const { data } = await api.patch<AdminCompanyActionResponse>(
    `${COMPANY_BASE}/${id}/reject`,
  );
  return data;
};
