import { useMutation } from "@tanstack/react-query";
import { resendOtp } from "../api";

export const useResendOtp = () => {
  return useMutation({ mutationFn: resendOtp });
};
