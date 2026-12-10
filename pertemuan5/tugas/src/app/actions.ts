"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// 1. READ + SEARCH: Mengambil seluruh tugas atau mencari berdasarkan kata kunci (contains)
export async function getTasks(keyword?: string) {
  const query = String(keyword || "").trim();

  return await prisma.task.findMany({
    where: query
      ? {
          OR: [
            { title: { contains: query, mode: "insensitive" } },
            { course: { contains: query, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: { createdAt: "desc" },
  });
}

// 2. CREATE: Menambahkan tugas baru ke database
export async function createTask(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const course = String(formData.get("course") || "").trim();

  // Validasi input kosong
  if (!title || !course) return;

  await prisma.task.create({
    data: {
      title,
      course,
    },
  });

  revalidatePath("/");
}

// 3. UPDATE: Memperbarui judul, mata kuliah, dan status selesai tugas berdasarkan ID
export async function updateTask(formData: FormData) {
  const id = Number(formData.get("id"));
  const title = String(formData.get("title") || "").trim();
  const course = String(formData.get("course") || "").trim();
  const isDone = formData.get("isDone") === "on";

  // Validasi ID dan input kosong
  if (!id || !title || !course) return;

  await prisma.task.update({
    where: { id },
    data: {
      title,
      course,
      isDone,
    },
  });

  revalidatePath("/");
}

// 4. DELETE: Menghapus tugas dari database berdasarkan ID
export async function deleteTask(formData: FormData) {
  const id = Number(formData.get("id"));

  // Validasi ID
  if (!id) return;

  await prisma.task.delete({
    where: { id },
  });

  revalidatePath("/");
}
