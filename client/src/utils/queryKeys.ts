export const queryKeys = {
  profile: ["profile"],
  company: ["company"],
  recruiterJobs: ["recruiterJobs"],
  jobs: (filters: object) => ["jobs", filters],
  job: (id: string) => ["job", id],
  jobApplicationStatus: (id: string) => ["jobApplicationStatus", id],
  appliedApplications: (page?: number) => ["applications", "mine", page],
  companyApplications: (page?: number) => ["applications", "company", page],
  jobApplicants: (jobId: string, page?: number) => [
    "applications",
    "job",
    jobId,
    page,
  ],
  adminDashboard: ["admin", "dashboard"] as const,
  adminUsers: (filters?: object) =>
    filters
      ? (["admin", "users", filters] as const)
      : (["admin", "users"] as const),
  adminUser: (id: string) => ["admin", "user", id] as const,
  adminCompanies: (filters?: object) =>
    filters
      ? (["admin", "companies", filters] as const)
      : (["admin", "companies"] as const),
  adminCompany: (id: string | null) => ["admin", "company", id] as const,
  adminJobs: (filters?: object) =>
    filters
      ? (["admin", "jobs", filters] as const)
      : (["admin", "jobs"] as const),
  adminJob: (id: string | null) => ["admin", "job", id] as const,
};
