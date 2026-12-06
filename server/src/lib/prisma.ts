import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "../generated/prisma/client.js";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is required to initialize Prisma.");
}

const adapter = new PrismaNeon({ connectionString });
export const prisma = new PrismaClient({
  adapter,
  omit: {
    user: {
      refreshToken: true,
      refreshTokenExpiresAt: true,
      resetPasswordToken: true,
      resetPasswordTokenExpiresAt: true,
      imagePublicId: true,
      resumePublicId: true,
      password: true,
      isBlocked: true,
      isDeactivated: true,
      isVerified: true,
    },
    company: { logoUrlPublicId: true },
  },
});
