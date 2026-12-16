import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/utils/queryKeys";
import { fetchAdminDashboard } from "../api/dashboard";

export const useAdminDashboard = () =>
  useQuery({
    queryKey: queryKeys.adminDashboard,
    queryFn: fetchAdminDashboard,
    staleTime: 60 * 1000,
  });
