export type AdminDashboardResponse = {
  success: boolean;
  dashboard: {
    users: {
      total: number;
      students: number;
      recruiters: number;
      blocked: number;
    };
    companies: {
      total: number;
      pending: number;
      approved: number;
      rejected: number;
    };
    jobs: { total: number };
    applications: { total: number };
    recentCompanies: {
      id: string;
      name: string;
      approvalStatus: "pending" | "approved" | "rejected";
      createdAt: string;
    }[];
    recentJobs: {
      id: string;
      title: string;
      createdAt: string;
      company: { id: string; name: string };
    }[];
  };
};
