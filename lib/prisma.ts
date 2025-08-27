// lib/prisma.ts

import { PrismaClient } from "@prisma/client";

// Create an instance of PrismaClient
const prisma = new PrismaClient();

// Export the Prisma Client instance for use in your application
export default prisma;
