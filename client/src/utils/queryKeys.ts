export const queryKeys = {
  profile: ["profile"],
  company: ["company"],
  recruiterJobs: ["recruiterJobs"],
  jobs: (filters: object) => ["jobs", filters],
  job: (id: string) => ["job", id],
  jobApplicationStatus: (id: string) => ["jobApplicationStatus", id],
  appliedApplications: (page?: number) => ["applications", "mine", page],
  companyApplications: (page?: number) => ["applications", "company", page],
};
