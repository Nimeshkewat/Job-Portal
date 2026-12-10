import { useMutation } from "@tanstack/react-query";
import { deactivateAccount } from "../api";

export const useDeactivateAccount = () => {
  return useMutation({ mutationFn: deactivateAccount });
};
