export type CompanyApprovalStatus = "pending" | "approved" | "rejected";

export interface Company {
  id: string;
  name: string;
  location: string;
  description: string | null;
  website: string | null;
  logoUrl: string | null;
  approvalStatus: CompanyApprovalStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CompanyResponse {
  success: boolean;
  company: Company;
}

export interface CompanyPayload {
  name: string;
  location: string;
}

export interface CompanyUpdatePayload extends CompanyPayload {
  website: string;
  description: string;
  logo?: File;
}

export interface JobPayload {
  title: string;
  description: string;
  requirements: string[];
  salary: number;
  experience: number;
  location: string;
  jobType: string;
  position: string;
}

export interface JobPostResponse {
  success: boolean;
  message: string;
  job: RecruiterJob;
}

export interface RecruiterJob extends JobPayload {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface RecruiterJobsResponse {
  success: boolean;
  jobs: RecruiterJob[];
}
