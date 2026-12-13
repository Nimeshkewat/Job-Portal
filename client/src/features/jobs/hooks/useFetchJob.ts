import { queryKeys } from "@/utils/queryKeys";
import { useQuery } from "@tanstack/react-query";
import { fetchJobDetails } from "../api";

export const useFetchJob = (jobId: string) => {
  return useQuery({
    queryKey: queryKeys.job(jobId),
    queryFn: () => fetchJobDetails(jobId),
    staleTime: 5 * 60 * 1000,
    retry: false,
    enabled: !!jobId,
  });
};
