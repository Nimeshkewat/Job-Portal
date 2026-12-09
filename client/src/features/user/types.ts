import type { User } from "@/types/user";

export interface ProfileResponse {
  success: true;
  user: Omit<User, "isBlocked" | "isDeactivated">;
}

export interface UpdateProfileResponse {
  success: boolean;
  message: string;
  user: Omit<User, "isBlocked" | "isDeactivated" | "updatedAt" | "password">;
}

export interface UpdateProfilePayload {
  fullname: string;
  phoneNumber: string;
  bio: string;
  skills: string[];
  image?: File;
}
