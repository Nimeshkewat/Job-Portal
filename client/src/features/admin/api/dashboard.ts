import { api } from "@/lib/axios";
import type { AdminDashboardResponse } from "../types/dashboard";

//* DASHBOARD
export const fetchAdminDashboard = async () => {
  const { data } = await api.get<AdminDashboardResponse>("/admin/dashboard");
  return data.dashboard;
};
