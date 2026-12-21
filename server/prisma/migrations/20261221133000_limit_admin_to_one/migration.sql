CREATE UNIQUE INDEX "User_single_admin"
ON "User" ("role")
WHERE "role" = 'admin';
