import { useMutation, useQueryClient } from "@tanstack/react-query";
import { blockUser, unblockUser } from "../api";

export const useManageAdminUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      action,
    }: {
      id: string;
      action: "block" | "unblock";
    }) => (action === "block" ? blockUser(id) : unblockUser(id)),
    onSuccess: async (_response, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["admin", "users"] }),
        queryClient.invalidateQueries({
          queryKey: ["admin", "user", variables.id],
        }),
        queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] }),
      ]);
    },
  });
};
