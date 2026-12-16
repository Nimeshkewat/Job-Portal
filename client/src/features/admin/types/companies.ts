import type { Pagination } from "@/types/pagination";

export type AdminCompanyApprovalStatus = "pending" | "approved" | "rejected";

export interface AdminCompanyOwner {
  id: string;
  fullname: string;
  email: string;
}

export interface AdminCompanyListItem {
  id: string;
  name: string;
  location: string;
  logoUrl: string | null;
  approvalStatus: AdminCompanyApprovalStatus;
  reviewedAt: string | null;
  createdAt: string;
  user: AdminCompanyOwner;
  _count: { jobs: number };
}

export interface AdminCompaniesFilters {
  page: number;
  limit: number;
  search?: string;
  approvalStatus?: AdminCompanyApprovalStatus;
}

export interface AdminCompaniesResponse {
  success: boolean;
  companies: AdminCompanyListItem[];
  pagination: Pagination;
}

export interface AdminCompany extends Omit<AdminCompanyListItem, "_count"> {
  description: string | null;
  website: string | null;
  updatedAt: string;
  user: AdminCompanyOwner & { isBlocked: boolean };
  jobs: {
    id: string;
    title: string;
    location: string;
    jobType: string;
    createdAt: string;
    _count: { applications: number };
  }[];
}

export interface AdminCompanyDetailsResponse {
  success: boolean;
  company: AdminCompany;
}

export interface AdminCompanyActionResponse {
  success: boolean;
  message: string;
}
