import { PrismaClient } from "@prisma/client";

// Pola Singleton agar koneksi database tidak menumpuk saat hot-reload Next.js
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
