import { api } from "@/lib/axios";
import type {
  AdminUserActionResponse,
  AdminUserDetailsResponse,
  AdminUsersFilters,
  AdminUsersResponse,
} from "../types/users";

//* USER MANAGEMENT
const USER_BASE = "/admin/users";
export const fetchUsers = async (filters: AdminUsersFilters) => {
  const { data } = await api.get<AdminUsersResponse>(USER_BASE, {
    params: filters,
  });
  return data;
};

export const fetchUserDetails = async (id: string) => {
  const { data } = await api.get<AdminUserDetailsResponse>(
    `${USER_BASE}/${id}`,
  );
  return data;
};

export const blockUser = async (id: string) => {
  const { data } = await api.patch<AdminUserActionResponse>(
    `${USER_BASE}/block/${id}`,
  );
  return data;
};

export const unblockUser = async (id: string) => {
  const { data } = await api.patch<AdminUserActionResponse>(
    `${USER_BASE}/unblock/${id}`,
  );
  return data;
};
