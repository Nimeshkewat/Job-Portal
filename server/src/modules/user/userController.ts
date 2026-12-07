import { Request, Response } from "express";
import { prisma } from "../../lib/prisma.js";
import { ApiError } from "../../utils/api-error.js";
import { v2 as cloudinary, UploadApiResponse } from "cloudinary";
import uploadImage from "../../utils/uploadImage.js";
import bcrypt from "bcryptjs";
import { accessCookieOption, refreshCookieOption } from "../../utils/tokens.js";
import { randomUUID } from "node:crypto";

export const fetchProfile = async (req: Request, res: Response) => {
  const { userId } = req.user;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      fullname: true,
      email: true,
      phoneNumber: true,
      role: true,
      isVerified: true,
      bio: true,
      skills: true,
      resumeUrl: true,
      resumeOriginalName: true,
      imageUrl: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!user) throw new ApiError(404, "User Not Found.");
  res.status(200).json({ success: true, user: user });
};

export const updateProfile = async (req: Request, res: Response) => {
  const { userId } = req.user;
  const { fullname, phoneNumber, bio, skills } = req.body;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      fullname: true,
      phoneNumber: true,
      bio: true,
      skills: true,
      imagePublicId: true,
    },
  });

  if (!user) throw new ApiError(404, "User Not Found.");

  let imageUrl: string | undefined;
  let imagePublicId: string | undefined;

  if (req.file?.buffer) {
    if (user.imagePublicId) {
      await cloudinary.uploader.destroy(user.imagePublicId);
    }

    const result = await uploadImage(req.file.buffer, {
      folder: "Job-Portal-Avatars",
      type: "avatar",
    });

    imageUrl = result.secure_url;
    imagePublicId = result.public_id;
  }

  let parsedSkills: string[] | undefined;
  if (typeof skills === "string") {
    try {
      const parsed = JSON.parse(skills);
      parsedSkills = Array.isArray(parsed)
        ? parsed
        : skills
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
    } catch {
      parsedSkills = skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    }
  } else if (Array.isArray(skills)) {
    parsedSkills = skills;
  }

  const updatedUser = await prisma.user.update({
    where: { id: user.id },
    data: {
      ...(imageUrl && { imageUrl, imagePublicId }),
      fullname: fullname ?? user.fullname,
      phoneNumber: phoneNumber ?? user.phoneNumber,
      bio: bio ?? user.bio,
      skills: parsedSkills ?? user.skills,
    },
    select: {
      id: true,
      fullname: true,
      email: true,
      phoneNumber: true,
      role: true,
      bio: true,
      skills: true,
      imageUrl: true,
      resumeOriginalName: true,
    },
  });

  res.status(200).json({
    success: true,
    message: "Profile Updated Successfully.",
    user: updatedUser,
  });
};

export const updatePassword = async (req: Request, res: Response) => {
  const { oldPassword, newPassword } = req.body;
  const { userId } = req.user;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, password: true },
  });
  if (!user) throw new ApiError(404, "User Not Found.");

  const isMatch = await bcrypt.compare(oldPassword, user.password);
  if (!isMatch) throw new ApiError(400, "Old password is incorrect.");

  const hashedPassword = await bcrypt.hash(newPassword, 10);
  await prisma.user.update({
    where: { id: user.id },
    data: {
      password: hashedPassword,
      refreshToken: null,
      refreshTokenExpiresAt: null,
    },
  });

  res
    .clearCookie("accessToken", accessCookieOption())
    .clearCookie("refreshToken", refreshCookieOption())
    .status(200)
    .json({ success: true, message: "Password updated successfully." });
};

export const deleteImage = async (req: Request, res: Response) => {
  const { userId } = req.user;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, imagePublicId: true },
  });

  if (!user) throw new ApiError(404, "User Not Found.");
  if (!user.imagePublicId) throw new ApiError(400, "No profile image to remove.");

  const { result } = await cloudinary.uploader.destroy(user.imagePublicId);
  if (result !== "ok" && result !== "not found") {
    throw new ApiError(500, "Failed to delete image from cloud storage.");
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { imageUrl: null, imagePublicId: null },
  });

  res.status(200).json({ success: true, message: "Image Removed." });
};

export const uploadResume = async (req: Request, res: Response) => {
  const userId = req.user?.userId;

  const file = req.file;
  if (!file?.buffer) throw new ApiError(400, "Resume PDF is required.");
  if (file.mimetype !== "application/pdf") {
    throw new ApiError(400, "Only PDF files are allowed.");
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, resumePublicId: true },
  });
  if (!user) throw new ApiError(404, "User Not Found.");

  const uploadResult = await new Promise<UploadApiResponse>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        resource_type: "raw",
        folder: "Job-Portal-Resumes",
        public_id: `${userId}-${randomUUID()}.pdf`,
      },
      (error, result) => {
        if (error) return reject(new ApiError(502, error.message || "Cloud upload failed."));
        if (!result) return reject(new ApiError(500, "Resume upload failed."));
        resolve(result);
      },
    );
    stream.end(file.buffer);
  });

  let updatedUser;
  try {
    updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: {
        resumeUrl: uploadResult.secure_url,
        resumePublicId: uploadResult.public_id,
        resumeOriginalName: file.originalname,
      },
      select: {
        id: true,
        resumeUrl: true,
        resumeOriginalName: true,
      },
    });
  } catch (dbError) {
    await cloudinary.uploader
      .destroy(uploadResult.public_id, { resource_type: "raw" })
      .catch((err) => console.error("Rollback failed for Cloudinary file:", err));
    throw dbError;
  }

  if (user.resumePublicId) {
    try {
      const { result } = await cloudinary.uploader.destroy(user.resumePublicId, {
        resource_type: "raw",
      });
      if (result !== "ok" && result !== "not found") {
        console.warn(`Unexpected Cloudinary destroy result for ${user.resumePublicId}: ${result}`);
      }
    } catch (cleanupError) {
      console.error("Failed to remove previous resume from Cloudinary:", cleanupError);
    }
  }

  return res.status(200).json({
    success: true,
    message: "Resume uploaded successfully.",
    user: updatedUser,
  });
};

export const deleteResume = async (req: Request, res: Response) => {
  const { userId } = req.user;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, resumePublicId: true },
  });

  if (!user) throw new ApiError(404, "User Not Found.");
  if (!user.resumePublicId) throw new ApiError(400, "Resume not found.");

  const updatedUser = await prisma.user.update({
    where: { id: user.id },
    data: { resumeUrl: null, resumeOriginalName: null, resumePublicId: null },
    select: { id: true, resumeUrl: true, resumeOriginalName: true },
  });

  await cloudinary.uploader.destroy(user.resumePublicId, { resource_type: "raw" });
  res.status(200).json({ success: true, message: "Resume Removed.", user: updatedUser });
};

export const deactivateAccount = async (req: Request, res: Response) => {
  const { userId } = req.user;
  const { password } = req.body;
  if (typeof password !== "string" || password.length === 0) {
    throw new ApiError(400, "Password is required.");
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, isDeactivated: true, password: true },
  });
  if (!user) throw new ApiError(404, "User Not Found.");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new ApiError(401, "Incorrect Password.");

  await prisma.user.update({
    where: { id: user.id },
    data: { isDeactivated: true, refreshToken: null, refreshTokenExpiresAt: null },
  });

  res
    .clearCookie("accessToken", accessCookieOption())
    .clearCookie("refreshToken", refreshCookieOption())
    .status(200)
    .json({
      success: true,
      message: "Account deactivated successfully. Log in anytime to reactivate.",
    });
};
