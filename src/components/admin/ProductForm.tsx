"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type ProductFormValues = {
  name: string;
  description: string;
  priceRub: number;
  imageUrl: string;
  weightKg: number;
  stock: number;
};

type Props = {
  mode: "create" | "edit";
  productId?: string;
  initial?: ProductFormValues;
};

export function ProductForm({ mode, productId, initial }: Props) {
  const router = useRouter();
  const [values, setValues] = useState<ProductFormValues>(
    initial ?? {
      name: "",
      description: "",
      priceRub: 500,
      imageUrl:
        "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=800",
      weightKg: 1,
      stock: 10,
    },
  );
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function update<K extends keyof ProductFormValues>(
    key: K,
    value: ProductFormValues[K],
  ) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const url =
      mode === "create" ? "/api/admin/products" : `/api/admin/products/${productId}`;
    const method = mode === "create" ? "POST" : "PUT";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    setLoading(false);
    if (!res.ok) {
      const data = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;
      setError(data?.error ?? "Не удалось сохранить");
      return;
    }
    router.push("/admin/products");
    router.refresh();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-amber-200 bg-white p-6 shadow-sm"
    >
      <label className="block">
        <span className="text-sm font-medium">Название</span>
        <input
          type="text"
          required
          value={values.name}
          onChange={(e) => update("name", e.target.value)}
          className="mt-1 w-full rounded-lg border border-amber-300 bg-amber-50 px-3 py-2"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Описание</span>
        <textarea
          required
          rows={4}
          value={values.description}
          onChange={(e) => update("description", e.target.value)}
          className="mt-1 w-full rounded-lg border border-amber-300 bg-amber-50 px-3 py-2"
        />
      </label>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <label className="block">
          <span className="text-sm font-medium">Цена (₽)</span>
          <input
            type="number"
            min={0}
            step={1}
            required
            value={values.priceRub}
            onChange={(e) => update("priceRub", Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-amber-300 bg-amber-50 px-3 py-2"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Вес (кг)</span>
          <input
            type="number"
            min={0}
            step={0.1}
            required
            value={values.weightKg}
            onChange={(e) => update("weightKg", Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-amber-300 bg-amber-50 px-3 py-2"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Склад</span>
          <input
            type="number"
            min={0}
            step={1}
            required
            value={values.stock}
            onChange={(e) => update("stock", Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-amber-300 bg-amber-50 px-3 py-2"
          />
        </label>
      </div>
      <label className="block">
        <span className="text-sm font-medium">URL изображения</span>
        <input
          type="url"
          required
          value={values.imageUrl}
          onChange={(e) => update("imageUrl", e.target.value)}
          className="mt-1 w-full rounded-lg border border-amber-300 bg-amber-50 px-3 py-2"
        />
      </label>
      {error && (
        <p className="rounded bg-red-50 p-2 text-sm text-red-700">{error}</p>
      )}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-amber-600 px-6 py-2 font-semibold text-white hover:bg-amber-700 disabled:opacity-60"
        >
          {loading ? "Сохраняем…" : "Сохранить"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-lg border border-amber-300 bg-white px-6 py-2 font-semibold hover:bg-amber-50"
        >
          Отмена
        </button>
      </div>
    </form>
  );
}
