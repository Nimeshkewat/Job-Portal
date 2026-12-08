import { useMutation } from "@tanstack/react-query";
import { verifyEmail } from "../api";

export const useVerifyEmail = () => {
  return useMutation({ mutationFn: verifyEmail });
};
