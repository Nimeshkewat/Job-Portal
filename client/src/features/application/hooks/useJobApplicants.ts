import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/utils/queryKeys";
import { fetchJobApplicants } from "../api";

export const useJobApplicants = (
  jobId: string,
  page: number,
  limit = 10,
  enabled = true,
) => {
  return useQuery({
    queryKey: queryKeys.jobApplicants(jobId, page),
    queryFn: () => fetchJobApplicants(jobId, page, limit),
    staleTime: 60 * 1000,
    enabled: Boolean(jobId) && enabled,
  });
};
