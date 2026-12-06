import multer from "multer";
import { ApiError } from "../utils/api-error.js";

const uploadResume = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
  },
  fileFilter(_req, file, callback) {
    if (file.mimetype !== "application/pdf") {
      return callback(new ApiError(400, "Invalid file type. Only PDF resumes are allowed."));
    }
    callback(null, true);
  },
});

export default uploadResume;
