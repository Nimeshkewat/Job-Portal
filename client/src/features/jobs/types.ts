export interface Job {
  id: string;
  title: string;
  description: string;
  requirements: string[];
  location: string;
  position: string;
  jobType: string;
  salary: number;
  experience: number;
  createdAt: string;
  updatedAt: string;
  company: {
    name: string;
    location: string;
    logoUrl?: string | null;
    description?: string | null;
    website?: string | null;
  };
}

export interface JobsResponse {
  success: boolean;
  jobs: Job[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

export interface JobDetailsResponse {
  success: boolean;
  job: Job;
}

export interface JobsQuery {
  page?: number;
  limit?: number;
  search?: string;
  location?: string;
  jobType?: string;
  position?: string;
  salary?: number;
  experience?: number;
}

export interface ApplyJobResponse {
  success: boolean;
  message: string;
  application: {
    id: string;
    status: "PENDING" | "ACCEPTED" | "REJECTED";
    createdAt: string;
  };
}

export interface JobApplicationStatusResponse {
  success: boolean;
  application: {
    id: string;
    status: "PENDING" | "ACCEPTED" | "REJECTED";
    createdAt: string;
  } | null;
}
