import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import app from "../src/app.js";
import { CompanyApprovalStatus } from "../src/generated/prisma/enums.js";
import { createAccessToken } from "../src/utils/tokens.js";

const prismaMocks = vi.hoisted(() => ({
  findUser: vi.fn(),
  findExistingApplication: vi.fn(),
  findJob: vi.fn(),
  createApplication: vi.fn(),
}));

vi.mock("../src/lib/prisma.js", () => ({
  prisma: {
    user: { findUnique: prismaMocks.findUser },
    application: {
      findFirst: prismaMocks.findExistingApplication,
      create: prismaMocks.createApplication,
    },
    job: { findFirst: prismaMocks.findJob },
  },
}));

vi.mock("../src/config/redis.js", () => ({ redis: {} }));
vi.mock("../src/utils/mails.js", () => ({ sendMail: vi.fn() }));

const candidateId = "candidate-1";
const jobId = "job-1";

describe("job application submission", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    prismaMocks.findUser.mockResolvedValue({
      id: candidateId,
      role: "student",
      isBlocked: false,
      isVerified: true,
      isDeactivated: false,
    });
    prismaMocks.findExistingApplication.mockResolvedValue(null);
    prismaMocks.findJob.mockResolvedValue({ id: jobId });
  });

  it("creates an application for an authenticated candidate and eligible job", async () => {
    prismaMocks.createApplication.mockResolvedValue({
      id: "application-1",
      jobId,
      applicantId: candidateId,
      status: "PENDING",
      createdAt: new Date("2026-01-01T00:00:00.000Z"),
      updatedAt: new Date("2026-01-01T00:00:00.000Z"),
    });

    const response = await request(app)
      .post(`/api/v1/application/${jobId}`)
      .set("Cookie", `accessToken=${createAccessToken(candidateId, "student")}`);

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({
      success: true,
      message: "Job Applied Successfully.",
      application: { id: "application-1", jobId, applicantId: candidateId },
    });
    expect(prismaMocks.findJob).toHaveBeenCalledWith({
      where: {
        id: jobId,
        company: {
          is: {
            user: {
              is: {
                isBlocked: false,
                isDeactivated: false,
                isVerified: true,
              },
            },
            approvalStatus: CompanyApprovalStatus.approved,
          },
        },
      },
      select: { id: true },
    });
    expect(prismaMocks.createApplication).toHaveBeenCalledWith({
      data: { jobId, applicantId: candidateId },
    });
  });

  it("rejects a request without an access token", async () => {
    const response = await request(app).post(`/api/v1/application/${jobId}`);

    expect(response.status).toBe(401);
    expect(response.body).toMatchObject({
      success: false,
      message: "Invalid Access Token.",
    });
    expect(prismaMocks.findUser).not.toHaveBeenCalled();
  });

  it("rejects recruiters applying as candidates", async () => {
    prismaMocks.findUser.mockResolvedValue({
      id: candidateId,
      role: "recruiter",
      isBlocked: false,
      isVerified: true,
      isDeactivated: false,
    });

    const response = await request(app)
      .post(`/api/v1/application/${jobId}`)
      .set("Cookie", `accessToken=${createAccessToken(candidateId, "recruiter")}`);

    expect(response.status).toBe(403);
    expect(response.body.message).toBe("Only candidates can apply for jobs.");
    expect(prismaMocks.createApplication).not.toHaveBeenCalled();
  });

  it("rejects a duplicate application", async () => {
    prismaMocks.findExistingApplication.mockResolvedValue({ id: "existing-application" });

    const response = await request(app)
      .post(`/api/v1/application/${jobId}`)
      .set("Cookie", `accessToken=${createAccessToken(candidateId, "student")}`);

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("You have already applied for this job.");
    expect(prismaMocks.createApplication).not.toHaveBeenCalled();
  });

  it("rejects applications to jobs that are not eligible", async () => {
    prismaMocks.findJob.mockResolvedValue(null);

    const response = await request(app)
      .post(`/api/v1/application/${jobId}`)
      .set("Cookie", `accessToken=${createAccessToken(candidateId, "student")}`);

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Job Not Found.");
    expect(prismaMocks.createApplication).not.toHaveBeenCalled();
  });
});
