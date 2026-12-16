import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/utils/queryKeys";
import { fetchUserDetails, fetchUsers } from "../api/users";
import type { AdminUsersFilters } from "../types/users";

export const useAdminUsers = (filters: AdminUsersFilters) =>
  useQuery({
    queryKey: queryKeys.adminUsers(filters),
    queryFn: () => fetchUsers(filters),
    staleTime: 60 * 1000,
  });

export const useAdminUserDetails = (id: string) =>
  useQuery({
    queryKey: queryKeys.adminUser(id),
    queryFn: () => fetchUserDetails(id!),
    enabled: Boolean(id),
    staleTime: 60 * 1000,
  });
