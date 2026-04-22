import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDate, formatRub, ORDER_STATUSES, type OrderStatus } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login?callbackUrl=/account");

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Личный кабинет</h1>
        <p className="text-neutral-600">
          {session.user.name ?? session.user.email}
        </p>
      </header>
      <section>
        <h2 className="text-xl font-semibold">Мои заказы</h2>
        {orders.length === 0 ? (
          <p className="mt-3 rounded-lg border border-dashed border-amber-300 bg-white p-6 text-center text-neutral-600">
            Заказов пока нет.{" "}
            <Link href="/" className="text-amber-700 underline">
              Перейти в каталог
            </Link>
          </p>
        ) : (
          <ul className="mt-3 space-y-3">
            {orders.map((o) => (
              <li key={o.id}>
                <Link
                  href={`/account/orders/${o.id}`}
                  className="flex flex-col gap-2 rounded-xl border border-amber-200 bg-white p-4 shadow-sm hover:border-amber-400 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="font-semibold">Заказ #{o.id.slice(-8)}</div>
                    <div className="text-sm text-neutral-500">
                      {formatDate(o.createdAt)} ·{" "}
                      {o.items.reduce((s, it) => s + it.quantity, 0)} шт.
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                      {ORDER_STATUSES[o.status as OrderStatus] ?? o.status}
                    </span>
                    <span className="text-lg font-bold text-amber-700">
                      {formatRub(o.totalRub)}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
