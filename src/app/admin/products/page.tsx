import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { formatRub } from "@/lib/format";
import { DeleteProductButton } from "@/components/admin/DeleteProductButton";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Товары</h2>
        <Link
          href="/admin/products/new"
          className="rounded-lg bg-amber-600 px-4 py-2 font-semibold text-white hover:bg-amber-700"
        >
          + Добавить товар
        </Link>
      </div>
      <div className="overflow-hidden rounded-xl border border-amber-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-amber-50 text-xs uppercase text-neutral-600">
            <tr>
              <th className="p-3">Фото</th>
              <th className="p-3">Название</th>
              <th className="p-3">Цена</th>
              <th className="p-3">Склад</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-6 text-center text-neutral-500">
                  Товаров нет.
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p.id} className="border-t border-amber-100">
                  <td className="p-3">
                    <div className="relative h-12 w-12 overflow-hidden rounded-md bg-amber-50">
                      <Image
                        src={p.imageUrl}
                        alt={p.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                  </td>
                  <td className="p-3 font-medium">{p.name}</td>
                  <td className="p-3">{formatRub(p.priceRub)}</td>
                  <td className="p-3">
                    <span
                      className={
                        p.stock === 0
                          ? "font-bold text-red-600"
                          : p.stock < 5
                          ? "font-semibold text-amber-700"
                          : ""
                      }
                    >
                      {p.stock}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <div className="inline-flex gap-2">
                      <Link
                        href={`/admin/products/${p.id}`}
                        className="rounded px-3 py-1 text-amber-700 hover:bg-amber-100"
                      >
                        Изменить
                      </Link>
                      <DeleteProductButton id={p.id} name={p.name} />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
