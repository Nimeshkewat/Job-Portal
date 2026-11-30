import type { Request, Response } from "express";
import { prisma } from "../../lib/prisma.js";
import bcrypt from "bcryptjs";
import { ApiError } from "../../utils/api-error.js";

export const register = async (req: Request, res: Response) => {
  const { fullname, email, password, phoneNumber, role } = req.body;

  const existingUser = await prisma.user.findUnique({
    where: { email },
    select: { email: true },
  });
  if (existingUser) {
    throw new ApiError(400, "User Already Exist.");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      fullname,
      email,
      password: hashedPassword,
      phoneNumber,
      role,
    },
    select: {
      id: true,
      fullname: true,
      email: true,
      phoneNumber: true,
      role: true,
      createdAt: true,
    },
  });

  res.status(201).json({
    success: true,
    message: "Registration successful.",
    user,
  });
};
