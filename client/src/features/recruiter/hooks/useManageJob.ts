import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/utils/queryKeys";
import { deleteRecruiterJob, updateRecruiterJob } from "../api";

export const useUpdateRecruiterJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateRecruiterJob,
    onSuccess: async (_response, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.recruiterJobs }),
        queryClient.invalidateQueries({ queryKey: ["jobs"] }),
        queryClient.invalidateQueries({
          queryKey: ["job", variables.jobId],
        }),
      ]);
    },
  });
};

export const useDeleteRecruiterJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteRecruiterJob,
    onSuccess: async (_response, jobId) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.recruiterJobs }),
        queryClient.invalidateQueries({ queryKey: ["jobs"] }),
        queryClient.invalidateQueries({ queryKey: ["job", jobId] }),
      ]);
    },
  });
};
