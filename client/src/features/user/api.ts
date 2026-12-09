import { api } from "@/lib/axios";
import type { ProfileResponse } from "./types";

const BASE = "/users";
export const fetchProfile = async () => {
  const { data } = await api.get<ProfileResponse>(BASE);
  return data;
};
