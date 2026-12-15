import type { Role } from "@/types/user";

export interface AdminPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface AdminUser {
  id: string;
  fullname: string;
  email: string;
  role: Role;
  isBlocked: boolean;
  isVerified: boolean;
  isDeactivated: boolean;
  imageUrl: string | null;
  createdAt: string;
}

export interface AdminUsersFilters {
  page: number;
  limit: number;
  search?: string;
  role?: Role;
  isBlocked?: boolean;
  isDeactivated?: boolean;
}

export interface AdminUsersResponse {
  success: boolean;
  users: AdminUser[];
  pagination: AdminPagination;
}

export interface AdminUserDetails extends AdminUser {
  phoneNumber: string | null;
  bio: string | null;
  skills: string[];
  updatedAt: string;
  company: {
    id: string;
    name: string;
    location: string;
    approvalStatus: "pending" | "approved" | "rejected";
  } | null;
  _count: { applications: number };
}

export interface AdminUserDetailsResponse {
  success: boolean;
  user: AdminUserDetails;
}

export interface AdminUserActionResponse {
  success: boolean;
  message: string;
  user: Pick<AdminUser, "id" | "fullname" | "isBlocked">;
}

export type AdminDashboardResponse = {
  success: boolean;
  dashboard: {
    users: {
      total: number;
      students: number;
      recruiters: number;
      blocked: number;
    };
    companies: {
      total: number;
      pending: number;
      approved: number;
      rejected: number;
    };
    jobs: { total: number };
    applications: { total: number };
    recentCompanies: {
      id: string;
      name: string;
      approvalStatus: "pending" | "approved" | "rejected";
      createdAt: string;
    }[];
    recentJobs: {
      id: string;
      title: string;
      createdAt: string;
      company: { id: string; name: string };
    }[];
  };
};
