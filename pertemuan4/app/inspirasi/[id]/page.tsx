import Link from "next/link";
import { notFound } from "next/navigation";

interface RecipeDetail {
  id?: number;
  name?: string;
  cuisine?: string;
  prepTimeMinutes?: number;
  cookTimeMinutes?: number;
  servings?: number;
  difficulty?: string;
  ingredients?: string[];
  instructions?: string[];
}

interface DetailInspirasiPageProps {
  params: Promise<{ id: string }>;
}

export default async function DetailInspirasiPage({ params }: DetailInspirasiPageProps) {
  const { id } = await params;
  const numericId = Number(id);

  if (!Number.isInteger(numericId) || numericId <= 0) {
    notFound();
  }

  const res = await fetch(`https://dummyjson.com/recipes/${numericId}`, {
    cache: "no-store",
  });

  if (res.status === 404 || !res.ok) {
    notFound();
  }

  const recipe = (await res.json()) as RecipeDetail;

  if (!recipe || typeof recipe.id !== "number" || recipe.id !== numericId || !recipe.name) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <div>
        <Link href="/inspirasi" className="text-sm underline">
          &larr; Kembali ke Inspirasi Resep
        </Link>
      </div>

      <section className="space-y-2 rounded-lg border p-6">
        <h1 className="text-2xl font-bold">{recipe.name}</h1>
        <p className="text-sm text-gray-600">
          {recipe.cuisine ? `Masakan: ${recipe.cuisine}` : ""}
          {recipe.difficulty ? ` • Tingkat: ${recipe.difficulty}` : ""}
          {typeof recipe.servings === "number" ? ` • Porsi: ${recipe.servings}` : ""}
        </p>
      </section>

      <section className="space-y-2 rounded-lg border p-6">
        <h2 className="text-lg font-semibold">Bahan-bahan</h2>
        <ul className="list-disc space-y-1 pl-5">
          {(recipe.ingredients ?? []).map((item, idx) => (
            <li key={`${idx}-${item}`}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-2 rounded-lg border p-6">
        <h2 className="text-lg font-semibold">Langkah Pembuatan</h2>
        <ol className="list-decimal space-y-1 pl-5">
          {(recipe.instructions ?? []).map((step, idx) => (
            <li key={`${idx}-${step.slice(0, 20)}`}>{step}</li>
          ))}
        </ol>
      </section>
    </main>
  );
}