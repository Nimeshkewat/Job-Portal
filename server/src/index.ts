import "dotenv/config";
import app from "./app.js";
import connectCloudinary from "./config/cloudinary.js";
import { connectRedis } from "./config/redis.js";

const port = Number(process.env.PORT ?? 3000);
connectCloudinary();
await connectRedis();

app.listen(port, () => {
  console.log(`API server listening on port ${port}`);
});
