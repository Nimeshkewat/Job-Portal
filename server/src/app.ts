import cors from "cors";
import express, { Request } from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { errorHandler } from "./middleware/error-handler.js";
import { ApiError } from "./utils/api-error.js";
import { globalLimiter } from "./middleware/rateLimiters.js";
import authRouter from "./modules/auth/authRoutes.js";
import userRouter from "./modules/user/userRoutes.js";
import companyRouter from "./modules/company/companyRoutes.js";
import jobRouter from "./modules/job/jobRoutes.js";
import applicationRouter from "./modules/application/applicationRoutes.js";
import adminRouter from "./modules/admin/adminRoutes.js";

const app = express();

app.use(helmet());
const allowedOrigin = [process.env.FRONTEND_URL as string];
app.use(cors({ origin: allowedOrigin, credentials: true }));
app.use(express.json({ limit: "5mb" }));
app.use(cookieParser());

app.get("/api/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

//* Routes
app.use("/api/v1", globalLimiter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/company", companyRouter);
app.use("/api/v1/jobs", jobRouter);
app.use("/api/v1/application", applicationRouter);
app.use("/api/v1/admin", adminRouter);

app.use((req: Request, _res, next) => {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
});

app.use(errorHandler);

export default app;
