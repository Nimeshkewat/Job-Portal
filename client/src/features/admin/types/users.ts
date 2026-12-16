import type { Role } from "@/types/user";
import type { Pagination } from "@/types/pagination";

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
  pagination: Pagination;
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
