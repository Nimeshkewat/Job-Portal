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

export interface UpdatePasswordPayload {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface UpdatePasswordResponse {
  success: boolean;
  message: string;
}

export interface ResumeResponse {
  success: boolean;
  message: string;
  user: {
    id: string;
    resumeUrl: string | null;
    resumeOriginalName: string | null;
  };
}

export interface DeactivateAccountPayload {
  password: string;
}

export type DeactivateAccountResponse = UpdatePasswordResponse;
export type DeleteImageResponse = UpdatePasswordResponse;
