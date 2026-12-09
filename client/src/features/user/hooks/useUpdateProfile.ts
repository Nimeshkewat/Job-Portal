import { useMutation } from "@tanstack/react-query";
import { updateProfile } from "../api";

export const useUpdateProfile = () => {
  return useMutation({
    mutationFn: updateProfile,
  });
};
