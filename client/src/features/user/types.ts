import type { User } from "@/types/user";

export interface ProfileResponse {
  success: true;
  user: Omit<User, "isBlocked" | "isDeactivated">;
}
