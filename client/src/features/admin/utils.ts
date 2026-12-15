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
