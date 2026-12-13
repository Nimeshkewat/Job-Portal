import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/utils/queryKeys";
import { fetchCompanyApplications } from "../api";

export const useCompanyApplications = (page: number, limit = 10) => {
  return useQuery({
    queryKey: queryKeys.companyApplications(page),
    queryFn: () => fetchCompanyApplications(page, limit),
    staleTime: 60 * 1000,
  });
};
