import { createClient } from "redis";
import { ApiError } from "../utils/api-error.js";

const url = process.env.REDIS_URL;
if (!url) throw new ApiError(500, "Missing REDIS environment variable.");

export const redis = createClient({ url });

redis.on("error", (error) => {
  console.log(`Redis connection error: ${error}`);
});

export const connectRedis = async () => {
  await redis.connect();
};
