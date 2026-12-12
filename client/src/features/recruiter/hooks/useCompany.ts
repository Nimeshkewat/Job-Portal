import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/utils/queryKeys";
import { createCompany, fetchCompany } from "../api";

export const useCompany = () =>
  useQuery({
    queryKey: queryKeys.company,
    queryFn: fetchCompany,
    retry: false,
  });

export const useCreateCompany = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCompany,
    onSuccess: async (response) => {
      queryClient.setQueryData(queryKeys.company, response.company);
      await queryClient.invalidateQueries({ queryKey: queryKeys.company });
    },
  });
};
