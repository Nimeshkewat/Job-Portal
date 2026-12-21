import type { Pagination } from "@/types/pagination";
import type { AdminCompanyApprovalStatus } from "./companies";

export interface AdminJobsFilters {
  page: number;
  limit: number;
  search?: string;
}

export interface AdminJobListItem {
  id: string;
  title: string;
  location: string;
  jobType: string;
  salary: number;
  createdAt: string;
  company: {
    id: string;
    name: string;
    approvalStatus: AdminCompanyApprovalStatus;
  };
  _count: { applications: number };
}

export interface AdminJob extends AdminJobListItem {
  description: string;
  requirements: string[];
  experience: number;
  position: string;
  updatedAt: string;
}

export interface AdminJobsResponse {
  success: boolean;
  jobs: AdminJobListItem[];
  pagination: Pagination;
}

export interface AdminJobDetailsResponse {
  success: boolean;
  job: AdminJob;
}

export interface AdminJobDeleteResponse {
  success: boolean;
  message: string;
}
