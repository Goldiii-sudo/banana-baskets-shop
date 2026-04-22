import Link from "next/link";
import { requireAdmin } from "@/lib/admin";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();
  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-neutral-900 p-4 text-neutral-100">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-xl font-bold">Панель администратора</h1>
          <nav className="flex gap-2 text-sm">
            <Link
              href="/admin"
              className="rounded bg-neutral-800 px-3 py-1 hover:bg-neutral-700"
            >
              Обзор
            </Link>
            <Link
              href="/admin/products"
              className="rounded bg-neutral-800 px-3 py-1 hover:bg-neutral-700"
            >
              Товары
            </Link>
            <Link
              href="/admin/orders"
              className="rounded bg-neutral-800 px-3 py-1 hover:bg-neutral-700"
            >
              Заказы
            </Link>
          </nav>
        </div>
      </div>
      {children}
    </div>
  );
}
