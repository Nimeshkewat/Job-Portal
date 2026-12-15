import { useQuery } from "@tanstack/react-query";
import { fetchUserDetails, fetchUsers } from "../api";
import type { AdminUsersFilters } from "../types";

export const useAdminUsers = (filters: AdminUsersFilters) =>
  useQuery({
    queryKey: ["admin", "users", filters],
    queryFn: () => fetchUsers(filters),
    staleTime: 60 * 1000,
  });

export const useAdminUserDetails = (id: string | null) =>
  useQuery({
    queryKey: ["admin", "user", id],
    queryFn: () => fetchUserDetails(id!),
    enabled: Boolean(id),
    staleTime: 60 * 1000,
  });
