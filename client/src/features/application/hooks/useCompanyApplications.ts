import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/utils/queryKeys";
import { fetchCompanyApplications } from "../api";

export const useCompanyApplications = (
  page: number,
  limit = 10,
  enabled = true,
) => {
  return useQuery({
    queryKey: queryKeys.companyApplications(page),
    queryFn: () => fetchCompanyApplications(page, limit),
    staleTime: 60 * 1000,
    enabled,
  });
};
