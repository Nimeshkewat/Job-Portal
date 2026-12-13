import { useMutation } from "@tanstack/react-query";
import { useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/utils/queryKeys";
import { applyJob } from "../api";

export const useApplyJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: applyJob,
    onSuccess: (_data, jobId) => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.jobApplicationStatus(jobId),
      });
      void queryClient.invalidateQueries({
        queryKey: ["applications", "mine"],
      });
    },
  });
};
