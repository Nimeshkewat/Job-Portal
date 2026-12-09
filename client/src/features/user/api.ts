import { api } from "@/lib/axios";
import type {
  ProfileResponse,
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
