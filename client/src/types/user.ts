export type Role = "student" | "recruiter" | "admin";

export interface User {
  id: string;
  fullname: string;
  email: string;
  password: string;
  phoneNumber: string;
  role: string;
  isBlocked: boolean;
  isVerified: boolean;
  isDeactivated: boolean;
  bio?: string;
  skills: string[];
  resumeUrl?: string | null;
  resumeOriginalName?: string | null;
  imageUrl: string;
  createdAt: string;
  updatedAt: string;
}
