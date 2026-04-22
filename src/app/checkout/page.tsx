"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { formatRub } from "@/lib/format";

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const { items, totalPriceRub, clear } = useCart();
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login?callbackUrl=/checkout");
    }
  }, [status, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (items.length === 0) {
      setError("Корзина пуста");
      return;
    }
    setLoading(true);
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        address,
        phone,
        note: note || undefined,
        items: items.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
        })),
      }),
    });
    const data = (await res.json().catch(() => null)) as {
      error?: string;
      order?: { id: string };
    } | null;
    setLoading(false);
    if (!res.ok || !data?.order) {
      setError(data?.error ?? "Не удалось оформить заказ");
      return;
    }
    clear();
    router.push(`/account/orders/${data.order.id}?new=1`);
  }

  if (status !== "authenticated") {
    return <div>Загрузка…</div>;
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-amber-200 bg-white p-6 shadow-sm"
      >
        <h1 className="text-2xl font-bold">Оформление заказа</h1>
        <p className="text-sm text-neutral-600">
          Вы вошли как <strong>{session.user?.email}</strong>. Оплата
          реализуется позже — сейчас заказ просто сохраняется в базе.
        </p>
        <label className="block">
          <span className="text-sm font-medium">Адрес доставки</span>
          <input
            type="text"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="г. Москва, ул. Бананная, 1, кв. 5"
            className="mt-1 w-full rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 focus:border-amber-500 focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Телефон</span>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+7 900 000-00-00"
            className="mt-1 w-full rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 focus:border-amber-500 focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Комментарий (необязательно)</span>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            className="mt-1 w-full rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 focus:border-amber-500 focus:outline-none"
          />
        </label>
        {error && (
          <p className="rounded bg-red-50 p-2 text-sm text-red-700">{error}</p>
        )}
        <button
          type="submit"
          disabled={loading || items.length === 0}
          className="w-full rounded-lg bg-amber-600 px-4 py-3 font-semibold text-white hover:bg-amber-700 disabled:opacity-60"
        >
          {loading ? "Оформляем…" : `Подтвердить заказ · ${formatRub(totalPriceRub)}`}
        </button>
      </form>
      <aside className="h-fit rounded-2xl border border-amber-200 bg-white p-4 shadow-sm">
        <h2 className="text-lg font-bold">Ваш заказ</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {items.map((i) => (
            <li key={i.productId} className="flex justify-between gap-2">
              <span className="truncate">
                {i.name} × {i.quantity}
              </span>
              <span className="shrink-0 font-semibold">
                {formatRub(i.priceRub * i.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex justify-between border-t border-amber-200 pt-3 text-lg font-bold text-amber-700">
          <span>Итого</span>
          <span>{formatRub(totalPriceRub)}</span>
        </div>
      </aside>
    </div>
  );
}
