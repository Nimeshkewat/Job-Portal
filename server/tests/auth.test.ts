import crypto from "node:crypto";
import request from "supertest";
import bcrypt from "bcryptjs";
import { beforeEach, describe, expect, it, vi } from "vitest";
import app from "../src/app.js";

const prismaMocks = vi.hoisted(() => ({
  findUnique: vi.fn(),
  createUser: vi.fn(),
  updateUser: vi.fn(),
  updateManyUser: vi.fn(),
  deleteUser: vi.fn(),
  findFirstUser: vi.fn(),
}));

const redisMocks = vi.hoisted(() => ({
  get: vi.fn(),
  set: vi.fn(),
  del: vi.fn(),
}));

const mailMocks = vi.hoisted(() => ({
  sendMail: vi.fn(),
}));

vi.mock("../src/lib/prisma.js", () => ({
  prisma: {
    user: {
      findUnique: prismaMocks.findUnique,
      create: prismaMocks.createUser,
      update: prismaMocks.updateUser,
      updateMany: prismaMocks.updateManyUser,
      delete: prismaMocks.deleteUser,
      findFirst: prismaMocks.findFirstUser,
    },
  },
}));

vi.mock("../src/config/redis.js", () => ({ redis: redisMocks }));
vi.mock("../src/utils/mails.js", () => ({ sendMail: mailMocks.sendMail }));

describe("authentication", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("rejects registration payloads with invalid fields", async () => {
    const response = await request(app).post("/api/v1/auth/register").send({
      fullname: "",
      email: "not-an-email",
      password: "short",
      phoneNumber: "123",
      role: "admin",
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Validation Failed");
    expect(prismaMocks.findUnique).not.toHaveBeenCalled();
  });

  it("registers a new unverified account and stores an OTP", async () => {
    prismaMocks.findUnique.mockResolvedValue(null);
    prismaMocks.createUser.mockResolvedValue({
      id: "user-1",
      fullname: "Test Candidate",
      email: "candidate@example.com",
      phoneNumber: "+919876543210",
      role: "student",
      createdAt: new Date("2026-01-01T00:00:00.000Z"),
    });
    redisMocks.set.mockResolvedValue("OK");
    mailMocks.sendMail.mockResolvedValue(undefined);

    const response = await request(app).post("/api/v1/auth/register").send({
      fullname: "Test Candidate",
      email: "candidate@example.com",
      password: "Password123!",
      phoneNumber: "+919876543210",
      role: "student",
    });

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({
      success: true,
      message: "Registration successful.",
      user: { id: "user-1", email: "candidate@example.com", role: "student" },
    });
    expect(prismaMocks.createUser).toHaveBeenCalledOnce();
    expect(redisMocks.set).toHaveBeenCalledWith("otp:candidate@example.com", expect.any(String), {
      EX: 300,
    });
    expect(mailMocks.sendMail).toHaveBeenCalledOnce();
  });

  it("rejects duplicate registration", async () => {
    prismaMocks.findUnique.mockResolvedValue({ email: "candidate@example.com" });

    const response = await request(app).post("/api/v1/auth/register").send({
      fullname: "Test Candidate",
      email: "candidate@example.com",
      password: "Password123!",
      phoneNumber: "+919876543210",
      role: "student",
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("User Already Exist.");
  });

  it("logs in a verified account and sets auth cookies", async () => {
    const password = await bcrypt.hash("Password123!", 4);
    prismaMocks.findUnique.mockResolvedValue({
      id: "user-1",
      fullname: "Test Candidate",
      email: "candidate@example.com",
      password,
      role: "student",
      isVerified: true,
      isBlocked: false,
      isDeactivated: false,
    });
    prismaMocks.updateUser.mockResolvedValue({});

    const response = await request(app).post("/api/v1/auth/login").send({
      email: "candidate@example.com",
      password: "Password123!",
    });

    expect(response.status).toBe(200);
    expect(response.headers["set-cookie"]).toBeDefined();
    expect(response.body).toMatchObject({
      success: true,
      message: "Login Successfully.",
      user: { id: "user-1", email: "candidate@example.com", role: "student" },
    });
  });

  it("rejects login for an unverified account", async () => {
    const password = await bcrypt.hash("Password123!", 4);
    prismaMocks.findUnique.mockResolvedValue({
      id: "user-1",
      fullname: "Test Candidate",
      email: "candidate@example.com",
      password,
      role: "student",
      isVerified: false,
      isBlocked: false,
      isDeactivated: false,
    });

    const response = await request(app).post("/api/v1/auth/login").send({
      email: "candidate@example.com",
      password: "Password123!",
    });

    expect(response.status).toBe(403);
    expect(response.body.message).toBe("Please verify your email before login.");
  });

  it("verifies email with the matching OTP", async () => {
    const otp = "123456";
    const hash = crypto.createHash("sha256").update(otp).digest("hex");
    redisMocks.get.mockResolvedValue(hash);
    prismaMocks.updateUser.mockResolvedValue({
      id: "user-1",
      email: "candidate@example.com",
      isVerified: true,
    });
    redisMocks.del.mockResolvedValue(1);

    const response = await request(app).post("/api/v1/auth/verify-email").send({
      email: "candidate@example.com",
      otp,
    });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Email Verified Successfully.");
    expect(prismaMocks.updateUser).toHaveBeenCalledWith({
      where: { email: "candidate@example.com" },
      data: { isVerified: true },
      select: { id: true, email: true, isVerified: true },
    });
  });
});
