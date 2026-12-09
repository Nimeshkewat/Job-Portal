import { useQuery } from "@tanstack/react-query";
import { fetchProfile } from "../api";
import { queryKeys } from "@/utils/queryKeys";

export const useProfile = () => {
  return useQuery({
    queryKey: queryKeys.profile,
    queryFn: fetchProfile,
    retry: false,
  });
};
