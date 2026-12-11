import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/api-error.js";

const isAdmin = (req: Request, _res: Response, next: NextFunction) => {
  if (req.user.role !== "admin") {
    throw new ApiError(403, "Forbidden. Admin access is required.");
  }
  next();
};

export default isAdmin;
