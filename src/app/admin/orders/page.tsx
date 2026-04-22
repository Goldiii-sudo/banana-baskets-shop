import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDate, formatRub, ORDER_STATUSES, type OrderStatus } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { email: true, name: true } },
      items: true,
    },
  });

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Заказы</h2>
      <div className="overflow-hidden rounded-xl border border-amber-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-amber-50 text-xs uppercase text-neutral-600">
            <tr>
              <th className="p-3">№</th>
              <th className="p-3">Дата</th>
              <th className="p-3">Клиент</th>
              <th className="p-3">Сумма</th>
              <th className="p-3">Шт.</th>
              <th className="p-3">Статус</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-6 text-center text-neutral-500">
                  Заказов нет.
                </td>
              </tr>
            ) : (
              orders.map((o) => (
                <tr key={o.id} className="border-t border-amber-100">
                  <td className="p-3 font-mono">#{o.id.slice(-8)}</td>
                  <td className="p-3">{formatDate(o.createdAt)}</td>
                  <td className="p-3">
                    <div className="font-medium">
                      {o.user.name ?? o.user.email}
                    </div>
                    {o.user.name && (
                      <div className="text-xs text-neutral-500">
                        {o.user.email}
                      </div>
                    )}
                  </td>
                  <td className="p-3 font-semibold text-amber-700">
                    {formatRub(o.totalRub)}
                  </td>
                  <td className="p-3">
                    {o.items.reduce((s, it) => s + it.quantity, 0)}
                  </td>
                  <td className="p-3">
                    <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800">
                      {ORDER_STATUSES[o.status as OrderStatus] ?? o.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <Link
                      href={`/admin/orders/${o.id}`}
                      className="rounded px-3 py-1 text-amber-700 hover:bg-amber-100"
                    >
                      Открыть
                    </Link>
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
