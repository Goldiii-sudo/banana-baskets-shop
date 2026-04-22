import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatDate, formatRub } from "@/lib/format";
import { OrderStatusSelect } from "@/components/admin/OrderStatusSelect";

export const dynamic = "force-dynamic";

export default async function AdminOrderDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      user: { select: { email: true, name: true } },
      items: { include: { product: true } },
    },
  });
  if (!order) notFound();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Заказ #{order.id.slice(-8)}</h2>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
        <section className="rounded-2xl border border-amber-200 bg-white p-6 shadow-sm">
          <ul className="divide-y divide-amber-100">
            {order.items.map((it) => (
              <li key={it.id} className="flex justify-between gap-3 py-3">
                <div>
                  <div className="font-semibold">{it.product.name}</div>
                  <div className="text-sm text-neutral-500">
                    {formatRub(it.priceRub)} × {it.quantity}
                  </div>
                </div>
                <div className="font-bold text-amber-700">
                  {formatRub(it.priceRub * it.quantity)}
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-amber-200 pt-3 text-xl font-extrabold text-amber-700">
            <span>Итого</span>
            <span>{formatRub(order.totalRub)}</span>
          </div>
        </section>
        <aside className="space-y-4">
          <div className="rounded-2xl border border-amber-200 bg-white p-4 shadow-sm">
            <h3 className="font-bold">Статус</h3>
            <OrderStatusSelect
              orderId={order.id}
              initialStatus={order.status}
            />
          </div>
          <div className="rounded-2xl border border-amber-200 bg-white p-4 text-sm shadow-sm">
            <h3 className="font-bold">Клиент</h3>
            <div>{order.user.name ?? "—"}</div>
            <div className="text-neutral-600">{order.user.email}</div>
            <div className="mt-2 text-neutral-600">{order.phone}</div>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-white p-4 text-sm shadow-sm">
            <h3 className="font-bold">Доставка</h3>
            <div>{order.address}</div>
            {order.note && (
              <div className="mt-2">
                <div className="text-neutral-500">Комментарий:</div>
                <div>{order.note}</div>
              </div>
            )}
            <div className="mt-2 text-neutral-500">
              Создан: {formatDate(order.createdAt)}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
