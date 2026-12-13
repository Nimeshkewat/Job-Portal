import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/utils/queryKeys";
import { fetchAppliedApplications } from "../api";

export const useAppliedApplications = (page: number, limit = 10) => {
  return useQuery({
    queryKey: queryKeys.appliedApplications(page),
    queryFn: () => fetchAppliedApplications(page, limit),
    staleTime: 60 * 1000,
  });
};
