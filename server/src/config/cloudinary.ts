import { v2 as cloudinary } from "cloudinary";
import { ApiError } from "../utils/api-error.js";

const connectCloudinary = () => {
  const cloud_name = process.env.CLOUDINARY_CLOUD_NAME;
  const api_key = process.env.CLOUDINARY_API_KEY;
  const api_secret = process.env.CLOUDINARY_API_SECRET;

  if (!cloud_name || !api_key || !api_secret) {
    throw new ApiError(500, "Missing CLOUDINARY environment variable.");
  }

  cloudinary.config({
    cloud_name,
    api_key,
    api_secret,
  });
};

export default connectCloudinary;
