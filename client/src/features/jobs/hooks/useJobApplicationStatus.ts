import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/utils/queryKeys";
import { fetchJobApplicationStatus } from "../api";

export const useJobApplicationStatus = (jobId: string, enabled: boolean) => {
  return useQuery({
    queryKey: queryKeys.jobApplicationStatus(jobId),
    queryFn: () => fetchJobApplicationStatus(jobId),
    enabled: Boolean(jobId) && enabled,
    retry: false,
  });
};
