-- CreateTable
CREATE TABLE "RoastlyUser" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "RoastlyUser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Roast" (
    "id" TEXT NOT NULL,
    "resumeHash" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "jobTitle" TEXT NOT NULL,
    "experienceYears" DOUBLE PRECISION NOT NULL,
    "roastScore" DOUBLE PRECISION NOT NULL,
    "careerStatus" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "survivalTip" TEXT NOT NULL,
    "categories" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "roastlyUserId" TEXT NOT NULL,

    CONSTRAINT "Roast_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "RoastlyUser_email_key" ON "RoastlyUser"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Roast_roastlyUserId_resumeHash_key" ON "Roast"("roastlyUserId", "resumeHash");

-- AddForeignKey
ALTER TABLE "Roast" ADD CONSTRAINT "Roast_roastlyUserId_fkey" FOREIGN KEY ("roastlyUserId") REFERENCES "RoastlyUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;
