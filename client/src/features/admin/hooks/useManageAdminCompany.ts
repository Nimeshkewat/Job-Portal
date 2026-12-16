import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/utils/queryKeys";
import { approveCompany, rejectCompany } from "../api/companies";

export const useManageAdminCompany = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      action,
    }: {
      id: string;
      action: "approve" | "reject";
    }) => (action === "approve" ? approveCompany(id) : rejectCompany(id)),
    onSuccess: async (_response, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.adminCompanies() }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.adminCompany(variables.id),
        }),
        queryClient.invalidateQueries({ queryKey: queryKeys.adminDashboard }),
      ]);
    },
  });
};
