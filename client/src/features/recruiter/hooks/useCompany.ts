import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/utils/queryKeys";
import {
  createCompany,
  deleteCompany,
  fetchCompany,
  updateCompany,
} from "../api";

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

export const useUpdateCompany = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCompany,
    onSuccess: async (response) => {
      queryClient.setQueryData(queryKeys.company, response.company);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.company }),
        queryClient.invalidateQueries({ queryKey: ["jobs"] }),
      ]);
    },
  });
};

export const useDeleteCompany = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCompany,
    onSuccess: async () => {
      queryClient.setQueryData(queryKeys.company, null);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.company }),
        queryClient.invalidateQueries({ queryKey: queryKeys.recruiterJobs }),
        queryClient.invalidateQueries({
          queryKey: ["applications", "company"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["applications", "job"],
        }),
        queryClient.invalidateQueries({ queryKey: ["jobs"] }),
      ]);
    },
  });
};
