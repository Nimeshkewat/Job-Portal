import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/api-error.js";

const isRecruiter = (req: Request, _res: Response, next: NextFunction) => {
  const { role } = req.user;
  if (role !== "recruiter") {
    throw new ApiError(403, "Forbidden. You need to create recruiter account.");
  }
  next();
};

export default isRecruiter;
