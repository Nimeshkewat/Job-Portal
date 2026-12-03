import multer from "multer";

const storage = multer.memoryStorage();
const allowedMimeTypes = ["image/jpeg", "image/webp", "image/png"];

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter(_req, file, callback) {
    if (!allowedMimeTypes.includes(file.mimetype)) {
      return callback(new Error("Invalid file type. Only JPEG, PNG, and WEBP are allowed"));
    }
    callback(null, true);
  },
});

export default upload;
