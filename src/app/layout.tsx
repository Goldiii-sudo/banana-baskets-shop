import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Банановые корзины — магазин свежих бананов",
  description:
    "Интернет-магазин корзин со свежими бананами. Доставка по городу.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-amber-50 text-neutral-900 antialiased">
        <Providers>
          <Header />
          <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
          <footer className="mt-16 border-t border-amber-200 bg-amber-100 py-6 text-center text-sm text-neutral-600">
            <div className="mx-auto max-w-6xl px-4">
              © {new Date().getFullYear()} Банановые корзины. Все права защищены.{" "}
              <Link href="/admin" className="underline hover:text-amber-800">
                Админка
              </Link>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
