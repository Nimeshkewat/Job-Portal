import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/utils/queryKeys";
import { fetchRecruiterJobs } from "../api";

export const useRecruiterJobs = () =>
  useQuery({
    queryKey: queryKeys.recruiterJobs,
    queryFn: fetchRecruiterJobs,
    retry: false,
  });
