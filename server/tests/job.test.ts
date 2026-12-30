import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import app from "../src/app.js";
import { createAccessToken } from "../src/utils/tokens.js";
import { CompanyApprovalStatus } from "../src/generated/prisma/enums.js";

const prismaMocks = vi.hoisted(() => ({
  findUser: vi.fn(),
  findCompany: vi.fn(),
  findJob: vi.fn(),
  findJobs: vi.fn(),
  countJobs: vi.fn(),
  createJob: vi.fn(),
}));

vi.mock("../src/lib/prisma.js", () => ({
  prisma: {
    user: { findUnique: prismaMocks.findUser },
    company: { findUnique: prismaMocks.findCompany },
    job: {
      findFirst: prismaMocks.findJob,
      findMany: prismaMocks.findJobs,
      count: prismaMocks.countJobs,
      create: prismaMocks.createJob,
    },
  },
}));

vi.mock("../src/config/redis.js", () => ({ redis: {} }));
vi.mock("../src/utils/mails.js", () => ({ sendMail: vi.fn() }));

const recruiterId = "recruiter-1";

const recruiterCookie = () => `accessToken=${createAccessToken(recruiterId, "recruiter")}`;

describe("job browsing and posting", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("returns the public health status", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok" });
  });

  it("returns paginated public jobs", async () => {
    prismaMocks.findJobs.mockResolvedValue([
      { id: "job-1", title: "Backend Engineer", company: { name: "Acme" } },
    ]);
    prismaMocks.countJobs.mockResolvedValue(1);

    const response = await request(app).get("/api/v1/jobs?page=1&limit=10");

    expect(response.status).toBe(200);
    expect(response.body.jobs).toHaveLength(1);
    expect(response.body.pagination).toMatchObject({
      page: 1,
      limit: 10,
      total: 1,
      hasNextPage: false,
    });
  });

  it("returns a job only when it is publicly eligible", async () => {
    prismaMocks.findJob.mockResolvedValue(null);

    const response = await request(app).get("/api/v1/jobs/missing-job");

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Job Not Found.");
  });

  it("allows an authenticated approved recruiter to post a job", async () => {
    prismaMocks.findUser.mockResolvedValue({
      id: recruiterId,
      role: "recruiter",
      isBlocked: false,
      isVerified: true,
      isDeactivated: false,
    });
    prismaMocks.findCompany.mockResolvedValue({
      id: "company-1",
      approvalStatus: CompanyApprovalStatus.approved,
    });
    prismaMocks.createJob.mockResolvedValue({
      id: "job-1",
      companyId: "company-1",
      title: "Backend Engineer",
      description: "Build APIs",
      salary: 800000,
      experience: 2,
      location: "Remote",
      jobType: "Full Time",
      position: "Engineer",
      requirements: ["Node.js"],
    });

    const response = await request(app)
      .post("/api/v1/jobs")
      .set("Cookie", recruiterCookie())
      .send({
        title: "Backend Engineer",
        description: "Build APIs",
        requirements: ["Node.js"],
        salary: 800000,
        experience: 2,
        location: "Remote",
        jobType: "Full Time",
        position: "Engineer",
      });

    expect(response.status).toBe(201);
    expect(response.body.message).toBe("Job Posted.");
    expect(prismaMocks.createJob).toHaveBeenCalledWith({
      data: expect.objectContaining({
        companyId: "company-1",
        title: "Backend Engineer",
      }),
    });
  });

  it("blocks job posting while the recruiter company is unapproved", async () => {
    prismaMocks.findUser.mockResolvedValue({
      id: recruiterId,
      role: "recruiter",
      isBlocked: false,
      isVerified: true,
      isDeactivated: false,
    });
    prismaMocks.findCompany.mockResolvedValue({
      id: "company-1",
      approvalStatus: CompanyApprovalStatus.pending,
    });

    const response = await request(app)
      .post("/api/v1/jobs")
      .set("Cookie", recruiterCookie())
      .send({
        title: "Backend Engineer",
        description: "Build APIs",
        requirements: ["Node.js"],
        salary: 800000,
        experience: 2,
        location: "Remote",
        jobType: "Full Time",
        position: "Engineer",
      });

    expect(response.status).toBe(403);
    expect(response.body.message).toBe("Your company must be approved before posting jobs.");
    expect(prismaMocks.createJob).not.toHaveBeenCalled();
  });

  it("rejects job posting for candidates", async () => {
    const candidateId = "candidate-1";
    prismaMocks.findUser.mockResolvedValue({
      id: candidateId,
      role: "student",
      isBlocked: false,
      isVerified: true,
      isDeactivated: false,
    });

    const response = await request(app)
      .post("/api/v1/jobs")
      .set("Cookie", `accessToken=${createAccessToken(candidateId, "student")}`)
      .send({
        title: "Backend Engineer",
        description: "Build APIs",
        requirements: ["Node.js"],
        salary: 800000,
        experience: 2,
        location: "Remote",
        jobType: "Full Time",
        position: "Engineer",
      });

    expect(response.status).toBe(403);
    expect(prismaMocks.findCompany).not.toHaveBeenCalled();
  });
});
