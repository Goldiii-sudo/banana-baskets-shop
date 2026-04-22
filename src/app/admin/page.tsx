import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatRub } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [productCount, orderCount, userCount, revenue, lowStock] =
    await Promise.all([
      prisma.product.count(),
      prisma.order.count(),
      prisma.user.count(),
      prisma.order.aggregate({
        _sum: { totalRub: true },
        where: { status: { not: "CANCELLED" } },
      }),
      prisma.product.findMany({
        where: { stock: { lt: 5 } },
        orderBy: { stock: "asc" },
        take: 5,
      }),
    ]);

  const cards = [
    { label: "Товаров", value: productCount, href: "/admin/products" },
    { label: "Заказов", value: orderCount, href: "/admin/orders" },
    { label: "Пользователей", value: userCount, href: null },
    {
      label: "Оборот",
      value: formatRub(revenue._sum.totalRub ?? 0),
      href: null,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {cards.map((c) => {
          const inner = (
            <div className="rounded-xl border border-amber-200 bg-white p-4 shadow-sm">
              <div className="text-sm text-neutral-500">{c.label}</div>
              <div className="mt-1 text-2xl font-bold">{c.value}</div>
            </div>
          );
          return c.href ? (
            <Link key={c.label} href={c.href} className="block">
              {inner}
            </Link>
          ) : (
            <div key={c.label}>{inner}</div>
          );
        })}
      </div>

      <section className="rounded-2xl border border-amber-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Мало на складе</h2>
          <Link
            href="/admin/products"
            className="text-sm text-amber-700 underline"
          >
            Все товары
          </Link>
        </div>
        {lowStock.length === 0 ? (
          <p className="mt-2 text-sm text-neutral-600">
            Все товары в достаточном количестве.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-amber-100">
            {lowStock.map((p) => (
              <li key={p.id} className="flex justify-between py-2 text-sm">
                <span>{p.name}</span>
                <span
                  className={
                    p.stock === 0
                      ? "font-bold text-red-600"
                      : "font-semibold text-amber-700"
                  }
                >
                  {p.stock} шт.
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
