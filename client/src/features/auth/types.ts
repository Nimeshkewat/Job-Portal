import type { Role, User } from "@/types/user";

export interface RegisterPayload {
  fullname: string;
  email: string;
  password: string;
  phoneNumber: string;
  role: Role;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface VerifyEmailPayload {
  email: string;
  otp: string;
}

export interface ResetPasswordPayload {
  rawResetToken: string;
  newPassword: string;
  confirmPassword: string;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  user: Pick<
    User,
    "id" | "fullname" | "email" | "phoneNumber" | "role" | "createdAt"
  >;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: {
    id: string;
    fullname: string;
    email: string;
    role: "student" | "recruiter" | "admin";
  };
}

export interface MessageResponse {
  success: boolean;
  message: string;
}
