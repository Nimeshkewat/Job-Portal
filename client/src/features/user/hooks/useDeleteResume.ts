import { useMutation } from "@tanstack/react-query";
import { deleteResume } from "../api";

export const useDeleteResume = () => {
  return useMutation({ mutationFn: deleteResume });
};
