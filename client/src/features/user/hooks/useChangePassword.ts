import { useMutation } from "@tanstack/react-query";
import { updatePassword } from "../api";

export const useChangePassword = () => {
  return useMutation({ mutationFn: updatePassword });
};
