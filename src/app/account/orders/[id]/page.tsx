import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDate, formatRub, ORDER_STATUSES, type OrderStatus } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function OrderDetailsPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ new?: string }>;
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");
  const { id } = await params;
  const { new: isNew } = await searchParams;

  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: { include: { product: true } } },
  });
  if (!order) notFound();
  if (order.userId !== session.user.id && session.user.role !== "ADMIN") {
    notFound();
  }

  return (
    <div className="space-y-6">
      {isNew && (
        <div className="rounded-xl border border-green-300 bg-green-50 p-4 text-green-800">
          <div className="font-semibold">Заказ оформлен! 🍌</div>
          <p className="text-sm">
            Мы свяжемся с вами по телефону {order.phone} для подтверждения.
          </p>
        </div>
      )}
      <Link
        href="/account"
        className="text-sm text-amber-700 hover:text-amber-900"
      >
        ← В личный кабинет
      </Link>
      <div className="rounded-2xl border border-amber-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-2xl font-bold">Заказ #{order.id.slice(-8)}</h1>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-800">
            {ORDER_STATUSES[order.status as OrderStatus] ?? order.status}
          </span>
        </div>
        <dl className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-neutral-500">Дата</dt>
            <dd>{formatDate(order.createdAt)}</dd>
          </div>
          <div>
            <dt className="text-neutral-500">Телефон</dt>
            <dd>{order.phone}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-neutral-500">Адрес</dt>
            <dd>{order.address}</dd>
          </div>
          {order.note && (
            <div className="sm:col-span-2">
              <dt className="text-neutral-500">Комментарий</dt>
              <dd>{order.note}</dd>
            </div>
          )}
        </dl>
        <ul className="mt-6 divide-y divide-amber-100 border-t border-amber-200">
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
      </div>
    </div>
  );
}
