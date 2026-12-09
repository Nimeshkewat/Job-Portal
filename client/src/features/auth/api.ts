import { api } from "@/lib/axios";
import type {
  AuthResponse,
  LoginPayload,
  MessageResponse,
  RegisterPayload,
  RegisterResponse,
  ResetPasswordPayload,
  VerifyEmailPayload,
} from "./types";

const BASE = "/auth";

export const register = async (values: RegisterPayload) => {
  const { data } = await api.post<RegisterResponse>(`${BASE}/register`, values);
  return data;
};

export const login = async (values: LoginPayload) => {
  const { data } = await api.post<AuthResponse>(`${BASE}/login`, values);
  return data;
};

export const logout = async () => {
  const { data } = await api.post<AuthResponse>(`${BASE}/logout`);
  return data;
};

export const verifyEmail = async (values: VerifyEmailPayload) => {
  const { data } = await api.post<MessageResponse>(
    `${BASE}/verify-email`,
    values,
  );
  return data;
};

export const resendOtp = async (values: { email: string }) => {
  const { data } = await api.post<MessageResponse>(
    `${BASE}/resend-otp`,
    values,
  );
  return data;
};

export const forgotPassword = async (values: { email: string }) => {
  const { data } = await api.post<MessageResponse>(
    `${BASE}/forgot-password`,
    values,
  );
  return data;
};

export const resetPassword = async (values: ResetPasswordPayload) => {
  const { data } = await api.post<MessageResponse>(
    `${BASE}/reset-password`,
    values,
  );
  return data;
};
