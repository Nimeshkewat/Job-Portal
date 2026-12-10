import { api } from "@/lib/axios";
import type {
  DeactivateAccountPayload,
  DeactivateAccountResponse,
  DeleteImageResponse,
  ProfileResponse,
  UpdatePasswordPayload,
  UpdatePasswordResponse,
  UpdateProfilePayload,
  UpdateProfileResponse,
} from "./types";

const BASE = "/users";
export const fetchProfile = async () => {
  const { data } = await api.get<ProfileResponse>(BASE);
  return data;
};

export const updateProfile = async (profile: UpdateProfilePayload) => {
  const formData = new FormData();
  formData.append("fullname", profile.fullname);
  formData.append("phoneNumber", profile.phoneNumber);
  formData.append("bio", profile.bio);
  formData.append("skills", JSON.stringify(profile.skills));
  if (profile.image) formData.append("image", profile.image);

  const { data } = await api.patch<UpdateProfileResponse>(BASE, formData);
  return data;
};

export const deleteImage = async () => {
  const { data } = await api.delete<DeleteImageResponse>(BASE);
  return data;
};

export const updatePassword = async (input: UpdatePasswordPayload) => {
  const { data } = await api.patch<UpdatePasswordResponse>(
    `${BASE}/change-password`,
    input,
  );
  return data;
};

export const deactivateAccount = async (input: DeactivateAccountPayload) => {
  const { data } = await api.patch<DeactivateAccountResponse>(
    `${BASE}/deactivate`,
    input,
  );
  return data;
};
