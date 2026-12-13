import { useMutation } from "@tanstack/react-query";
import { uploadResume } from "../api";

export const useUploadResume = () => {
  return useMutation({ mutationFn: uploadResume });
};
