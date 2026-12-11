import { useQuery } from "@tanstack/react-query";
import { fetchJobs } from "../api";
import type { JobsQuery } from "../types";
import { queryKeys } from "@/utils/queryKeys";

export const useFetchJobs = (query: JobsQuery) => {
  return useQuery({
    queryKey: queryKeys.jobs(query),
    queryFn: () => fetchJobs(query),
    staleTime: 5 * 60 * 1000,
  });
};
