"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useCart } from "@/components/cart/CartContext";

export function Header() {
  const { data: session, status } = useSession();
  const { totalItems } = useCart();
  const isAdmin = session?.user?.role === "ADMIN";

  return (
    <header className="sticky top-0 z-20 border-b border-amber-200 bg-amber-100/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <span className="text-2xl">🍌</span>
          <span className="hidden sm:inline">Банановые корзины</span>
          <span className="sm:hidden">Бананы</span>
        </Link>
        <nav className="flex items-center gap-2 text-sm sm:gap-4 sm:text-base">
          <Link
            href="/"
            className="rounded px-2 py-1 hover:bg-amber-200"
          >
            Каталог
          </Link>
          <Link
            href="/cart"
            className="relative rounded px-2 py-1 hover:bg-amber-200"
          >
            Корзина
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-600 px-1 text-xs font-bold text-white">
                {totalItems}
              </span>
            )}
          </Link>
          {status === "authenticated" ? (
            <>
              <Link
                href="/account"
                className="rounded px-2 py-1 hover:bg-amber-200"
              >
                Кабинет
              </Link>
              {isAdmin && (
                <Link
                  href="/admin"
                  className="rounded bg-amber-700 px-2 py-1 text-white hover:bg-amber-800"
                >
                  Админка
                </Link>
              )}
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="rounded px-2 py-1 text-neutral-700 hover:bg-amber-200"
              >
                Выйти
              </button>
            </>
          ) : status === "unauthenticated" ? (
            <>
              <Link
                href="/login"
                className="rounded px-2 py-1 hover:bg-amber-200"
              >
                Войти
              </Link>
              <Link
                href="/register"
                className="rounded bg-amber-600 px-3 py-1 text-white hover:bg-amber-700"
              >
                Регистрация
              </Link>
            </>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
