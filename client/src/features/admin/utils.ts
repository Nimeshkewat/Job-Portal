import type { AdminCompanyApprovalStatus } from "./types/companies";

export function getAdminUserStatus(user: {
  isBlocked: boolean;
  isDeactivated: boolean;
}) {
  if (user.isBlocked) {
    return { label: "Blocked", className: "bg-danger-soft text-danger" };
  }
  if (user.isDeactivated) {
    return {
      label: "Deactivated",
      className: "bg-muted text-muted-foreground",
    };
  }
  return { label: "Active", className: "bg-success-soft text-success" };
}

export function getAdminCompanyStatus(status: AdminCompanyApprovalStatus) {
  if (status === "approved") {
    return { label: "Approved", className: "bg-success-soft text-success" };
  }
  if (status === "rejected") {
    return { label: "Rejected", className: "bg-danger-soft text-danger" };
  }
  return { label: "Pending", className: "bg-primary-soft text-primary" };
}
