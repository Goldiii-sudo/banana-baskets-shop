"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/CartContext";
import { formatRub } from "@/lib/format";

export default function CartPage() {
  const { items, totalPriceRub, updateQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-amber-300 bg-white p-8 text-center">
        <h1 className="text-2xl font-bold">Корзина пуста</h1>
        <p className="mt-2 text-neutral-600">
          Добавьте что-нибудь вкусное из{" "}
          <Link href="/" className="text-amber-700 underline">
            каталога
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Корзина</h1>
      <div className="space-y-3">
        {items.map((it) => (
          <div
            key={it.productId}
            className="flex items-center gap-4 rounded-xl border border-amber-200 bg-white p-3 shadow-sm"
          >
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-amber-50">
              <Image
                src={it.imageUrl}
                alt={it.name}
                fill
                sizes="80px"
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="flex-1">
              <Link
                href={`/product/${it.productId}`}
                className="font-semibold hover:text-amber-700"
              >
                {it.name}
              </Link>
              <div className="text-sm text-neutral-500">
                {formatRub(it.priceRub)} × {it.quantity}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => updateQuantity(it.productId, it.quantity - 1)}
                className="h-8 w-8 rounded-md border border-amber-300 bg-amber-50 font-bold hover:bg-amber-100"
                aria-label="Уменьшить"
              >
                −
              </button>
              <span className="w-6 text-center font-semibold">
                {it.quantity}
              </span>
              <button
                type="button"
                onClick={() => updateQuantity(it.productId, it.quantity + 1)}
                className="h-8 w-8 rounded-md border border-amber-300 bg-amber-50 font-bold hover:bg-amber-100"
                aria-label="Увеличить"
              >
                +
              </button>
            </div>
            <div className="w-24 text-right font-bold text-amber-700">
              {formatRub(it.priceRub * it.quantity)}
            </div>
            <button
              type="button"
              onClick={() => removeItem(it.productId)}
              className="text-sm text-neutral-400 hover:text-red-600"
              aria-label="Удалить"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
      <div className="flex flex-col items-end gap-3 rounded-xl border border-amber-200 bg-white p-4 shadow-sm sm:flex-row sm:justify-between">
        <div className="text-lg">
          Итого:{" "}
          <span className="text-2xl font-extrabold text-amber-700">
            {formatRub(totalPriceRub)}
          </span>
        </div>
        <Link
          href="/checkout"
          className="rounded-lg bg-amber-600 px-6 py-3 font-semibold text-white shadow hover:bg-amber-700"
        >
          Оформить заказ
        </Link>
      </div>
    </div>
  );
}
