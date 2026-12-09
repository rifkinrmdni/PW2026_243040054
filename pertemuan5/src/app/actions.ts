"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasourceUrl: process.env.DATABASE_URL,
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export async function getNotes(category?: string) {
  return prisma.note.findMany({
    where:
      category && category !== "Semua" && category !== "ALL"
        ? { category }
        : undefined,
    orderBy: { createdAt: "desc" },
  });
}

export async function createNote(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const rawCategory = String(formData.get("category") ?? "").trim();
  const category = rawCategory.length > 0 ? rawCategory : "Umum";

  if (!title || !content) return;

  await prisma.note.create({
    data: {
      title,
      content,
      category,
    },
  });

  revalidatePath("/");
}

export async function updateNote(id: string, formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const rawCategory = String(formData.get("category") ?? "").trim();
  const category = rawCategory.length > 0 ? rawCategory : "Umum";

  if (!id || !title || !content) return;

  await prisma.note.update({
    where: { id },
    data: {
      title,
      content,
      category,
    },
  });

  revalidatePath("/");
}

export async function deleteNote(id: string) {
  if (!id) return;

  await prisma.note.delete({
    where: { id },
  });

  revalidatePath("/");
}
