import type { Pagination } from "@/types/pagination";

export type ApplicationStatus = "PENDING" | "ACCEPTED" | "REJECTED";

export interface AppliedApplication {
  id: string;
  status: ApplicationStatus;
  createdAt: string;
  job: {
    id: string;
    title: string;
    description: string;
    position: string;
    salary: number;
    location: string;
    jobType: string;
    company: {
      name: string;
      location: string;
      logoUrl: string | null;
    };
  };
}

export interface AppliedApplicationsResponse {
  success: boolean;
  applications: AppliedApplication[];
  pagination: Pagination;
}

export interface CompanyApplication {
  id: string;
  status: ApplicationStatus;
  createdAt: string;
  applicant: {
    id: string;
    fullname: string;
    email: string;
    phoneNumber: string;
    bio: string | null;
    skills: string[];
    resumeUrl: string | null;
    resumeOriginalName: string | null;
    imageUrl: string | null;
  };
  job: {
    id: string;
    title: string;
    position: string;
    location: string;
    jobType: string;
  };
}

export interface CompanyApplicationsResponse {
  success: boolean;
  applications: CompanyApplication[];
  pagination: Pagination;
}

export interface UpdateApplicationStatusResponse {
  success: boolean;
  message: string;
  application: {
    id: string;
    status: ApplicationStatus;
  };
}
