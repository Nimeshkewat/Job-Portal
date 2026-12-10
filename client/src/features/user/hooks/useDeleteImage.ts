import { useMutation } from "@tanstack/react-query";
import { deleteImage } from "../api";

export const useDeleteImage = () => {
  return useMutation({ mutationFn: deleteImage });
};
