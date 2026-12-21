import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/utils/queryKeys";
import {
  deleteAdminJob,
  fetchAdminJobDetails,
  fetchAdminJobs,
} from "../api/jobs";
import type { AdminJobsFilters } from "../types/jobs";

export const useAdminJobs = (filters: AdminJobsFilters) =>
  useQuery({
    queryKey: queryKeys.adminJobs(filters),
    queryFn: () => fetchAdminJobs(filters),
    staleTime: 60 * 1000,
  });

export const useAdminJobDetails = (id: string | null) =>
  useQuery({
    queryKey: queryKeys.adminJob(id),
    queryFn: () => fetchAdminJobDetails(id!),
    enabled: Boolean(id),
    staleTime: 60 * 1000,
  });

export const useDeleteAdminJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteAdminJob,
    onSuccess: async (_response, id) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.adminJobs() }),
        queryClient.invalidateQueries({ queryKey: queryKeys.adminJob(id) }),
        queryClient.invalidateQueries({ queryKey: queryKeys.adminDashboard }),
        queryClient.invalidateQueries({ queryKey: ["jobs"] }),
        queryClient.invalidateQueries({ queryKey: ["job", id] }),
      ]);
    },
  });
};
