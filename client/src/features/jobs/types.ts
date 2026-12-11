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
  company: {
    name: string;
    location: string;
    logoUrl?: string | null;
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
