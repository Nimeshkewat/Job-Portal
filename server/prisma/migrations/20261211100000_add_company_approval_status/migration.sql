CREATE TYPE "CompanyApprovalStatus" AS ENUM ('pending', 'approved', 'rejected');

ALTER TABLE "Company"
ADD COLUMN "approvalStatus" "CompanyApprovalStatus" NOT NULL DEFAULT 'pending',
ADD COLUMN "reviewedAt" TIMESTAMP(3);

CREATE INDEX "Company_approvalStatus_idx" ON "Company"("approvalStatus");
