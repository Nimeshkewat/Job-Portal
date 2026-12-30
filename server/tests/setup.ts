import { config } from "dotenv";

config({ path: ".env.test" });
process.env.NODE_ENV = "test";
process.env.ACCESS_SECRET ||= "vitest-access-secret";
process.env.REFRESH_SECRET ||= "vitest-refresh-secret";
