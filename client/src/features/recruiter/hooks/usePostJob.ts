import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/utils/queryKeys";
import { postJob } from "../api";

export const usePostJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postJob,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: queryKeys.recruiterJobs,
      });
      await queryClient.invalidateQueries({ queryKey: ["jobs"] });
    },
  });
};
