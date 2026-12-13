import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateApplicationStatus } from "../api";

export const useUpdateApplicationStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateApplicationStatus,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["applications", "company"] }),
  });
};
