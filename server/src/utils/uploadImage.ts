import { v2 as cloudinary, UploadApiResponse } from "cloudinary";
import { ApiError } from "./api-error.js";

interface UploadOptions {
  folder?: string;
  type?: "avatar" | "" | "";
}

const uploadImage = async (buffer: Buffer, options: UploadOptions): Promise<UploadApiResponse> => {
  return new Promise((resolve, reject) => {
    if (!buffer || buffer.length === 0) {
      return reject(new ApiError(400, "No file buffer found on the request object."));
    }

    const stream = cloudinary.uploader.upload_stream(
      { folder: options.folder || "general" },
      (error, result) => {
        if (error) {
          return reject(error);
        }
        if (!result) {
          return reject(new ApiError(500, "Cloudinary upload failed with no result."));
        }
        resolve(result);
      },
    );
    stream.end(buffer);
  });
};

export default uploadImage;
