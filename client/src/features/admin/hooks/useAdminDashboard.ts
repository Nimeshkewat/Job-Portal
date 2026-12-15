import { useQuery } from "@tanstack/react-query";
import { fetchAdminDashboard } from "../api";

export const useAdminDashboard = () =>
  useQuery({
    queryKey: ["admin", "dashboard"],
    queryFn: fetchAdminDashboard,
    staleTime: 60 * 1000,
  });
